/*
 * figure.js — puts the model on the page.
 *
 *   <figure class="fig" data-house="tour">     turntable; follows the service list as you scroll
 *   <figure class="fig" data-house="focus" data-focus="tv">   parked on one job
 *
 * Anything on the page carrying data-house-key="…" (inside the same
 * [data-house-scope]) becomes a control: hover, focus or scroll it into the
 * reading line and the house turns to show where that job happens.
 */
import { Renderer, clamp, lerp } from './engine.js';
import { buildScene, ANCHORS } from './scene.js';

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountFigure(fig) {
  if (fig.__house) return fig.__house;
  const stage = fig.querySelector('.fig__stage');
  const canvas = fig.querySelector('canvas');
  const pinLayer = fig.querySelector('.fig__pins');
  const toggle = fig.querySelector('.fig__toggle');
  const mode = fig.dataset.house === 'focus' ? 'focus' : 'tour';
  const fixedKey = mode === 'focus' ? fig.dataset.focus : null;

  let scene, renderer;
  try {
    scene = buildScene();
    renderer = new Renderer(canvas, scene);
  } catch (err) {
    fig.classList.add('is-static');
    return null;
  }

  const scope = fig.closest('[data-house-scope]') || document;
  const rows = mode === 'tour' ? [...scope.querySelectorAll('[data-house-key]')] : [];
  const keys = mode === 'tour'
    ? rows.map((r) => r.dataset.houseKey).filter((k) => ANCHORS[k])
    : (ANCHORS[fixedKey] ? [fixedKey] : []);

  /* ------------------------------------------------------------- state */
  const home = { az: 35 * RAD, el: 31 * RAD, zoom: 1, t: [0, 1.1, 0], open: 0 };
  const view = { az: home.az - 0.7, el: home.el, zoom: 1, t: home.t.slice(), open: 0 };
  let focusKey = fixedKey;       // what the model is showing
  let scrollKey = null, hoverKey = null;
  let userOpen = null;           // null = let the focused job decide
  let dragging = false, dragAz = 0, lastTouch = -1e9;
  let started = null, running = false, visible = false, raf = 0, last = 0, time = 0;
  let w = 1, h = 1;

  /* -------------------------------------------------------------- pins */
  const pins = keys.map((key, i) => {
    const el = document.createElement(mode === 'tour' ? 'button' : 'span');
    el.className = 'pin';
    if (mode === 'tour') {
      el.type = 'button';
      el.tabIndex = -1;
      const row = rows.find((r) => r.dataset.houseKey === key);
      const label = (row && row.dataset.houseLabel) || key;
      el.innerHTML = `<span class="pin__no">${String(rows.indexOf(row) + 1).padStart(2, '0')}</span><span class="pin__label">${label}</span>`;
      el.addEventListener('click', () => {
        if (row) row.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
        hoverKey = key; lastTouch = performance.now();
        setTimeout(() => { if (hoverKey === key) hoverKey = null; }, 1600);
      });
    }
    pinLayer.appendChild(el);
    return { key, el, label: el.querySelector('.pin__label'), lw: 0, x: -1, y: -1, state: '' };
  });

  /* ---------------------------------------------------------- controls */
  const current = () => hoverKey || scrollKey || fixedKey;
  const wantOpen = () => {
    if (userOpen !== null) return userOpen ? 1 : 0;
    const a = ANCHORS[current()];
    return a ? a.open : 0;
  };
  const syncToggle = () => {
    if (!toggle) return;
    const on = wantOpen() > 0.5;
    toggle.setAttribute('aria-pressed', String(on));
    toggle.querySelector('span').textContent = on ? 'Put the roof back' : 'Lift the roof';
  };
  if (toggle) {
    toggle.addEventListener('click', () => {
      userOpen = !(wantOpen() > 0.5);
      syncToggle();
      kick();
    });
  }

  const setFocus = (key) => {
    if (key === focusKey) return;
    focusKey = key;
    fig.classList.toggle('has-focus', !!ANCHORS[key]);
    userOpen = null;
    dragAz = 0;
    for (const r of rows) r.classList.toggle('is-active', !!key && r.dataset.houseKey === key);
    syncToggle();
    kick();
  };

  for (const row of rows) {
    const key = row.dataset.houseKey;
    const on = () => { if (matchMedia('(hover: hover)').matches) { hoverKey = key; setFocus(current()); } };
    const off = () => { if (hoverKey === key) { hoverKey = null; setFocus(current()); } };
    row.addEventListener('pointerenter', on);
    row.addEventListener('pointerleave', off);
    row.addEventListener('focusin', () => { hoverKey = key; setFocus(current()); });
    row.addEventListener('focusout', off);
  }

  // Which row sits on the reading line? (Just under a stacked figure, mid-screen beside one.)
  let ticking = false;
  const pickRow = () => {
    ticking = false;
    if (!rows.length) return;
    const vh = innerHeight;
    const sr = stage.getBoundingClientRect();
    const stacked = rows[0].getBoundingClientRect().left < sr.right - 40 && sr.width > innerWidth * 0.7;
    const top = stacked ? clamp(sr.bottom, 0, vh) : 0;
    const line = stacked ? top + (vh - top) * 0.36 : vh * 0.46;
    let best = null, bestD = 1e9;
    for (const row of rows) {
      const r = row.getBoundingClientRect();
      if (r.bottom < top || r.top > vh) continue;
      const d = Math.abs((r.top + r.bottom) / 2 - line);
      if (d < bestD) { bestD = d; best = row; }
    }
    const first = rows[0].getBoundingClientRect(), end = rows[rows.length - 1].getBoundingClientRect();
    if (first.top > line + 30 || end.bottom < line - 30) best = null;
    scrollKey = best ? best.dataset.houseKey : null;
    for (const r of rows) r.classList.toggle('is-current', r === best);
    setFocus(current());
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(pickRow); } };
  if (mode === 'tour') {
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
  }

  /* -------------------------------------------------------------- drag */
  let px = 0, py = 0, pid = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.pin') || e.target.closest('button')) return;
    pid = e.pointerId; px = e.clientX; py = e.clientY; dragging = true;
    fig.classList.add('is-dragging', 'was-touched');
    stage.setPointerCapture(pid);
    kick();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pid) return;
    const dx = e.clientX - px, dy = e.clientY - py;
    px = e.clientX; py = e.clientY;
    view.az -= dx * 0.0075;
    if (focusKey) dragAz -= dx * 0.0075;
    if (e.pointerType === 'mouse') view.el = clamp(view.el + dy * 0.005, 14 * RAD, 62 * RAD);
    lastTouch = performance.now();
  });
  const drop = (e) => {
    if (e.pointerId !== pid) return;
    dragging = false; pid = null;
    fig.classList.remove('is-dragging');
    lastTouch = performance.now();
  };
  stage.addEventListener('pointerup', drop);
  stage.addEventListener('pointercancel', drop);

  /* -------------------------------------------------------------- loop */
  const hits = (o, d, b) => {            // ray vs box, from the anchor toward the eye
    let t0 = 0.05, t1 = 1e9;
    for (let i = 0; i < 3; i++) {
      if (Math.abs(d[i]) < 1e-6) { if (o[i] < b[i] || o[i] > b[i + 3]) return false; continue; }
      let a = (b[i] - o[i]) / d[i], c = (b[i + 3] - o[i]) / d[i];
      if (a > c) [a, c] = [c, a];
      t0 = Math.max(t0, a); t1 = Math.min(t1, c);
      if (t0 > t1) return false;
    }
    return true;
  };

  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    time += dt;
    if (started === null) started = now;
    const intro = calm ? 99 : (now - started) / 1000;
    const a = ANCHORS[focusKey];
    const idle = now - lastTouch > 2600;
    const k = calm ? 1 : 1 - Math.exp(-dt * 3.6);

    // where the camera wants to be
    const open = wantOpen();
    if (a) {
      const sway = calm ? 0 : Math.sin(time * 0.45) * 0.1;
      const goalAz = a.az * RAD + dragAz + (dragging ? 0 : sway);
      if (!dragging) view.az += (((goalAz - view.az) % TAU + TAU * 1.5) % TAU - Math.PI) * k;
      if (!dragging) view.el = lerp(view.el, a.el * RAD, k);
      const small = Math.min(w, h) < 420 ? 0.86 : 1;
      view.zoom = lerp(view.zoom, a.zoom * small, k);
      const p = scene.anchorPos(focusKey);
      for (let i = 0; i < 3; i++) view.t[i] = lerp(view.t[i], p[i], k);
    } else {
      if (!dragging && idle && !calm) view.az += dt * 0.11;
      if (!dragging) view.el = lerp(view.el, (open > 0.5 ? 39 : 31) * RAD, k * 0.6);
      view.zoom = lerp(view.zoom, 1, k);
      for (let i = 0; i < 3; i++) view.t[i] = lerp(view.t[i], home.t[i], k);
    }
    view.open = lerp(view.open, open, calm ? 1 : 1 - Math.exp(-dt * 3));

    const ce = Math.cos(view.el), camDir = [Math.sin(view.az) * ce, Math.sin(view.el), Math.cos(view.az) * ce];
    scene.update({ time, intro, open: view.open, camDir, focus: focusKey, glow: mode === 'tour' ? 1 : 0.55 });
    const ppu = Math.min(w / 22.5, h / 16.5) * view.zoom;
    renderer.render({ az: view.az, el: view.el, target: view.t, ppu });

    // callouts
    const showPins = intro > scene.introEnd - 0.5;
    const boxes = scene.occluders(view.open);
    for (const pin of pins) {
      const an = ANCHORS[pin.key];
      const pos = scene.anchorPos(pin.key);
      const [x, y] = renderer.project(pos);
      let state = '';
      if (!showPins || x < 8 || y < 8 || x > w - 8 || y > h - 8) state = 'is-off';
      else if (an.open && view.open < 0.6) state = 'is-off';
      else if (boxes.some((b) => hits(pos, camDir, b))) state = 'is-dim';
      if (pin.key === focusKey && state !== 'is-off') state = 'is-active';
      if (pin.label) {                                   // keep the label inside the frame
        const lw = pin.lw || (pin.lw = pin.label.offsetWidth);
        if (x + 26 + lw > w - 6 && x - 26 - lw > 6) state += ' is-flip';
      }
      if (state !== pin.state) { pin.el.className = 'pin ' + state; pin.state = state; }
      if (Math.abs(x - pin.x) > 0.2 || Math.abs(y - pin.y) > 0.2) {
        pin.x = x; pin.y = y;
        pin.el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;   // `translate`, not `transform`, so the CSS `scale` states don't move it
      }
    }
    if (!fig.classList.contains('is-live')) fig.classList.add('is-live');

    const settled = calm && !dragging && Math.abs(view.open - open) < 0.002 && now - lastTouch > 600;
    if (running && !settled) raf = requestAnimationFrame(frame);
  }

  function kick() {
    if (running && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function setRunning(on) {
    on = on && visible && !document.hidden;
    if (on === running) return;
    running = on;
    if (on) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  const resize = () => {
    const r = stage.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.resize(w, h, Math.min(devicePixelRatio || 1, 2));
    kick();
  };
  new ResizeObserver(resize).observe(stage);
  resize();
  if (document.fonts) document.fonts.ready.then(() => { for (const pin of pins) pin.lw = 0; kick(); });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; setRunning(true); }, { rootMargin: '80px' }).observe(stage);
  document.addEventListener('visibilitychange', () => setRunning(true));
  renderer.onRestore = kick;

  if (mode === 'tour') pickRow();
  fig.classList.toggle('has-focus', !!ANCHORS[focusKey]);
  syncToggle();

  fig.__house = { focus: setFocus, kick };
  return fig.__house;
}

/** Mount every figure on the page; each waits until it is nearly on screen. */
export function mountAll(root = document) {
  for (const fig of root.querySelectorAll('.fig[data-house]')) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); mountFigure(fig); }
    }, { rootMargin: '300px' });
    io.observe(fig);
  }
}
