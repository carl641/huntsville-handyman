/* About, FAQ, Contact and the 404 page. */
import { page, arrow, tel, sms, phoneIcon, textIcon } from './layout.js';
import * as P from './parts.js';
import * as S from './schema.js';
import { esc, inline, serviceUrl } from './util.js';
import { referTable } from './home.js';

export function aboutPage(ctx) {
  const { config, home, services, areas } = ctx.site;
  const trail = [['Home', '/'], ['About', '/about/']];
  const title = `About ${config.name} | Small Jobs, Taken Seriously`;
  const description = `${config.name} does the repairs and odd jobs that fall between a contractor and a Saturday, for homes in ${config.city}, Madison and ${config.county}, ${config.stateName}.`;
  const story = (config.story || []).length
    ? `<section class="block" aria-labelledby="story"><h2 class="block__h" id="story">Who we are</h2>${config.story.map((p) => `<p>${inline(p, ctx)}</p>`).join('')}</section>`
    : '';
  const credentials = config.credentials.length
    ? `<section class="block" aria-labelledby="cred"><h2 class="block__h" id="cred">Credentials</h2><ul class="checks">${config.credentials.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></section>`
    : '';
  const body = `<header class="phead phead--plain">
  <div class="wrap">
    ${P.crumbs(ctx, trail)}
    <p class="kicker">About · ${esc(config.city)}, ${esc(config.stateName)}</p>
    <h1 class="phead__title">Small jobs, <span>taken seriously.</span></h1>
    <p class="phead__lead">${esc(config.name)} does the work that falls between a contractor and a Saturday. A contractor wants a kitchen. You have a door that sticks, a gutter that overflows, a TV still in its box and a fence panel lying in the yard. That list is the whole business.</p>
  </div>
</header>
<div class="wrap svc__grid svc__grid--about">
  <div class="svc__main">
    ${story}
    <section class="block" aria-labelledby="what">
      <h2 class="block__h" id="what">What we do</h2>
      <p>Repairs and odd jobs measured in hours, not weeks, on houses in ${esc(config.city)}, Madison and the rest of ${esc(config.county)}. That covers ${services.length} kinds of work, from <a href="${ctx.to('/services/gutter-cleaning/')}">gutter cleaning</a> and <a href="${ctx.to('/services/fence-repair/')}">fence repair</a> outside to <a href="${ctx.to('/services/drywall-repair/')}">drywall</a>, <a href="${ctx.to('/services/tv-mounting/')}">TV mounting</a> and <a href="${ctx.to('/services/furniture-assembly/')}">furniture assembly</a> inside. Most visits are a list: six or eight small things, done in one trip.</p>
      <p>The houses here run from nineteenth-century homes in Twickenham to subdivisions that were pasture five years ago, and they do not fail the same way. Plaster cracks differently from drywall. A crawlspace freezes differently from a slab. Red clay moves everything a little every year. The <a href="${ctx.to('/service-areas/')}">service-area pages</a> and <a href="${ctx.to('/guides/')}">guides</a> on this site are where that local detail is written down.</p>
    </section>
    <section class="block" aria-labelledby="how">
      <h2 class="block__h" id="how">How we work</h2>
      <ol class="steps steps--plain">${home.standards.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${inline(p, ctx)}</p></li>`).join('')}</ol>
    </section>
    <section class="block block--local" aria-labelledby="not">
      <p class="kicker">Where the job stops</p>
      <h2 class="block__h" id="not">What we are not</h2>
      <p>We are not a general contractor, an electrician, a plumber, a roofer, a locksmith or a moving company. Alabama licenses those trades for good reasons, and a handyman who blurs the line is doing you no favors. When part of your list belongs to one of them, you hear it at the quote, with a pointer to the right kind of company.</p>
      ${referTable(ctx, 'h3')}
    </section>
    ${credentials}
    <section class="block" aria-labelledby="house">
      <h2 class="block__h" id="house">About the house on this site</h2>
      <p>The model on the <a href="${ctx.to('/')}">home page</a> is not anyone’s address. It is a composite: a single-story house of the kind built all over Huntsville, with a gabled roof, a small front porch, a deck out back, a privacy fence and a slice of red clay underneath. Every numbered marker on it is a job we do. Lift the roof and the indoor ones appear. And yes, somebody’s kid built a model rocket in the backyard. This is Huntsville.</p>
    </section>
  </div>
  <aside class="svc__side">
    <div class="sidebox sidebox--call">
      <h2 class="side__h">Get in touch</h2>
      <p class="sidebox__phone"><a href="${tel(ctx.site)}">${esc(config.phone.display)}</a></p>
      <p>${config.textable ? 'Call or text.' : 'Call.'} ${esc(config.hoursShort)}.</p>
      <a class="btn btn--line btn--block" href="${ctx.to('/contact/')}">Contact &amp; job list ${arrow}</a>
    </div>
    <nav class="near" aria-labelledby="ab-areas">
      <h2 class="side__h" id="ab-areas">Where we work</h2>
      <ul>${areas.map((a) => `<li><a href="${ctx.to(`/service-areas/${a.slug}/`)}">${esc(a.name)}</a></li>`).join('')}</ul>
    </nav>
  </aside>
</div>
${P.ctaBand(ctx)}`;
  return page({
    ctx,
    title,
    description,
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title, description, type: 'AboutPage', crumbs: true }),
      S.breadcrumb(ctx, trail),
    ],
    body,
  });
}

export function faqPage(ctx) {
  const { config, faqs } = ctx.site;
  const trail = [['Home', '/'], ['FAQ', '/faq/']];
  const title = `Handyman FAQ | ${config.city}, ${config.state} Quotes, Permits & Scheduling`;
  const description = `Answers about quotes, scheduling, what a handyman can and can’t do in Alabama, permits in ${config.city} and the areas ${config.name} serves.`;
  const all = faqs.flatMap((g) => g.items.map((i) => [i.q, i.a]));
  if (config.credentials.length) all.push(['What licenses and insurance do you carry?', `${config.credentials.join('. ')}.`]);
  const body = `<header class="phead phead--plain">
  <div class="wrap">
    ${P.crumbs(ctx, trail)}
    <p class="kicker">Questions · ${esc(config.city)}, ${esc(config.stateName)}</p>
    <h1 class="phead__title">Questions, <span>answered straight.</span></h1>
    <p class="phead__lead">How quotes work, what we do and don’t do, and the Huntsville-specific things worth knowing before a repair. If yours isn’t here, ${config.textable ? 'call or text' : 'call'} <a href="${tel(ctx.site)}">${esc(config.phone.display)}</a>.</p>
  </div>
</header>
<div class="wrap faqpage">
  ${faqs.map((g, i) => `<section class="faqpage__group" aria-labelledby="fg-${i}">
    <h2 class="sec__h" id="fg-${i}">${esc(g.h)}</h2>
    ${P.faqList(ctx, g.items.map((x) => [x.q, x.a]))}
  </section>`).join('\n  ')}
  ${config.credentials.length ? `<section class="faqpage__group"><h2 class="sec__h">Credentials</h2>${P.faqList(ctx, [['What licenses and insurance do you carry?', `${config.credentials.join('. ')}.`]])}</section>` : ''}
  <p class="aside-note">Service-specific questions, such as how high to mount a TV or when to clean gutters, are answered on each <a href="${ctx.to('/services/')}">service page</a>.</p>
</div>
${P.ctaBand(ctx, { title: 'Still wondering?', accent: 'Just ask.' })}`;
  return page({
    ctx,
    title,
    description,
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title, description, type: 'FAQPage', crumbs: true }),
      S.breadcrumb(ctx, trail), S.faqPage(ctx, all),
    ],
    body,
  });
}

export function contactPage(ctx) {
  const { config, areas } = ctx.site;
  const trail = [['Home', '/'], ['Contact', '/contact/']];
  const title = `Contact ${config.name} | ${config.textable ? 'Call or Text' : 'Call'} ${config.phone.display}`;
  const description = `${config.textable ? 'Call or text' : 'Call'} ${config.phone.display} for handyman work in ${config.city}, Madison and ${config.county}. Build your job list here and send it in one message.`;
  const body = `<header class="phead phead--plain phead--contact">
  <div class="wrap contact">
    <div class="contact__text">
      ${P.crumbs(ctx, trail)}
      <p class="kicker">Contact · ${esc(config.city)}, ${esc(config.stateName)}</p>
      <h1 class="phead__title">${config.textable ? 'Call or text.' : 'Call us.'} <span>That’s the whole form.</span></h1>
      <p class="phead__lead">No contact form and no inbox to get lost in. ${config.textable ? 'A text with photos is the fastest way to a firm price; a call is fine too.' : 'Call with your list and we will take it from there.'}</p>
      <p class="contact__phone"><a href="${tel(ctx.site)}">${esc(config.phone.display)}</a></p>
      <div class="btns">
        <a class="btn btn--primary" href="${tel(ctx.site)}">${phoneIcon}<span>Call now</span></a>
        ${config.textable ? `<a class="btn" href="${sms(ctx.site)}">${textIcon}<span>Send a text</span></a>` : ''}
      </div>
    </div>
    <dl class="contact__facts">
      <div><dt>Hours</dt><dd>${config.hours.map((h) => `<span>${esc(h.label)} ${esc(h.text)}</span>`).join('')}</dd></div>
      <div><dt>Area</dt><dd><span>${esc(config.city)}, Madison and ${esc(config.county)}, ${config.state}</span><a href="${ctx.to('/service-areas/')}">See the map ${arrow}</a></dd></div>
      <div><dt>What to send</dt><dd><span>A close-up and a wide photo of each job</span><span>Your neighborhood or ZIP code</span><span>Anything unusual: stairs, gates, pets, parking</span></dd></div>
    </dl>
  </div>
</header>
<section class="sec" aria-labelledby="list-title">
  <div class="wrap">
    ${P.sectionHead({ no: '01', label: 'Job-list builder', title: 'Build the list. <span>Send it once.</span>', id: 'list-title', lead: 'Tick the jobs you need. The list adds up roughly how long the visit takes and becomes a ready-to-send text.' })}
    ${P.planner(ctx, { id: 'list', open: 3 })}
  </div>
</section>
<section class="sec sec--band" aria-labelledby="where-title">
  <div class="wrap">
    <h2 class="sec__h" id="where-title">Areas we cover</h2>
    <ul class="chips">${areas.map((a) => `<li><a href="${ctx.to(`/service-areas/${a.slug}/`)}">${esc(a.name)}</a></li>`).join('')}</ul>
  </div>
</section>`;
  return page({
    ctx,
    title,
    description,
    schema: [
      S.business(ctx.site), S.website(ctx.site),
      S.webpage(ctx, { title, description, type: 'ContactPage', crumbs: true }),
      S.breadcrumb(ctx, trail),
    ],
    body,
  });
}

export function notFoundPage(ctx) {
  const { config, services } = ctx.site;
  const picks = ['repairs', 'gutters', 'tv', 'drywall'].map((k) => services.find((s) => s.key === k));
  const body = `<header class="phead phead--plain phead--404">
  <div class="wrap">
    <p class="kicker">Error 404 · Page not found</p>
    <h1 class="phead__title">This page <span>didn’t reach orbit.</span></h1>
    <p class="phead__lead">The link is broken or the page has moved. The rest of the site is right where it should be.</p>
    <div class="btns">
      <a class="btn btn--primary" href="${ctx.to('/')}">Back to the home page</a>
      <a class="btn" href="${ctx.to('/services/')}">All services</a>
      <a class="btn btn--line" href="${tel(ctx.site)}">${phoneIcon}<span>${esc(config.phone.display)}</span></a>
    </div>
    <ul class="chips chips--404">${picks.map((s) => `<li><a href="${ctx.to(serviceUrl(s))}">${esc(s.short)}</a></li>`).join('')}<li><a href="${ctx.to('/service-areas/')}">Service areas</a></li><li><a href="${ctx.to('/guides/')}">Guides</a></li></ul>
  </div>
</header>`;
  return page({
    ctx,
    title: `Page not found | ${config.name}`,
    description: 'That page could not be found.',
    noindex: true,
    schema: [],
    body,
  });
}
