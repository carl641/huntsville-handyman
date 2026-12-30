#!/usr/bin/env node
/*
 * build.js — turns src/ into the static site at the repository root.
 *
 *   node build.js          build everything
 *   node build.js --check  build in memory and run the checks, write nothing
 *   node build.js --check --all-on    the same, with every licensedWork switch on
 *
 * No dependencies. Needs Node 18 or newer.
 *
 * What it writes: one index.html per page (so URLs end in a slash), plus
 * sitemap.xml, robots.txt, llms.txt, site.webmanifest, favicon.svg and
 * 404.html. Files it wrote last time but not this time are deleted, using
 * the list in .build-manifest.json.
 */
import { mkdir, writeFile, readFile, rm, readdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import config from './src/site.config.js';
import { isOn } from './src/content/when.js';
import { services, byKey, groups, known } from './src/content/services.js';
import areas from './src/content/areas.js';
import guidesRaw from './src/content/guides.js';
import calendar from './src/content/calendar.js';
import faqsRaw from './src/content/faqs.js';
import home from './src/content/home.js';

import { context, serviceUrl, areaUrl, guideUrl } from './src/templates/util.js';
import { mark } from './src/templates/layout.js';
import { home as homePage } from './src/templates/home.js';
import { servicePage, servicesIndex } from './src/templates/service.js';
import { areaPage, areasIndex } from './src/templates/area.js';
import { guidePage, guidesIndex } from './src/templates/guide.js';
import { aboutPage, faqPage, contactPage, notFoundPage } from './src/templates/pages.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const FORCED = process.argv.some((a) => a === '--all-on' || a === '--all-off');
const CHECK_ONLY = FORCED || process.argv.includes('--check');       // a forced build is never written
const MANIFEST = '.build-manifest.json';
const problems = [];
const warn = (msg) => problems.push(msg);

/* ── Assemble the site data ─────────────────────────────────────────── */

const GUIDE_SHORT = {
  'huntsville-home-maintenance-calendar': 'Home maintenance calendar',
  'alabama-handyman-permits-licenses': 'Permits & licenses: who does what',
  'storm-freeze-prep-north-alabama': 'Storm & freeze prep',
  'new-to-huntsville-move-in-checklist': 'New-to-Huntsville punch list',
};
const guides = guidesRaw.map((g) => ({ ...g, short: g.short || GUIDE_SHORT[g.slug] || g.title }));

const hoursText = config.hours.map((h) => `${h.label} ${h.text}`).join(' and ');
const fill = (t) => t.replaceAll('{phone}', config.phone.display).replaceAll('{hours}', hoursText);
const faqs = faqsRaw.map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, a: fill(i.a) })) }));

async function assetVersion() {
  const files = ['assets/css/site.css', 'assets/js/site.js', 'assets/js/house/figure.js', 'assets/js/house/engine.js', 'assets/js/house/scene.js'];
  const hash = createHash('sha1');
  for (const f of files) hash.update(await readFile(path.join(ROOT, f)));
  return hash.digest('hex').slice(0, 8);
}

const today = new Date().toISOString().slice(0, 10);
const site = {
  config, services, byKey, groups, areas, guides, calendar, faqs, home,
  v: await assetVersion(),
  year: new Date().getFullYear(),
};

/* ── Check that content refers only to things that exist ────────────── */

const areaSlugs = new Set(areas.map((a) => a.slug));
// (a service that exists but is switched off is fine: templates leave it out)
for (const s of services) {
  if (!s.related.length) warn(`service "${s.key}": none of its related services is switched on`);
}
for (const [name, content] of Object.entries({ services, areas, guides: guidesRaw, faqs: faqsRaw, home, calendar })) {
  for (const m of JSON.stringify(content).matchAll(/\]\(\/services\/([^/)]+)\//g)) {
    if (!known.slugs.has(m[1])) warn(`${name}: link to /services/${m[1]}/, which is not a service`);
  }
}
for (const c of home.conditions) {
  for (const k of c.links) if (!known.keys.has(k)) warn(`home condition "${c.h}": service "${k}" does not exist`);
}
for (const a of areas) {
  for (const [k] of a.jobs) if (!known.keys.has(k)) warn(`area "${a.slug}": job "${k}" does not exist`);
  for (const n of a.nearby) if (!areaSlugs.has(n)) warn(`area "${a.slug}": nearby "${n}" does not exist`);
}
for (const g of guides) {
  for (const k of g.related) if (!known.keys.has(k)) warn(`guide "${g.slug}": related "${k}" does not exist`);
}
for (const m of calendar) {
  for (const [, k] of m.tasks) if (k && !known.keys.has(k)) warn(`calendar ${m.name}: service "${k}" does not exist`);
}

/* ── Render ─────────────────────────────────────────────────────────── */

const out = new Map();           // file path → contents
const pages = [];                // { path, file, html }
function add(pagePath, render, arg) {
  const ctx = context(pagePath, site);
  const file = pagePath.endsWith('.html') ? pagePath : `${pagePath}index.html`;
  const html = arg === undefined ? render(ctx) : render(ctx, arg);
  out.set(file, html);
  pages.push({ path: pagePath, file, html });
}

add('', homePage);
add('services/', servicesIndex);
for (const s of services) add(serviceUrl(s).slice(1), servicePage, s);
add('service-areas/', areasIndex);
for (const a of areas) add(areaUrl(a).slice(1), areaPage, a);
add('guides/', guidesIndex);
for (const g of guides) add(guideUrl(g).slice(1), guidePage, g);
add('about/', aboutPage);
add('faq/', faqPage);
add('contact/', contactPage);
add('404.html', notFoundPage);

const indexable = pages.filter((p) => p.path !== '404.html');
const base = new URL(config.siteUrl + '/').pathname;

out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${config.siteUrl}/${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);

out.set('robots.txt', `User-agent: *
Allow: /

Sitemap: ${config.siteUrl}/sitemap.xml
`);

out.set('site.webmanifest', JSON.stringify({
  name: config.name,
  short_name: config.shortName,
  description: config.tagline,
  start_url: './',                 // relative to the manifest, so it works at any base path
  scope: './',
  display: 'minimal-ui',
  background_color: config.themeColor,
  theme_color: config.themeColor,
  icons: [
    { src: 'assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'assets/img/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' },
  ],
}, null, 2) + '\n');

out.set('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="7" fill="#15191E"/><g transform="translate(4 3.4)" color="#EFE9DC">${mark().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>
`);

const notOffered = [
  'new electrical wiring',
  !isOn('fansAndLights') && 'ceiling fans and light fixtures',
  !isOn('switchesAndOutlets') && 'switches and outlets',
  'gas', 'water heaters', 'pipes and shut-off valves',
  !isOn('plumbing') && 'toilet replacement and garbage disposals',
  'HVAC', 'roofing',
  isOn('locks') ? 'rekeying and lockouts' : 'locks and deadbolts',
  !isOn('doorbellsAndCameras') && 'video doorbells and security cameras',
  !byKey.gutters && 'gutter cleaning', !byKey.fence && 'fences', !byKey.deck && 'decks',
  !byKey.yard && 'yard work', !byKey.junk && 'hauling', !byKey.moving && 'moving help',
].filter(Boolean);

out.set('llms.txt', `# ${config.name}

> ${config.tagline}. A handyman business serving ${config.city}, Madison and ${config.county}, ${config.stateName}. Small repairs and odd jobs measured in hours, not weeks.

- Phone (${config.textable ? 'call or text' : 'call'}): ${config.phone.display}
- Hours: ${hoursText}
- Area: ${config.city}, Madison and ${config.county}, ${config.state}
- Contact is by phone${config.textable ? ' or text message' : ''} only.
- Not offered: ${notOffered.join(', ')}, or projects over Alabama's $10,000 home-builder threshold.

## Services

${services.map((s) => `- [${s.name}](${config.siteUrl}${serviceUrl(s)}): ${s.blurb}`).join('\n')}

## Service areas

${areas.map((a) => `- [${a.name}](${config.siteUrl}${areaUrl(a)}): ${a.blurb}`).join('\n')}

## Guides

${guides.map((g) => `- [${g.title}](${config.siteUrl}${guideUrl(g)}): ${g.blurb}`).join('\n')}

## More

- [About](${config.siteUrl}/about/)
- [FAQ](${config.siteUrl}/faq/)
- [Contact and job-list builder](${config.siteUrl}/contact/)
`);

out.set('.nojekyll', '');

/* ── Check the result ───────────────────────────────────────────────── */

const exists = async (file) => access(path.join(ROOT, file)).then(() => true, () => false);
const titles = new Map(), descriptions = new Map();

for (const p of pages) {
  const title = (p.html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (p.html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const text = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  if (p.path !== '404.html') {
    if (titles.has(title)) warn(`${p.file}: same <title> as ${titles.get(title)}`);
    if (descriptions.has(desc)) warn(`${p.file}: same description as ${descriptions.get(desc)}`);
    titles.set(title, p.file); descriptions.set(desc, p.file);
    if (text(title).length > 65) warn(`${p.file}: title is ${text(title).length} characters (aim for 65 or fewer)`);
    if (text(desc).length > 165 || text(desc).length < 110) warn(`${p.file}: description is ${text(desc).length} characters (aim for 110–165)`);
  }
  const h1 = (p.html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) warn(`${p.file}: has ${h1} <h1> elements`);
  if (/mailto:|[A-Z0-9._%+-]+@[A-Z0-9-]+\.[A-Z]{2,}/i.test(p.html)) warn(`${p.file}: contains something that looks like an email address`);
  if (/\{(phone|hours|areas)\}|undefined|\[object Object\]|NaN/.test(p.html.replace(/<script[\s\S]*?<\/script>/g, ''))) warn(`${p.file}: contains an unfilled placeholder or "undefined"`);

  // every internal link and asset has to resolve
  const dir = p.path.endsWith('.html') ? '' : p.path;
  for (const m of p.html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let url = m[1];
    if (/^(https?:|tel:|sms:|data:)/.test(url)) continue;
    let hash = '';
    if (url.includes('#')) [url, hash] = url.split('#');
    url = url.split('?')[0];
    if (url === '') {                                   // a link within the same page
      if (hash && !p.html.includes(`id="${hash}"`)) warn(`${p.file}: link to #${hash}, which is not on the page`);
      continue;
    }
    let target;
    if (p.path === '404.html') target = url.startsWith(base) ? url.slice(base.length) : null;
    else target = path.posix.normalize(path.posix.join(dir, url));
    if (target === null || target.startsWith('..')) { warn(`${p.file}: link leaves the site: ${m[1]}`); continue; }
    if (target === '.' || target === './') target = '';
    const asFile = target === '' || target.endsWith('/') ? `${target}index.html` : target;
    if (out.has(asFile)) {
      if (hash && !new RegExp(`id="${hash}"`).test(out.get(asFile))) warn(`${p.file}: link to #${hash} on ${asFile}, which has no such id`);
    } else if (!(await exists(asFile))) {
      warn(`${p.file}: broken link ${m[1]}`);
    }
  }
}

/* ── Write ──────────────────────────────────────────────────────────── */

if (!CHECK_ONLY) {
  let previous = [];
  try { previous = JSON.parse(await readFile(path.join(ROOT, MANIFEST), 'utf8')); } catch { /* first build */ }
  for (const file of previous) {
    if (out.has(file)) continue;
    await rm(path.join(ROOT, file), { force: true });
    // tidy up a directory the removed file left empty
    const dir = path.dirname(path.join(ROOT, file));
    try { if (dir !== ROOT && (await readdir(dir)).length === 0) await rm(dir, { recursive: true }); } catch { /* fine */ }
  }
  for (const [file, contents] of out) {
    const full = path.join(ROOT, file);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, contents);
  }
  await writeFile(path.join(ROOT, MANIFEST), JSON.stringify([...out.keys()].sort(), null, 2) + '\n');
}

const bytes = [...out.values()].reduce((n, s) => n + Buffer.byteLength(s), 0);
console.log(`${CHECK_ONLY ? 'Checked' : 'Built'} ${pages.length} pages (${(bytes / 1024).toFixed(0)} KB of HTML and text) · assets v=${site.v} · ${config.siteUrl}`);
if (problems.length) {
  console.log(`\n${problems.length} thing${problems.length === 1 ? '' : 's'} to look at:`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exitCode = 1;
}
