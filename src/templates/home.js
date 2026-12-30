/* The home page. */
import { page, arrow } from './layout.js';
import * as P from './parts.js';
import * as S from './schema.js';
import { esc, inline, pad2, serviceUrl } from './util.js';

function tour(ctx) {
  const { services, groups, home } = ctx.site;
  const rows = groups.map((g) => {
    const list = services.filter((s) => s.group === g.id);
    return `<h3 class="rows__group">${esc(g.long)}${g === groups[0] ? ' <span>the roof lifts off for these</span>' : ''}</h3>
      <ol class="rows" start="${list[0].no}">${list.map((s) => `
        <li class="row" data-house-key="${s.key}" data-house-label="${esc(s.short)}">
          <a class="row__link" href="${ctx.to(serviceUrl(s))}">
            <span class="row__no" aria-hidden="true">${pad2(s.no)}</span>
            <span class="row__body"><span class="row__name">${esc(s.short)}</span><span class="row__blurb">${esc(s.blurb)}</span></span>
            <span class="row__meta"><span class="row__time">${esc(s.time)}</span>${arrow}</span>
          </a>
        </li>`).join('')}
      </ol>`;
  }).join('\n');

  return `<section class="tour" data-house-scope aria-labelledby="hero-title">
  <div class="wrap tour__grid">
    <div class="hero">
      <p class="kicker">${esc(home.hero.kicker)}</p>
      <h1 class="hero__title" id="hero-title">${esc(home.hero.title[0])} <span>${esc(home.hero.title[1])}</span></h1>
    </div>
    <div class="hero__body">
      <p class="hero__lead">${esc(home.hero.lead)}</p>
      ${P.buttons(ctx)}
      <p class="hero__hint"><span aria-hidden="true">↓</span> ${esc(home.hero.hint)}</p>
    </div>
    <div class="tour__fig">
      ${P.houseFigure(ctx, { mode: 'tour', no: 1, caption: 'A typical Huntsville house, cut away to show the inside.', extra: '<span class="hsv" aria-hidden="true"><i>H</i><i>S</i><i>V</i></span>' })}
    </div>
    <div class="tour__list" id="services">
      <h2 class="tour__h"><span class="sh__no">01</span> ${services.length} jobs, one house</h2>
      ${rows}
      <p class="more"><a href="${ctx.to('/services/')}">All services, side by side ${arrow}</a></p>
    </div>
  </div>
</section>`;
}

function how(ctx) {
  const { home } = ctx.site;
  return `<section class="sec sec--ink" aria-labelledby="how-title">
  <div class="wrap">
    ${P.sectionHead({ no: '02', label: 'How it works', title: 'Four steps. <span>No mystery.</span>', id: 'how-title' })}
    <ol class="tminus">${home.steps.map(([t, h, p]) => `
      <li class="tminus__step">
        <p class="tminus__t" aria-hidden="true">${esc(t)}</p>
        <h3 class="tminus__h">${esc(h)}</h3>
        <p>${inline(p, ctx)}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

function plan(ctx) {
  return `<section class="sec" aria-labelledby="plan-title">
  <div class="wrap">
    ${P.sectionHead({ no: '03', label: 'Job-list builder', title: 'Build the list. <span>See the time.</span>', id: 'plan-title', lead: 'Tick what you need. The list adds up roughly how long the visit takes, then goes to us as one text.' })}
    ${P.planner(ctx, { id: 'job-list', open: 2 })}
  </div>
</section>`;
}

function local(ctx) {
  const { home, calendar, byKey } = ctx.site;
  const conds = home.conditions.map((c) => `
      <li class="cond">
        <p class="cond__stat">${esc(c.stat)}</p>
        <p class="cond__unit">${esc(c.unit)}</p>
        <h3 class="cond__h">${esc(c.h)}</h3>
        <p class="cond__p">${inline(c.p, ctx)}</p>
        <p class="cond__links">${c.links.filter((k) => byKey[k]).map((k) => `<a href="${ctx.to(serviceUrl(byKey[k]))}">${esc(byKey[k].short)}</a>`).join('')}</p>
      </li>`).join('');
  const tabs = calendar.map((m, i) => `<button class="months__tab" type="button" role="tab" id="mt-${i}" aria-controls="mp-${i}" aria-selected="false" tabindex="-1"><span>${esc(m.short)}</span></button>`).join('');
  const panels = calendar.map((m, i) => `
      <div class="month" role="tabpanel" id="mp-${i}" aria-labelledby="mt-${i}" data-month="${i}">
        <p class="month__theme">${esc(m.theme)}</p>
        <h4 class="month__h">${esc(m.name)} in Huntsville</h4>
        <p class="month__note">${inline(m.note, ctx)}</p>
        ${P.monthTasks(ctx, m)}
      </div>`).join('');
  return `<section class="sec sec--band" aria-labelledby="local-title">
  <div class="wrap">
    ${P.sectionHead({ no: '04', label: 'Local conditions', title: 'Built for <span>North Alabama</span> houses.', id: 'local-title', lead: 'A house in Huntsville wears out differently from one in Phoenix or Boston. These are the conditions behind most of the repair calls here.' })}
    <ul class="conds">${conds}</ul>
    <div class="months" data-months>
      <div class="months__head">
        <h3 class="months__title">What does a Huntsville house need <span>this month?</span></h3>
        <p class="months__sub">From our <a href="${ctx.to('/guides/huntsville-home-maintenance-calendar/')}">home maintenance calendar</a>.</p>
      </div>
      <div class="months__tabs" role="tablist" aria-label="Month">${tabs}</div>
      <div class="months__panels">${panels}</div>
    </div>
  </div>
</section>`;
}

function area(ctx) {
  return `<section class="sec" aria-labelledby="area-title">
  <div class="wrap areas">
    <div class="areas__text">
      ${P.sectionHead({ no: '05', label: 'Service area', title: 'From Hazel Green <span>to the river.</span>', id: 'area-title', lead: 'Huntsville, Madison and the rest of Madison County. Each neighborhood page covers the houses there and the jobs they tend to need.' })}
      ${P.areaList(ctx)}
      <p class="more"><a href="${ctx.to('/service-areas/')}">All service areas ${arrow}</a></p>
    </div>
    <div class="areas__map">${P.areaMap(ctx, { no: 2 })}</div>
  </div>
</section>`;
}

function standards(ctx) {
  const { home } = ctx.site;
  return `<section class="sec sec--ink" aria-labelledby="std-title">
  <div class="wrap">
    ${P.sectionHead({ no: '06', label: 'How we work', title: 'Small jobs, <span>taken seriously.</span>', id: 'std-title' })}
    <div class="std">
      <ol class="std__list">${home.standards.map(([h, p]) => `
        <li><h3>${esc(h)}</h3><p>${inline(p, ctx)}</p></li>`).join('')}
      </ol>
      ${referTable(ctx)}
    </div>
  </div>
</section>`;
}

export function referTable(ctx, tag = 'h3') {
  const { home } = ctx.site;
  return `<div class="refer">
  <${tag} class="refer__h">What we hand off, and to whom</${tag}>
  <p class="refer__p">A good handyman knows where the job stops. In Alabama, these belong to someone else:</p>
  <table class="refer__table">
    <thead><tr><th scope="col">The job</th><th scope="col">Who should do it</th></tr></thead>
    <tbody>${home.referrals.map(([job, who]) => `<tr><td>${esc(job)}</td><td>${esc(who)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="more"><a href="${ctx.to('/guides/alabama-handyman-permits-licenses/')}">Who can do what in Huntsville: the full guide ${arrow}</a></p>
</div>`;
}

function guides(ctx) {
  return `<section class="sec" aria-labelledby="guides-title">
  <div class="wrap">
    ${P.sectionHead({ no: '07', label: 'Guides', title: 'Read these <span>before you hire anyone.</span>', id: 'guides-title', lead: 'Plain-language guides for Huntsville homeowners. They are useful whether or not you ever call us.' })}
    <div class="gcards">${ctx.site.guides.map((g) => P.guideCard(ctx, g)).join('')}</div>
  </div>
</section>`;
}

function faq(ctx, faqs) {
  return `<section class="sec sec--band" aria-labelledby="faq-title">
  <div class="wrap faqsec">
    ${P.sectionHead({ no: '08', label: 'Questions', title: 'Asked before <span>the first visit.</span>', id: 'faq-title' })}
    <div class="faqsec__body">
      ${P.faqList(ctx, faqs)}
      <p class="more"><a href="${ctx.to('/faq/')}">All questions and answers ${arrow}</a></p>
    </div>
  </div>
</section>`;
}

export function home(ctx) {
  const { config, faqs } = ctx.site;
  const homeFaqs = faqs.flatMap((g) => g.items.filter((i) => i.home).map((i) => [i.q, i.a]));
  const title = `${config.name} | Odd Jobs & Home Repairs in ${config.city}, ${config.state}`;
  const description = `Handyman for ${config.city}, Madison and ${config.county}, ${config.state}: doors, drywall, faucets, TV mounting, blinds, shelving and honey-do lists. ${config.textable ? 'Call or text' : 'Call'} ${config.phone.display}.`;
  return page({
    ctx,
    title,
    description,
    house: true,
    bodyClass: 'is-home',
    schema: [S.business(ctx.site, true), S.website(ctx.site), S.webpage(ctx, { title, description }), S.faqPage(ctx, homeFaqs)],
    body: [tour(ctx), how(ctx), plan(ctx), local(ctx), area(ctx), standards(ctx), guides(ctx), faq(ctx, homeFaqs), P.ctaBand(ctx)].join('\n'),
  });
}
