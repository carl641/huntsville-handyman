/* The page shell: <head>, header, footer and the mobile call bar. */
import { esc, serviceUrl, areaUrl, guideUrl } from './util.js';
import { ld } from './schema.js';

const NAV = [
  ['Services', '/services/'],
  ['Service areas', '/service-areas/'],
  ['Guides', '/guides/'],
  ['About', '/about/'],
  ['FAQ', '/faq/'],
];

/** The pencil-rocket mark. Inherits its ink colour from the text around it. */
export const mark = (cls = 'mark') => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M11 10h10v14H11z" fill="#FF5B14"/><path d="M11 10 16 1.6 21 10z" fill="#F7F3EA"/><path d="M16 1.6 21 10v14H11V10z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11 10h10" stroke="currentColor" stroke-width="1.2"/><path d="m16 1.6 2.05 3.5h-4.1z" fill="currentColor"/><path d="M11 19.4h10V22H11z" fill="currentColor"/><path d="M11 17.6 5.4 27.6 11 25.2zM21 17.6l5.6 10-5.6-2.4z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M13.2 24h5.6v3.2h-5.6z" fill="currentColor"/><path d="M14.3 28.2h3.4L16 31z" fill="#E2431B"/></svg>`;

const arrow = '<svg class="arr" viewBox="0 0 20 12" aria-hidden="true" focusable="false"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
export { arrow };

const phoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.6 3h3l1.6 4.4-2 1.5a12 12 0 0 0 5.9 5.9l1.5-2L21 14.4v3A3 3 0 0 1 18 20.4 15.6 15.6 0 0 1 3.6 6a3 3 0 0 1 3-3z" fill="currentColor"/></svg>';
const textIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h18v13H10l-5 4v-4H3z" fill="currentColor"/></svg>';
const listIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 3h14v18H5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke="currentColor" stroke-width="2"/></svg>';
export { phoneIcon, textIcon, listIcon };

export const tel = (site) => `tel:${site.config.phone.e164}`;
export const sms = (site) => `sms:${site.config.phone.e164}`;

function head(ctx, p) {
  const { config } = ctx.site;
  const robots = p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  const og = ctx.abs('/assets/img/og.jpg');
  const fonts = ['big-shoulders-display', 'source-serif-4']
    .map((f) => `<link rel="preload" href="${ctx.to(`/assets/fonts/${f}.woff2`)}" as="font" type="font/woff2" crossorigin>`).join('\n');
  const house = p.house
    ? ['figure', 'engine', 'scene'].map((m) => `<link rel="modulepreload" href="${ctx.to(`/assets/js/house/${m}.js`)}">`).join('\n')
    : '';
  return `<!doctype html>
<html lang="en-US" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '' : `<link rel="canonical" href="${ctx.url}">`}
<meta name="robots" content="${robots}">
<meta name="theme-color" content="${config.themeColor}">
<meta name="format-detection" content="telephone=no">
<meta name="geo.region" content="US-${config.state}">
<meta name="geo.placename" content="${esc(config.city)}">
<meta name="geo.position" content="${config.geo.lat};${config.geo.lng}">
<meta name="ICBM" content="${config.geo.lat}, ${config.geo.lng}">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="${esc(config.name)}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${ctx.url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(config.name)}: a drawing of a small Huntsville house with a work van in the driveway.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${ctx.to('/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${ctx.to('/favicon.ico')}" sizes="32x32">
<link rel="apple-touch-icon" href="${ctx.to('/apple-touch-icon.png')}">
<link rel="manifest" href="${ctx.to('/site.webmanifest')}">
${fonts}
<link rel="stylesheet" href="${ctx.asset('assets/css/site.css')}">
${house}
<script>document.documentElement.className='js'</script>
<script src="${ctx.asset('assets/js/site.js')}" defer></script>
${ld(p.schema || [])}
</head>`;
}

function header(ctx) {
  const { config } = ctx.site;
  const here = (url) => ctx.path === url.slice(1) ? ' aria-current="page"' : (ctx.path.startsWith(url.slice(1)) ? ' class="is-here"' : '');
  const links = NAV.map(([label, url]) => `<li><a href="${ctx.to(url)}"${here(url)}>${label}</a></li>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="strip">
  <div class="wrap strip__in">
    <p>Serving ${esc(config.city)} · Madison · ${esc(config.county)}, ${config.state}</p>
    <p class="strip__hours">${esc(config.hoursShort)}</p>
  </div>
</div>
<header class="head">
  <div class="wrap head__in">
    <a class="logo" href="${ctx.to('/')}" aria-label="${esc(config.name)}: home">
      ${mark()}
      ${wordmark(config)}
    </a>
    <nav class="nav" id="nav" aria-label="Main">
      <ul>${links}<li class="nav__only-small"><a href="${ctx.to('/contact/')}"${here('/contact/')}>Contact &amp; job list</a></li></ul>
      <a class="nav__phone" href="${tel(ctx.site)}"><span>${config.textable ? 'Call or text' : 'Call'}</span>${esc(config.phone.display)}</a>
    </nav>
    <div class="head__cta">
      <a class="listlink" href="${ctx.to('/contact/#list')}">${listIcon}<span>Job list</span><b data-list-count hidden>0</b></a>
      <a class="phone" href="${tel(ctx.site)}">
        <span class="phone__label">${config.textable ? 'Call or text' : 'Call'}</span>
        <span class="phone__no">${esc(config.phone.display)}</span>
      </a>
      <button class="menubtn" type="button" aria-expanded="false" aria-controls="nav"><span class="menubtn__bars" aria-hidden="true"></span><span class="menubtn__label">Menu</span></button>
    </div>
  </div>
</header>`;
}

/** "Huntsville Handyman" → light first words, heavy last word. */
function wordmark(config) {
  const words = config.name.split(' ');
  const last = words.pop();
  return `<span class="logo__word">${esc(words.join(' '))}${words.length ? ' ' : ''}<b>${esc(last)}</b></span>`;
}

/** One plain line about reviews, only when config.reviews is filled in. */
export function reviewsLine(config) {
  const r = config.reviews;
  if (!r || !r.rating || !r.count) return '';
  const text = `${r.rating} out of 5 from ${r.count} ${r.source ? esc(r.source) + ' ' : ''}reviews`;
  return r.url ? `<a href="${esc(r.url)}" rel="noopener">${text}</a>` : text;
}

function footer(ctx) {
  const { config, services, areas, guides } = ctx.site;
  const li = (label, url) => `<li><a href="${ctx.to(url)}">${esc(label)}</a></li>`;
  const hours = config.hours.map((h) => `<span>${esc(h.label)} ${esc(h.text)}</span>`).join('');
  const proof = [...config.credentials.map(esc), reviewsLine(config)].filter(Boolean);
  const credentials = proof.length ? `<p class="foot__cred">${proof.join(' · ')}</p>` : '';
  return `<footer class="foot">
  <div class="roll" aria-hidden="true"></div>
  <div class="wrap foot__grid">
    <div class="foot__brand">
      <a class="logo logo--foot" href="${ctx.to('/')}">${mark()}${wordmark(config)}</a>
      <p class="foot__tag">${esc(config.tagline)}.</p>
      <address class="foot__nap">
        <span>${esc(config.name)}</span>
        <span>${config.streetAddress ? esc(config.streetAddress) + ', ' : ''}${esc(config.city)}, ${config.state}${config.postalCode ? ' ' + config.postalCode : ''}</span>
        <a class="foot__phone" href="${tel(ctx.site)}">${esc(config.phone.display)}</a>
        <span class="foot__hours">${hours}</span>
      </address>
      ${credentials}
    </div>
    <nav class="foot__col foot__col--wide" aria-label="Services">
      <h2 class="foot__h">Services</h2>
      <ul>${services.map((s) => li(s.short, serviceUrl(s))).join('')}</ul>
    </nav>
    <nav class="foot__col" aria-label="Service areas">
      <h2 class="foot__h">Service areas</h2>
      <ul>${areas.map((a) => li(a.name, areaUrl(a))).join('')}</ul>
    </nav>
    <nav class="foot__col" aria-label="Guides and company">
      <h2 class="foot__h">Guides</h2>
      <ul>${guides.map((g) => li(g.short || g.title, guideUrl(g))).join('')}</ul>
      <h2 class="foot__h foot__h--gap">Company</h2>
      <ul>${li('About', '/about/')}${li('FAQ', '/faq/')}${li('Contact & job list', '/contact/')}</ul>
    </nav>
  </div>
  <div class="wrap foot__base">
    <p>© ${ctx.site.year} ${esc(config.name)} · ${esc(config.city)}, ${esc(config.stateName)}</p>
    <p>Small repairs and odd jobs only. Electrical wiring, gas, water heaters, roofing and locksmithing belong to other trades in Alabama: <a href="${ctx.to('/guides/alabama-handyman-permits-licenses/')}">who does what</a>.</p>
  </div>
</footer>
<div class="callbar">
  <a class="callbar__btn callbar__btn--call" href="${tel(ctx.site)}">${phoneIcon}<span>Call</span></a>
  ${config.textable ? `<a class="callbar__btn" href="${sms(ctx.site)}">${textIcon}<span>Text</span></a>` : ''}
  <a class="callbar__btn" href="${ctx.to('/contact/#list')}">${listIcon}<span>Job list</span><b data-list-count hidden>0</b></a>
</div>`;
}

/**
 * page({ ctx, title, description, body, schema, bodyClass, house, noindex })
 */
export function page(p) {
  const { ctx } = p;
  const c = ctx.site.config;
  return `${head(ctx, p)}
<body class="${p.bodyClass || ''}" data-phone="${c.phone.e164}" data-phone-display="${esc(c.phone.display)}" data-brand="${esc(c.name)}"${c.textable ? ' data-textable' : ''}>
${header(ctx)}
<main id="main">
${p.body}
</main>
${footer(ctx)}
</body>
</html>
`;
}
