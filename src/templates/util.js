/* Small helpers shared by every template. */

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Strip the light markup used in content files: for meta tags and structured data. */
export const plain = (text) => String(text)
  .replace(/\*\*(.+?)\*\*/g, '$1')
  .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');

/**
 * Inline markup: **bold** and [label](/root-relative/ or https://…).
 * Internal links are rewritten relative to the page being built. A link to a
 * service that is switched off becomes plain text.
 */
export function inline(text, ctx) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => (
      /^https?:/.test(url)
        ? `<a href="${url}" rel="noopener" class="ext">${label}</a>`
        : isOff(url, ctx) ? label : `<a href="${ctx.to(url)}">${label}</a>`
    ));
}

function isOff(url, ctx) {
  const m = /^\/services\/([^/]+)\//.exec(url);
  return !!m && !ctx.site.services.some((s) => s.slug === m[1]);
}

/** Page context: knows where the page lives, so links can be relative. */
export function context(path, site) {
  const { config } = site;
  const absolute = path === '404.html';            // served at any depth, so it needs rooted links
  const depth = path.replace(/[^/]*$/, '').split('/').filter(Boolean).length;
  const base = new URL(config.siteUrl + '/').pathname;
  const to = (url) => {
    if (/^(https?:|tel:|sms:|#)/.test(url)) return url;
    const clean = url.replace(/^\//, '');
    if (absolute) return base + clean;
    return '../'.repeat(depth) + clean || './';
  };
  return {
    path,
    site,
    to,
    abs: (url) => config.siteUrl + url,
    url: config.siteUrl + '/' + (path === '404.html' ? '' : path),
    asset: (file) => `${to('/' + file)}?v=${site.v}`,
  };
}

/** 45 → "45 min", 90 → "1½ hrs" */
const FRACTIONS = { 0: '', 25: '¼', 50: '½', 75: '¾' };
function hours(min) {
  const q = Math.round(min / 15) * 15;
  const whole = Math.floor(q / 60);
  const frac = FRACTIONS[((q % 60) / 60) * 100];
  return `${whole || (frac ? '' : '0')}${frac}`;
}

/** A time range the way a person would say it: "45–90 min", "1–1½ hrs", "45 min–2 hrs". */
export function range(min, max) {
  if (max <= 90 && min < 60) return `${min}–${max} min`;
  if (min < 60) return `${min} min–${hours(max)} hrs`;
  if (min === max) return `${hours(min)} ${min === 60 ? 'hr' : 'hrs'}`;
  return `${hours(min)}–${hours(max)} hrs`;
}

export const pad2 = (n) => String(n).padStart(2, '0');

/** Join class names, skipping falsy ones. */
export const cx = (...names) => names.filter(Boolean).join(' ');

/** "a, b and c" */
export function list(items) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** Service page URL (root-relative). */
export const serviceUrl = (s) => `/services/${s.slug}/`;
export const areaUrl = (a) => `/service-areas/${a.slug}/`;
export const guideUrl = (g) => `/guides/${g.slug}/`;

/** ISO date → "December 29, 2026" */
export function longDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}
