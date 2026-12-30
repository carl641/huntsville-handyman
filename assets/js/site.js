/*
 * site.js — the menu, the job list, the month tabs, and loading the 3D house.
 * Plain JavaScript, no dependencies. Everything on the site still reads
 * without it; this only adds the interactive parts.
 */
(() => {
  'use strict';

  const doc = document.documentElement;
  const body = document.body;
  const me = document.currentScript;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Menu (small screens) ─────────────────────────────────────────── */

  const menuBtn = $('.menubtn');
  const nav = $('#nav');
  if (menuBtn && nav) {
    const label = $('.menubtn__label', menuBtn);
    const head = $('.head');
    const setMenu = (open) => {
      // the panel hangs from wherever the header currently sits
      if (open) doc.style.setProperty('--nav-top', `${Math.round(head.getBoundingClientRect().bottom)}px`);
      doc.classList.toggle('nav-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Close' : 'Menu';
    };
    menuBtn.addEventListener('click', () => setMenu(!doc.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && doc.classList.contains('nav-open')) { setMenu(false); menuBtn.focus(); }
    });
    matchMedia('(min-width: 980px)').addEventListener('change', () => setMenu(false));
  }

  /* ── The 3D house ─────────────────────────────────────────────────── */

  const figures = $$('.fig[data-house]');
  if (figures.length) {
    const fallback = () => figures.forEach((f) => f.classList.add('is-static'));
    const start = () => {
      const url = new URL('house/figure.js', me.src);
      url.search = new URL(me.src).search;            // same cache-busting version as this file
      import(url.href).then((m) => m.mountAll(), fallback);
    };
    if (!window.WebGL2RenderingContext) fallback();
    else if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 900 });
    else setTimeout(start, 120);
  }

  /* ── Job list ─────────────────────────────────────────────────────── */

  const KEY = 'hh-job-list-v1';
  const blank = () => ({ items: [], where: '', notes: '' });
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      return s && Array.isArray(s.items) ? s : blank();
    } catch (e) { return blank(); }
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } };
  let state = load();

  const phone = body.dataset.phone;
  const phoneDisplay = body.dataset.phoneDisplay;
  const brand = body.dataset.brand;

  // "45–90 min", "1–1½ hrs", "45 min–2 hrs" (same rules as the build)
  const FRACTION = { 0: '', 15: '¼', 30: '½', 45: '¾' };
  const hours = (min) => {
    const q = Math.round(min / 15) * 15;
    const whole = Math.floor(q / 60);
    const frac = FRACTION[q % 60];
    return `${whole || (frac ? '' : '0')}${frac}`;
  };
  const range = (min, max) => {
    if (max <= 90 && min < 60) return `${min}–${max} min`;
    if (min < 60) return `${min} min–${hours(max)} hrs`;
    if (min === max) return `${hours(min)} ${min === 60 ? 'hr' : 'hrs'}`;
    return `${hours(min)}–${hours(max)} hrs`;
  };
  const totals = () => state.items.reduce((t, i) => [t[0] + i.min, t[1] + i.max], [0, 0]);

  const message = () => {
    const lines = [`Job list for ${brand}:`];
    state.items.forEach((i) => lines.push(`- ${i.label}`));
    if (state.items.length) { const [a, b] = totals(); lines.push(`(Typical time on site: ${range(a, b)})`); }
    if (state.where) lines.push(`Where: ${state.where}`);
    if (state.notes) lines.push(`Notes: ${state.notes}`);
    lines.push('Photos to follow.');
    return lines.join('\n');
  };

  const smsHref = () => (state.items.length || state.where || state.notes
    ? `sms:${phone}?&body=${encodeURIComponent(message())}`
    : `sms:${phone}`);

  function toggle(item) {
    const at = state.items.findIndex((i) => i.id === item.id);
    if (at >= 0) state.items.splice(at, 1); else state.items.push(item);
    save();
    render();
  }

  function renderPanel(panel) {
    const list = $('[data-items]', panel);
    list.textContent = '';
    for (const it of state.items) {
      const li = document.createElement('li');
      const label = document.createElement('span');
      const time = document.createElement('span');
      const x = document.createElement('button');
      label.textContent = it.label;
      time.textContent = range(it.min, it.max);
      x.type = 'button';
      x.className = 'jl__x';
      x.textContent = '×';
      x.setAttribute('aria-label', `Remove: ${it.label}`);
      x.addEventListener('click', () => toggle(it));
      li.append(label, time, x);
      list.append(li);
    }
    const has = state.items.length > 0;
    $('[data-empty]', panel).hidden = has;
    $('[data-total-wrap]', panel).hidden = !has;
    if (has) {
      const [a, b] = totals();
      $('[data-total]', panel).textContent = range(a, b);
      $('[data-meter]', panel).style.width = `${Math.min(100, (b / 480) * 100)}%`;
      $('[data-total-note]', panel).textContent = b <= 240 ? 'Fits in a half-day visit'
        : b <= 480 ? 'About a full day'
        : 'More than a day: likely two visits';
    }
    const sms = $('[data-sms]', panel);
    if (sms) sms.href = smsHref();
  }

  function render() {
    const picked = new Set(state.items.map((i) => i.id));
    $$('[data-task]').forEach((b) => b.setAttribute('aria-pressed', String(picked.has(b.dataset.task))));
    $$('[data-list-count]').forEach((el) => { el.textContent = state.items.length; el.hidden = !state.items.length; });
    $$('[data-group-count]').forEach((el) => {
      const n = state.items.filter((i) => i.id.split(':')[0] === el.dataset.groupCount).length;
      el.textContent = n;
      el.hidden = !n;
    });
    $$('[data-list]').forEach(renderPanel);
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-task]');
    if (!b) return;
    toggle({ id: b.dataset.task, label: b.dataset.label, min: Number(b.dataset.min), max: Number(b.dataset.max) });
  });

  $$('[data-list]').forEach((panel) => {
    const where = $('[data-where]', panel);
    const notes = $('[data-notes]', panel);
    const status = $('[data-status]', panel);
    const sms = $('[data-sms]', panel);
    const say = (text) => { status.textContent = text; clearTimeout(say.t); say.t = setTimeout(() => { status.textContent = ''; }, 6000); };
    const bind = (field, key) => {
      if (!field) return;
      field.value = state[key] || '';
      field.addEventListener('input', () => {
        state[key] = field.value.trim();
        save();
        if (sms) sms.href = smsHref();
      });
    };
    bind(where, 'where');
    bind(notes, 'notes');

    const copy = $('[data-copy]', panel);
    if (copy) {
      copy.addEventListener('click', async () => {
        const text = message();
        try {
          await navigator.clipboard.writeText(text);
          say(`Copied. Paste it into a text to ${phoneDisplay}.`);
        } catch (err) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;left:-999px;top:0';
          body.append(ta);
          ta.select();
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (e2) { /* nothing more to try */ }
          ta.remove();
          say(ok ? `Copied. Paste it into a text to ${phoneDisplay}.` : `Could not copy. Call or text ${phoneDisplay}.`);
        }
      });
    }
  });

  addEventListener('storage', (e) => { if (e.key === KEY) { state = load(); render(); } });
  render();

  /* ── Month tabs ───────────────────────────────────────────────────── */

  $$('[data-months]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const panels = $$('[role="tabpanel"]', root);
    const select = (i, focus) => {
      tabs.forEach((t, j) => {
        t.setAttribute('aria-selected', String(i === j));
        t.tabIndex = i === j ? 0 : -1;
        panels[j].hidden = i !== j;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const n = tabs.length;
        const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        select(to, true);
      });
    });
    select(new Date().getMonth());
  });

  /* ── Map and area list light each other up ────────────────────────── */

  $$('[data-area-link]').forEach((link) => {
    const mk = $(`.mk[data-area="${link.dataset.areaLink}"]`);
    if (!mk) return;
    const pair = (a, b) => {
      const on = () => b.classList.add('is-hot');
      const off = () => b.classList.remove('is-hot');
      a.addEventListener('pointerenter', on);
      a.addEventListener('pointerleave', off);
      a.addEventListener('focus', on);
      a.addEventListener('blur', off);
    };
    pair(link, mk);
    pair(mk, link);
  });

  /* ── Reveal on scroll ─────────────────────────────────────────────── */

  if ('IntersectionObserver' in window && !calm) {
    const targets = $$('.sh, .tminus__step, .cond, .gcard, .scard, .acard, .std__list li, .refer, .months, .map, .know__item, .steps li, .jobs__item, .planner, .faq')
      .filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92);
    if (targets.length) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }, { rootMargin: '0px 0px -8% 0px' });
      targets.forEach((el) => {
        const i = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.setProperty('--d', `${Math.min(i, 5) * 70}ms`);
        el.classList.add('reveal');
        io.observe(el);
      });
      doc.classList.add('rv');
    }
  }
})();
