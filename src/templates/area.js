/* Service-area pages and their index. */
import { page, arrow } from './layout.js';
import * as P from './parts.js';
import * as S from './schema.js';
import { esc, inline, pad2, serviceUrl, areaUrl } from './util.js';
import { splitTitle } from './service.js';

export function areaPage(ctx, a) {
  const { byKey, services, areas, config } = ctx.site;
  const trail = [['Home', '/'], ['Service areas', '/service-areas/'], [a.name, areaUrl(a)]];
  const no = areas.indexOf(a) + 1;

  const head = `<header class="phead">
  <div class="wrap phead__grid phead__grid--map">
    <div class="phead__text">
      ${P.crumbs(ctx, trail)}
      <p class="kicker">Service area ${pad2(no)} · ZIP ${a.zips.join(', ')}</p>
      <h1 class="phead__title">${splitTitle(a.h1)}</h1>
      <p class="phead__lead">${inline(a.lead, ctx)}</p>
      ${P.buttons(ctx)}
    </div>
    <div class="phead__map">${P.areaMap(ctx, { highlight: a.slug, no: 1 })}</div>
  </div>
</header>`;

  const spec = `<section class="specband" aria-label="At a glance">
  <div class="wrap">
    <dl class="spec">${a.facts.map(([k, v]) => `<div class="spec__row"><dt>${esc(k)}</dt><dd>${inline(v, ctx)}</dd></div>`).join('')}</dl>
  </div>
</section>`;

  const main = `<div class="svc__main">
      <section class="block" aria-labelledby="houses">
        <h2 class="block__h" id="houses">${esc(a.houses.h)}</h2>
        ${a.houses.p.map((x) => `<p>${inline(x, ctx)}</p>`).join('\n        ')}
      </section>

      <section class="block" aria-labelledby="jobs">
        <h2 class="block__h" id="jobs">Jobs these houses tend to need</h2>
        <ul class="jobs">${a.jobs.filter(([key]) => byKey[key]).map(([key, why]) => {
          const s = byKey[key];
          return `<li class="jobs__item">
            <a class="jobs__link" href="${ctx.to(serviceUrl(s))}"><span class="jobs__no" aria-hidden="true">${pad2(s.no)}</span><span class="jobs__name">${esc(s.short)}</span>${arrow}</a>
            <p>${inline(why, ctx)}</p>
          </li>`;
        }).join('')}</ul>
      </section>

      <section class="block block--local" aria-labelledby="notes">
        <p class="kicker">Local knowledge</p>
        <h2 class="block__h" id="notes">Good to know in ${esc(a.name)}</h2>
        <div class="know">${a.notes.map(([h, p]) => `<div class="know__item"><h3>${esc(h)}</h3><p>${inline(p, ctx)}</p></div>`).join('')}</div>
      </section>

      <section class="block" aria-labelledby="faq">
        <h2 class="block__h" id="faq">Questions from ${esc(a.name)}</h2>
        ${P.faqList(ctx, a.faqs)}
      </section>
    </div>`;

  const side = `<aside class="svc__side">
      <nav class="near near--services" aria-labelledby="all-svc">
        <h2 class="side__h" id="all-svc">Every service, in ${esc(a.name)}</h2>
        <ul>${services.map((s) => `<li><a href="${ctx.to(serviceUrl(s))}">${esc(s.short)}</a></li>`).join('')}</ul>
      </nav>
      <nav class="near" aria-labelledby="nearby">
        <h2 class="side__h" id="nearby">Nearby areas</h2>
        <ul>${a.nearby.map((slug) => areas.find((x) => x.slug === slug)).map((n) => `<li><a href="${ctx.to(areaUrl(n))}">${esc(n.name)}</a></li>`).join('')}</ul>
        <p class="more"><a href="${ctx.to('/service-areas/')}">All service areas ${arrow}</a></p>
      </nav>
    </aside>`;

  return page({
    ctx,
    title: a.metaTitle,
    description: a.metaDesc,
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title: a.metaTitle, description: a.metaDesc, crumbs: true }),
      S.breadcrumb(ctx, trail),
      {
        '@type': 'Service',
        '@id': `${ctx.url}#service`,
        name: `Handyman services in ${a.place}`,
        serviceType: 'Handyman',
        description: a.metaDesc,
        url: ctx.url,
        provider: { '@id': S.ids(ctx.site).business },
        areaServed: { '@type': 'Place', name: a.place, address: { '@type': 'PostalAddress', addressRegion: config.state, addressCountry: 'US', postalCode: a.zips[0] } },
      },
      S.faqPage(ctx, a.faqs),
    ],
    body: `<article class="svc svc--area">
${head}
${spec}
<div class="wrap svc__grid">
    ${main}
    ${side}
</div>
${P.ctaBand(ctx, { title: `In ${a.name.replace(/,.*$/, '')}?`, accent: 'Send the list.' })}
</article>`,
  });
}

export function areasIndex(ctx) {
  const { areas, config } = ctx.site;
  const trail = [['Home', '/'], ['Service areas', '/service-areas/']];
  const title = `Handyman Service Areas | ${config.city}, Madison & ${config.county}, ${config.state}`;
  const description = `Where ${config.name} works: ${areas.length} areas across ${config.city}, Madison and ${config.county}, ${config.stateName}, with the houses, ZIP codes and usual repair jobs in each.`;
  const body = `<header class="phead">
  <div class="wrap phead__grid phead__grid--map">
    <div class="phead__text">
      ${P.crumbs(ctx, trail)}
      <p class="kicker">Service areas · ${esc(config.county)}, ${esc(config.stateName)}</p>
      <h1 class="phead__title">Where we work <span>in ${esc(config.city)} and ${esc(config.county)}</span></h1>
      <p class="phead__lead">From Hazel Green down to the Tennessee River and from Madison across to Owens Cross Roads. A bungalow in Five Points and a new build in Harvest need different things, so each area gets its own page.</p>
      ${P.buttons(ctx)}
    </div>
    <div class="phead__map">${P.areaMap(ctx, { no: 1 })}</div>
  </div>
</header>
<section class="sec sec--list" aria-labelledby="areas-h">
  <div class="wrap">
    <h2 class="sec__h" id="areas-h">${areas.length} areas, each with its own kind of house</h2>
    <div class="acards">${areas.map((a, i) => P.areaCard(ctx, a, i + 1)).join('')}</div>
    <p class="aside-note">Not sure which one you are in, or a little outside the map? Call or text and ask. Trash, permit and historic-district rules differ between the City of Huntsville, the City of Madison and unincorporated Madison County, and each page notes which apply.</p>
  </div>
</section>
${P.ctaBand(ctx)}`;
  return page({
    ctx,
    title,
    description,
    schema: [
      S.business(ctx.site, true), S.website(ctx.site),
      S.webpage(ctx, { title, description, type: 'CollectionPage', crumbs: true }),
      S.breadcrumb(ctx, trail),
      S.itemList(ctx, 'Service areas', areas.map((a) => [a.name, areaUrl(a)])),
    ],
    body,
  });
}
