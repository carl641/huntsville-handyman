/* Components shared between pages. */
import { esc, inline, range, pad2, cx, serviceUrl, areaUrl, guideUrl } from './util.js';
import { arrow, phoneIcon, textIcon, listIcon, tel, sms } from './layout.js';

/* ── Small pieces ───────────────────────────────────────────────────── */

export function crumbs(ctx, items) {
  const last = items.length - 1;
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([label, url], i) => (
    i === last
      ? `<li aria-current="page">${esc(label)}</li>`
      : `<li><a href="${ctx.to(url)}">${esc(label)}</a></li>`
  )).join('')}</ol></nav>`;
}

/** Section heading: a stencil number, a mono label, the title and an optional lead. */
export function sectionHead({ no, label, title, lead, id, tag = 'h2', ctx }) {
  return `<header class="sh">
  <p class="sh__tag">${no ? `<span class="sh__no">${no}</span>` : ''}<span class="sh__label">${esc(label)}</span></p>
  <${tag} class="sh__title"${id ? ` id="${id}"` : ''}>${title}</${tag}>
  ${lead ? `<p class="sh__lead">${ctx ? inline(lead, ctx) : esc(lead)}</p>` : ''}
</header>`;
}

/** Call / text / list buttons. */
export function buttons(ctx, { list = true, text = 'Text a photo', small = false } = {}) {
  const c = ctx.site.config;
  return `<div class="${cx('btns', small && 'btns--small')}">
  <a class="btn btn--primary" href="${tel(ctx.site)}">${phoneIcon}<span>Call ${esc(c.phone.display)}</span></a>
  ${c.textable ? `<a class="btn" href="${sms(ctx.site)}">${textIcon}<span>${esc(text)}</span></a>` : ''}
  ${list ? `<p class="btns__also"><a href="${ctx.to('/contact/#list')}">or build a job list ${arrow}</a></p>` : ''}
</div>`;
}

export function faqList(ctx, faqs, tag = 'h3') {
  return `<div class="faq">${faqs.map(([q, a]) => `
  <details class="faq__item">
    <summary><${tag} class="faq__q">${esc(q)}</${tag}><span class="faq__mark" aria-hidden="true"></span></summary>
    <div class="faq__a"><p>${inline(a, ctx)}</p></div>
  </details>`).join('')}
</div>`;
}

export function ctaBand(ctx, { title = 'Got a list?', accent = 'Send it over.', text } = {}) {
  const c = ctx.site.config;
  const body = text || `${c.textable ? 'Text a few photos and a line about each job, or call.' : 'Call with your list.'} You get a price for the visit before anything is scheduled.`;
  return `<section class="cta" aria-labelledby="cta-title">
  <div class="wrap cta__in">
    <p class="cta__count" aria-hidden="true">T–0</p>
    <div class="cta__body">
      <h2 class="cta__title" id="cta-title">${esc(title)} <span>${esc(accent)}</span></h2>
      <p class="cta__text">${esc(body)}</p>
      ${buttons(ctx)}
      <p class="cta__fine">${esc(c.hoursShort)} · ${esc(c.city)}, Madison &amp; ${esc(c.county)}</p>
    </div>
  </div>
</section>`;
}

/* ── Cards ──────────────────────────────────────────────────────────── */

export function serviceCard(ctx, s, tag = 'h3') {
  return `<a class="scard" href="${ctx.to(serviceUrl(s))}">
  <span class="scard__no" aria-hidden="true">${pad2(s.no)}</span>
  <${tag} class="scard__name">${esc(s.short)}</${tag}>
  <span class="scard__blurb">${esc(s.blurb)}</span>
  <span class="scard__meta"><span>${esc(s.time)}</span>${arrow}</span>
</a>`;
}

export function areaCard(ctx, a, no, tag = 'h3') {
  return `<a class="acard" href="${ctx.to(areaUrl(a))}">
  <span class="acard__no" aria-hidden="true">${no}</span>
  <${tag} class="acard__name">${esc(a.name)}</${tag}>
  <span class="acard__zip">${a.zips.join(' · ')}</span>
  <span class="acard__blurb">${esc(a.blurb)}</span>
  <span class="acard__go">${arrow}</span>
</a>`;
}

export function guideCard(ctx, g, tag = 'h3') {
  return `<a class="gcard" href="${ctx.to(guideUrl(g))}">
  <span class="gcard__kicker">${esc(g.kicker)} · ${g.readMins} min read</span>
  <${tag} class="gcard__title">${esc(g.title)}</${tag}>
  <span class="gcard__blurb">${esc(g.blurb)}</span>
  <span class="gcard__go">Read the guide ${arrow}</span>
</a>`;
}

/* ── The 3D figure ──────────────────────────────────────────────────── */

export function houseFigure(ctx, { mode = 'tour', focus = '', no = 1, caption, label, toggle = true, extra = '' }) {
  const alt = label || 'A 3D cutaway model of a typical Huntsville house. Numbered markers show where each service happens; the same services are listed in the text beside it.';
  return `<figure class="fig" data-house="${mode}"${focus ? ` data-focus="${focus}"` : ''}>
  <div class="fig__stage">
    <canvas role="img" aria-label="${esc(alt)}"></canvas>
    <div class="fig__pins" aria-hidden="true"></div>
    <img class="fig__poster" src="${ctx.to('/assets/img/house-poster.webp')}" width="1200" height="900" alt="${esc(alt)}" loading="lazy" decoding="async">
    <span class="crop crop--tl" aria-hidden="true"></span><span class="crop crop--tr" aria-hidden="true"></span><span class="crop crop--bl" aria-hidden="true"></span><span class="crop crop--br" aria-hidden="true"></span>
    ${mode === 'tour' ? '<p class="fig__hint" aria-hidden="true">Drag to turn</p>' : ''}
    ${extra}
  </div>
  <figcaption class="fig__cap">
    <span class="fig__no">Fig. ${no}</span>
    <span class="fig__text">${esc(caption)}</span>
    ${toggle ? '<button class="fig__toggle" type="button" aria-pressed="false"><span>Lift the roof</span></button>' : ''}
  </figcaption>
</figure>`;
}

/* ── Job list ───────────────────────────────────────────────────────── */

export function taskButton(s, i) {
  const [label, min, max] = s.tasks[i];
  return `<button class="task" type="button" data-task="${s.key}:${i}" data-label="${esc(label)}" data-min="${min}" data-max="${max}" aria-pressed="false"><span class="task__box" aria-hidden="true"></span><span class="task__label">${esc(label)}</span><span class="task__time">${range(min, max)}</span></button>`;
}

/** The "your list" panel. `id` makes it the target of the header's Job list link. */
export function listPanel(ctx, { id = '', tag = 'h3' } = {}) {
  const c = ctx.site.config;
  return `<div class="jl"${id ? ` id="${id}"` : ''} data-list>
  <${tag} class="jl__title">Your job list <span class="jl__n" data-list-count hidden>0</span></${tag}>
  <p class="jl__empty" data-empty>Nothing on it yet. Tick the jobs you need and they collect here.</p>
  <ol class="jl__items" data-items></ol>
  <div class="jl__total" data-total-wrap hidden>
    <p class="jl__total-label">Typical time on site</p>
    <p class="jl__total-value" data-total></p>
    <div class="jl__meter" aria-hidden="true"><span data-meter></span><i></i><i></i></div>
    <p class="jl__total-note" data-total-note></p>
  </div>
  <div class="jl__fields" data-needs-js>
    <label class="field"><span>Neighborhood or ZIP code</span><input type="text" data-where autocomplete="postal-code" placeholder="e.g. Five Points, 35801"></label>
    <label class="field"><span>Anything we should know?</span><textarea data-notes rows="2" placeholder="Two-story house, gate code, dog in the yard…"></textarea></label>
  </div>
  <div class="jl__send">
    ${c.textable ? `<a class="btn btn--primary" href="${sms(ctx.site)}" data-sms>${textIcon}<span>Text this list</span></a>` : ''}
    <button class="btn" type="button" data-copy data-needs-js>${listIcon}<span>Copy the list</span></button>
    <a class="btn btn--line" href="${tel(ctx.site)}">${phoneIcon}<span>Call ${esc(c.phone.display)}</span></a>
  </div>
  <p class="jl__status" role="status" data-status></p>
  <p class="jl__fine">Times are typical ranges for planning, not a quote. Photos get you a firm number. Your list stays in this browser until you send it.</p>
</div>`;
}

/** Every service's tasks, one collapsible group per service, beside the list panel. */
export function planner(ctx, { id = 'list', open = 2, tag = 'h3' } = {}) {
  const { services, groups } = ctx.site;
  let n = 0;
  const cols = groups.map((g) => {
    const items = services.filter((s) => s.group === g.id).map((s) => {
      const isOpen = n++ < open;
      return `<details class="pg"${isOpen ? ' open' : ''}>
      <summary><span class="pg__no" aria-hidden="true">${pad2(s.no)}</span><span class="pg__name">${esc(s.short)}</span><span class="pg__count" data-group-count="${s.key}" hidden></span><span class="pg__mark" aria-hidden="true"></span></summary>
      <ul class="tasks">${s.tasks.map((t, i) => `<li>${taskButton(s, i)}</li>`).join('')}</ul>
      <p class="pg__more"><a href="${ctx.to(serviceUrl(s))}">About ${esc(s.short.toLowerCase().replace(/\btv\b/, 'TV').replace(/\bco\b/, 'CO'))} ${arrow}</a></p>
    </details>`;
    }).join('\n');
    return `<div class="planner__group"><p class="planner__label">${esc(g.label)}</p>${items}</div>`;
  });
  // two columns, split between groups where the number of services comes out most even
  const sizes = groups.map((g) => services.filter((s) => s.group === g.id).length);
  const total = services.length;
  let half = 1, best = Infinity, sum = 0;
  sizes.forEach((size, i) => {
    sum += size;
    if (Math.abs(total - 2 * sum) < best) { best = Math.abs(total - 2 * sum); half = i + 1; }
  });
  const columns = [cols.slice(0, half), cols.slice(half)].map((c) => `<div class="planner__col">${c.join('\n')}</div>`).join('\n');
  return `<div class="planner" data-planner>
  <div class="planner__pick">${columns}</div>
  <div class="planner__side">${listPanel(ctx, { id, tag })}</div>
</div>`;
}

/* ── Service-area map ───────────────────────────────────────────────── */

const M = { W: -86.84, E: -86.38, N: 34.97, S: 34.53, w: 600, h: 700 };
const pt = ([lat, lng]) => [((lng - M.W) / (M.E - M.W)) * M.w, ((M.N - lat) / (M.N - M.S)) * M.h];
const f = (n) => n.toFixed(1);

/** A smooth path through points (Catmull-Rom → cubic Bézier). */
function curve(latlngs) {
  const p = latlngs.map(pt);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

const ROADS = {
  i565: [[34.655, -86.84], [34.672, -86.75], [34.700, -86.68], [34.722, -86.62], [34.732, -86.585], [34.752, -86.545]],
  us231: [[34.97, -86.573], [34.88, -86.572], [34.80, -86.578], [34.76, -86.585], [34.70, -86.588], [34.63, -86.575], [34.575, -86.565]],
  us72w: [[34.757, -86.84], [34.757, -86.75], [34.748, -86.66], [34.738, -86.60], [34.735, -86.587]],
  us72e: [[34.752, -86.545], [34.725, -86.46], [34.705, -86.38]],
  us431: [[34.722, -86.585], [34.716, -86.53], [34.692, -86.49], [34.655, -86.468], [34.60, -86.44], [34.555, -86.42]],
};
const RIVER = [[34.607, -86.84], [34.58, -86.74], [34.566, -86.65], [34.573, -86.565], [34.555, -86.50], [34.53, -86.452]];
const ARSENAL = [[34.675, -86.705], [34.700, -86.66], [34.705, -86.615], [34.68, -86.598], [34.62, -86.60], [34.585, -86.615], [34.585, -86.70], [34.62, -86.715]];

// [short label, dx, dy, anchor] for each marker
const LABELS = {
  'downtown-twickenham-old-town': ['Downtown', -15, -10, 'end'],
  'five-points': ['Five Points', 13, -12, 'start'],
  'blossomwood-monte-sano': ['Blossomwood', 16, 13, 'start'],
  'jones-valley': ['Jones Valley', 16, 5, 'start'],
  'south-huntsville': ['South Huntsville', 16, 5, 'start'],
  'hampton-cove-owens-cross-roads': ['Hampton Cove', 16, 5, 'start'],
  'west-huntsville': ['West Huntsville', -16, 16, 'end'],
  'research-park-providence': ['Research Park · Providence', -16, 6, 'end'],
  'madison-al': ['Madison', -16, 5, 'end'],
  'harvest-monrovia': ['Harvest · Monrovia', 16, 5, 'start'],
  'meridianville-hazel-green': ['Meridianville · Hazel Green', 16, 5, 'start'],
};

export function areaMap(ctx, { highlight = null, no = 3 } = {}) {
  const { areas } = ctx.site;
  const shield = (label, latlng, wide) => {
    const [x, y] = pt(latlng);
    const w = wide ? 30 : 24;
    return `<g class="map__shield"><rect x="${f(x - w / 2)}" y="${f(y - 8)}" width="${w}" height="16" rx="2"/><text x="${f(x)}" y="${f(y + 3.6)}" text-anchor="middle">${label}</text></g>`;
  };
  const ticks = [];
  for (let lat = 34.6; lat < M.N; lat += 0.1) {
    const y = pt([lat, 0])[1];
    ticks.push(`<path d="M0 ${f(y)}h8M${M.w} ${f(y)}h-8"/><text x="12" y="${f(y + 3)}">${lat.toFixed(1)}°N</text>`);
  }
  for (let lng = -86.8; lng < M.E; lng += 0.1) {
    const x = pt([0, lng])[0];
    ticks.push(`<path d="M${f(x)} 0v8M${f(x)} ${M.h}v-8"/><text x="${f(x)}" y="${M.h - 12}" text-anchor="middle">${Math.abs(lng).toFixed(1)}°W</text>`);
  }
  const grid = [];
  for (let lat = 34.6; lat < M.N; lat += 0.1) grid.push(`M0 ${f(pt([lat, 0])[1])}H${M.w}`);
  for (let lng = -86.8; lng < M.E; lng += 0.1) grid.push(`M${f(pt([0, lng])[0])} 0V${M.h}`);

  const arsenal = ARSENAL.map(pt).map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
  const [ax, ay] = pt([34.64, -86.657]);
  const [mx, my] = pt([34.752, -86.512]);
  const [rx, ry] = pt([34.586, -86.775]);

  const markers = areas.map((a, i) => {
    const [x, y] = pt(a.geo);
    const [label, dx, dy, anchor] = LABELS[a.slug] || [a.name, 16, 5, 'start'];
    const on = a.slug === highlight;
    return `<a class="${cx('mk', on && 'is-on')}" href="${ctx.to(areaUrl(a))}" aria-label="${esc(a.name)}"${on ? ' aria-current="true"' : ''} data-area="${a.slug}">
      <circle class="mk__halo" cx="${f(x)}" cy="${f(y)}" r="19"/>
      <circle class="mk__dot" cx="${f(x)}" cy="${f(y)}" r="11.5"/>
      <text class="mk__no" x="${f(x)}" y="${f(y + 4.6)}" text-anchor="middle">${i + 1}</text>
      <text class="mk__label" x="${f(x + dx)}" y="${f(y + dy)}" text-anchor="${anchor}">${esc(label)}</text>
    </a>`;
  }).join('\n');

  // 5 miles of latitude, in map units
  const fiveMi = (5 / 69) / (M.N - M.S) * M.h;

  return `<figure class="map">
  <svg viewBox="0 0 ${M.w} ${M.h}" role="group" aria-label="Schematic map of the service area in Madison County, Alabama. Each numbered marker links to a neighborhood page.">
    <defs>
      <pattern id="map-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" class="map__hatchline"/></pattern>
      <clipPath id="map-clip"><rect width="${M.w}" height="${M.h}"/></clipPath>
    </defs>
    <rect class="map__bg" width="${M.w}" height="${M.h}"/>
    <g clip-path="url(#map-clip)">
      <path class="map__grid" d="${grid.join('')}"/>
      <path class="map__river" d="${curve(RIVER)}"/>
      <path class="map__riverline" d="${curve(RIVER)}"/>
      <polygon class="map__arsenal" points="${arsenal}"/>
      <ellipse class="map__ridge" cx="${f(mx)}" cy="${f(my)}" rx="17" ry="52" transform="rotate(-14 ${f(mx)} ${f(my)})"/>
      <ellipse class="map__ridge map__ridge--in" cx="${f(mx)}" cy="${f(my)}" rx="8" ry="36" transform="rotate(-14 ${f(mx)} ${f(my)})"/>
      <g class="map__roads">
        ${['us72w', 'us72e', 'us431', 'us231'].map((k) => `<path class="map__road-case" d="${curve(ROADS[k])}"/><path class="map__road" d="${curve(ROADS[k])}"/>`).join('')}
        <path class="map__hwy-case" d="${curve(ROADS.i565)}"/><path class="map__hwy" d="${curve(ROADS.i565)}"/><path class="map__hwy-mid" d="${curve(ROADS.i565)}"/>
      </g>
      ${shield('565', [34.684, -86.715], true)}${shield('231', [34.815, -86.577])}${shield('72', [34.757, -86.79])}${shield('431', [34.632, -86.455], true)}
      <text class="map__terrain" x="${f(ax)}" y="${f(ay)}" text-anchor="middle">Redstone<tspan x="${f(ax)}" dy="13">Arsenal</tspan></text>
      <text class="map__terrain" x="${f(mx + 26)}" y="${f(my - 34)}">Monte Sano</text>
      <text class="map__terrain map__terrain--water" x="${f(rx)}" y="${f(ry + 24)}">Tennessee River</text>
      <text class="map__edge" x="${M.w / 2}" y="20" text-anchor="middle">↑ Tennessee state line</text>
    </g>
    <g class="map__ticks">${ticks.join('')}</g>
    <rect class="map__frame" x="1" y="1" width="${M.w - 2}" height="${M.h - 2}"/>
    <g class="map__scale" transform="translate(28 ${M.h - 36})">
      <path d="M0 0v7h${f(fiveMi)}v-7M${f(fiveMi / 2)} 3v4"/>
      <text x="0" y="-5">0</text><text x="${f(fiveMi)}" y="-5" text-anchor="end">5 mi</text>
    </g>
    <g class="map__north" transform="translate(${M.w - 46} 52)"><path d="M0 16V-16M-6 -7 0 -17 6 -7"/><text y="31" text-anchor="middle">N</text></g>
    ${markers}
  </svg>
  <figcaption class="map__cap"><span class="fig__no">Fig. ${no}</span><span>Service area, Madison County, Ala. Schematic: not for navigation.</span></figcaption>
</figure>`;
}

/** The numbered list that goes with the map. */
export function areaList(ctx, { highlight = null } = {}) {
  return `<ol class="alist">${ctx.site.areas.map((a) => `
  <li><a href="${ctx.to(areaUrl(a))}" data-area-link="${a.slug}"${a.slug === highlight ? ' aria-current="page"' : ''}><span class="alist__name">${esc(a.name)}</span><span class="alist__zip">${a.zips.join(' · ')}</span></a></li>`).join('')}
</ol>`;
}

/* ── Calendar months ────────────────────────────────────────────────── */

export function monthTasks(ctx, m) {
  const { byKey } = ctx.site;
  return `<ul class="mtasks">${m.tasks.map(([text, key]) => {
    const s = key && byKey[key];
    return s
      ? `<li class="mtasks__us"><span>${inline(text, ctx)}</span> <a href="${ctx.to(serviceUrl(s))}">${esc(s.short)} ${arrow}</a></li>`
      : `<li><span>${inline(text, ctx)}</span></li>`;
  }).join('')}</ul>`;
}
