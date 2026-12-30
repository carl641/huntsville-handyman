/* Guide pages and their index. */
import { page, arrow } from './layout.js';
import * as P from './parts.js';
import * as S from './schema.js';
import { esc, inline, guideUrl, longDate } from './util.js';

const slugify = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function block(ctx, b) {
  if (b.h) return `<h2 id="${slugify(b.h)}">${esc(b.h)}</h2>`;
  if (b.p) return `<p>${inline(b.p, ctx)}</p>`;
  if (b.ul) return `<ul>${b.ul.map((x) => `<li>${inline(x, ctx)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol>${b.ol.map((x) => `<li>${inline(x, ctx)}</li>`).join('')}</ol>`;
  if (b.note) return `<aside class="note"><p class="note__h">${esc(b.note[0])}</p><p>${inline(b.note[1], ctx)}</p></aside>`;
  if (b.table) {
    return `<div class="tablewrap" tabindex="0" role="region" aria-label="Table"><table>
      <thead><tr>${b.table.head.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>
      <tbody>${b.table.rows.map((r) => `<tr>${r.map((x, i) => (i === 0 ? `<th scope="row">${inline(x, ctx)}</th>` : `<td>${inline(x, ctx)}</td>`)).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }
  if (b.calendar) {
    return `<div class="cal">${ctx.site.calendar.map((m) => `
      <section class="cal__m" id="${m.name.toLowerCase()}">
        <h3><span class="cal__name">${esc(m.name)}</span><span class="cal__theme">${esc(m.theme)}</span></h3>
        <p>${inline(m.note, ctx)}</p>
        ${P.monthTasks(ctx, m)}
      </section>`).join('')}</div>`;
  }
  throw new Error(`guide.js: unknown block ${JSON.stringify(Object.keys(b))}`);
}

export function guidePage(ctx, g) {
  const { byKey, guides, config } = ctx.site;
  const trail = [['Home', '/'], ['Guides', '/guides/'], [g.short, guideUrl(g)]];
  const heads = g.body.filter((b) => b.h).map((b) => b.h);
  const others = guides.filter((x) => x !== g);

  const body = `<article class="guide">
<header class="phead phead--plain phead--guide">
  <div class="wrap">
    ${P.crumbs(ctx, trail)}
    <p class="kicker">Guide · ${esc(g.kicker)} · ${g.readMins} min read</p>
    <h1 class="phead__title phead__title--guide">${esc(g.title)}</h1>
    <p class="phead__lead">${inline(g.lead, ctx)}</p>
    <p class="guide__meta">Updated <time datetime="${g.updated}">${longDate(g.updated)}</time> · ${esc(config.name)}</p>
  </div>
</header>
<div class="wrap guide__grid">
  <nav class="toc" aria-label="On this page">
    <p class="toc__h">On this page</p>
    <ol>${heads.map((h) => `<li><a href="#${slugify(h)}">${esc(h)}</a></li>`).join('')}${g.sources.length ? '<li><a href="#sources">Sources</a></li>' : ''}</ol>
  </nav>
  <div class="prose">
    ${g.body.map((b) => block(ctx, b)).join('\n    ')}
    ${g.sources.length ? `<h2 id="sources">Sources</h2>
    <ul class="sources">${g.sources.map(([label, url]) => `<li><a href="${esc(url)}" rel="noopener" class="ext">${esc(label)}</a></li>`).join('')}</ul>
    <p class="guide__disclaimer">This guide is general information for homeowners, not legal advice. Rules, fees and thresholds change; confirm with the office linked above before you rely on them.</p>` : ''}
  </div>
  <aside class="guide__side">
    <div class="sidebox">
      <h2 class="side__h">Services in this guide</h2>
      <ul class="sidebox__list">${g.related.filter((k) => byKey[k]).map((k) => `<li><a href="${ctx.to(`/services/${byKey[k].slug}/`)}">${esc(byKey[k].short)} ${arrow}</a></li>`).join('')}</ul>
    </div>
    <div class="sidebox sidebox--call">
      <h2 class="side__h">Rather hand it off?</h2>
      <p>Send the list and a few photos. You get a price for the visit first.</p>
      ${P.buttons(ctx, { list: false, small: true, text: 'Text us' })}
    </div>
  </aside>
</div>
<section class="sec sec--band" aria-labelledby="more-guides">
  <div class="wrap">
    <h2 class="sec__h" id="more-guides">More guides for Huntsville homeowners</h2>
    <div class="gcards gcards--3">${others.map((x) => P.guideCard(ctx, x)).join('')}</div>
  </div>
</section>
${P.ctaBand(ctx)}
</article>`;

  return page({
    ctx,
    title: g.metaTitle,
    description: g.metaDesc,
    ogType: 'article',
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title: g.metaTitle, description: g.metaDesc, crumbs: true, modified: g.updated }),
      S.breadcrumb(ctx, trail), S.article(ctx, g),
    ],
    body,
  });
}

export function guidesIndex(ctx) {
  const { guides, config } = ctx.site;
  const trail = [['Home', '/'], ['Guides', '/guides/']];
  const title = `Home Repair Guides for ${config.city}, ${config.state} Homeowners`;
  const description = `Plain-language guides for ${config.city} homeowners: a month-by-month maintenance calendar, permits and licenses, storm and freeze prep, and a move-in punch list.`;
  const body = `<header class="phead phead--plain">
  <div class="wrap">
    ${P.crumbs(ctx, trail)}
    <p class="kicker">Guides · ${esc(config.city)}, ${esc(config.stateName)}</p>
    <h1 class="phead__title">Guides for <span>${esc(config.city)} homeowners</span></h1>
    <p class="phead__lead">What the climate does to a house here, who is allowed to fix what, and what to check before the next storm or freeze. Written to be useful whether or not you ever hire us.</p>
  </div>
</header>
<section class="sec sec--list" aria-label="All guides">
  <div class="wrap">
    <div class="gcards gcards--index">${guides.map((g) => P.guideCard(ctx, g, 'h2')).join('')}</div>
  </div>
</section>
${P.ctaBand(ctx)}`;
  return page({
    ctx,
    title,
    description,
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title, description, type: 'CollectionPage', crumbs: true }),
      S.breadcrumb(ctx, trail),
      S.itemList(ctx, 'Guides', guides.map((g) => [g.title, guideUrl(g)])),
    ],
    body,
  });
}
