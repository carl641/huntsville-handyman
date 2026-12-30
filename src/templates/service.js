/* Service pages and the services index. */
import { page, arrow, listIcon } from './layout.js';
import * as P from './parts.js';
import * as S from './schema.js';
import { esc, inline, pad2, serviceUrl, areaUrl } from './util.js';

/** "TV Mounting in Huntsville, AL" → "TV Mounting <span>in Huntsville, AL</span>" */
export function splitTitle(h1) {
  const i = h1.lastIndexOf(' in ');
  return i < 0 ? esc(h1) : `${esc(h1.slice(0, i))} <span>${esc(h1.slice(i + 1))}</span>`;
}

export function servicePage(ctx, s) {
  const { byKey, groups, areas, config } = ctx.site;
  const group = groups.find((g) => g.id === s.group);
  const trail = [['Home', '/'], ['Services', '/services/'], [s.name, serviceUrl(s)]];
  const lower = s.short.charAt(0) === 'T' && s.short.startsWith('TV') ? s.short : s.short.charAt(0).toLowerCase() + s.short.slice(1);

  const head = `<header class="phead">
  <div class="wrap phead__grid">
    <div class="phead__text">
      ${P.crumbs(ctx, trail)}
      <p class="kicker">Service ${pad2(s.no)} · ${esc(group.label)}</p>
      <h1 class="phead__title">${splitTitle(s.h1)}</h1>
      <p class="phead__lead">${inline(s.lead, ctx)}</p>
      ${P.buttons(ctx, { list: false })}
    </div>
    <div class="phead__fig">
      ${P.houseFigure(ctx, {
        mode: 'focus',
        focus: s.key,
        no: s.no,
        caption: s.key === 'repairs' ? 'The whole house: one visit, one list. Drag to turn.' : `Where ${lower} happens. Drag to turn.`,
        label: `A 3D cutaway model of a house, turned to show where ${lower} happens.`,
      })}
    </div>
  </div>
</header>`;

  const spec = `<section class="specband" aria-label="At a glance">
  <div class="wrap">
    <dl class="spec">${s.spec.map(([k, v]) => `<div class="spec__row"><dt>${esc(k)}</dt><dd>${inline(v, ctx)}</dd></div>`).join('')}</dl>
  </div>
</section>`;

  const main = `<div class="svc__main">
      <section class="block" aria-labelledby="inc">
        <h2 class="block__h" id="inc">What’s included</h2>
        <ul class="checks">${s.includes.map((x) => `<li>${inline(x, ctx)}</li>`).join('')}</ul>
      </section>

      <section class="block block--local" aria-labelledby="loc">
        <p class="kicker">Local knowledge</p>
        <h2 class="block__h" id="loc">${esc(s.local.h)}</h2>
        ${s.local.p.map((x) => `<p>${inline(x, ctx)}</p>`).join('\n        ')}
      </section>

      <section class="block" aria-labelledby="how">
        <h2 class="block__h" id="how">How the job goes</h2>
        <ol class="steps">${s.steps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${inline(p, ctx)}</p></li>`).join('')}</ol>
      </section>

      <section class="block" aria-labelledby="know">
        <h2 class="block__h" id="know">Good to know</h2>
        <div class="know">${s.know.map(([h, p]) => `<div class="know__item"><h3>${esc(h)}</h3><p>${inline(p, ctx)}</p></div>`).join('')}</div>
      </section>

      <section class="block" aria-labelledby="not">
        <h2 class="block__h" id="not">What we leave to others</h2>
        <ul class="limits">${s.limits.map((x) => `<li>${inline(x, ctx)}</li>`).join('')}</ul>
        <p class="more"><a href="${ctx.to('/guides/alabama-handyman-permits-licenses/')}">Who can do what in Huntsville ${arrow}</a></p>
      </section>

      <section class="block" aria-labelledby="faq">
        <h2 class="block__h" id="faq">${esc(s.short)}: common questions</h2>
        ${P.faqList(ctx, s.faqs)}
      </section>
    </div>`;

  const side = `<aside class="svc__side">
      <section class="times" aria-labelledby="times">
        <h2 class="side__h" id="times">Typical time on site</h2>
        <p class="times__lead" data-needs-js>Tick a job to put it on your list.</p>
        <ul class="tasks">${s.tasks.map((t, i) => `<li>${P.taskButton(s, i)}</li>`).join('')}</ul>
        <p class="times__fine">Ranges are typical, not a quote. Photos get you a firm number.</p>
        <a class="btn btn--line btn--block" href="${ctx.to('/contact/#list')}">${listIcon}<span>Your job list</span><b data-list-count hidden>0</b></a>
      </section>
    </aside>`;

  const related = `<section class="sec sec--band" aria-labelledby="rel">
  <div class="wrap">
    <h2 class="sec__h" id="rel">Often on the same list</h2>
    <div class="scards">${s.related.map((k) => P.serviceCard(ctx, byKey[k])).join('')}</div>
    <p class="more"><a href="${ctx.to('/services/')}">All ${ctx.site.services.length} services ${arrow}</a></p>
    <nav class="nearband" aria-labelledby="near">
      <h2 class="nearband__h" id="near">${esc(s.short)} near you</h2>
      <ul class="chips">${areas.map((a) => `<li><a href="${ctx.to(areaUrl(a))}">${esc(a.name)}</a></li>`).join('')}</ul>
    </nav>
  </div>
</section>`;

  return page({
    ctx,
    title: s.metaTitle,
    description: s.metaDesc,
    house: true,
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title: s.metaTitle, description: s.metaDesc, crumbs: true }),
      S.breadcrumb(ctx, trail), S.service(ctx, s, `${config.city}, ${config.state}`), S.faqPage(ctx, s.faqs),
    ],
    body: `<article class="svc">
${head}
${spec}
<div class="wrap svc__grid">
    ${main}
    ${side}
</div>
${related}
${P.ctaBand(ctx, { title: 'Is this on your list?', accent: 'Send a photo.' })}
</article>`,
  });
}

export function servicesIndex(ctx) {
  const { services, groups, config } = ctx.site;
  const trail = [['Home', '/'], ['Services', '/services/']];
  const title = `Handyman Services in ${config.city}, ${config.state} | ${services.length} Kinds of Odd Jobs`;
  const description = `Every job ${config.name} takes on in ${config.city}, Madison and ${config.county}: outdoor repairs, hauling, indoor fixes and punch lists, with typical time on site.`;
  const body = `<header class="phead phead--plain">
  <div class="wrap">
    ${P.crumbs(ctx, trail)}
    <p class="kicker">Services · ${esc(config.city)}, ${esc(config.stateName)}</p>
    <h1 class="phead__title">Handyman services <span>in ${esc(config.city)}, ${config.state}</span></h1>
    <p class="phead__lead">${services.length} kinds of job, all measured in hours, not weeks. Each page covers what is included, how long it usually takes, what the local conditions do to it, and where our part stops.</p>
    ${P.buttons(ctx)}
  </div>
</header>
${groups.map((g) => {
    const list = services.filter((s) => s.group === g.id);
    return `<section class="sec sec--list" aria-labelledby="g-${g.id}">
  <div class="wrap">
    <h2 class="sec__h" id="g-${g.id}">${esc(g.long)}</h2>
    <div class="scards scards--index">${list.map((s) => P.serviceCard(ctx, s)).join('')}</div>
  </div>
</section>`;
  }).join('\n')}
<section class="sec sec--ink" aria-labelledby="not-title">
  <div class="wrap std std--solo">
    ${referHere(ctx)}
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
      S.itemList(ctx, 'Handyman services', services.map((s) => [s.name, serviceUrl(s)])),
    ],
    body,
  });
}

function referHere(ctx) {
  const { home } = ctx.site;
  return `<div class="refer refer--wide">
  <h2 class="refer__h" id="not-title">Not on the list, on purpose</h2>
  <p class="refer__p">Some work belongs to licensed trades in Alabama. If it turns up on your list, we will tell you and point you to the right kind of company.</p>
  <table class="refer__table">
    <thead><tr><th scope="col">The job</th><th scope="col">Who should do it</th></tr></thead>
    <tbody>${home.referrals.map(([job, who]) => `<tr><td>${esc(job)}</td><td>${esc(who)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="more"><a href="${ctx.to('/guides/alabama-handyman-permits-licenses/')}">Who can do what in Huntsville: the full guide ${arrow}</a></p>
</div>`;
}
