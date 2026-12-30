/*
 * scene.js — the model: a typical Huntsville house on a slice of red clay.
 *
 * Everything is built from a handful of primitives (see Part in engine.js).
 * Units are roughly metres. +x is east, +y is up, +z is the street side.
 * Each ANCHOR marks where one kind of job happens; pages point at them by key.
 */
import { Part, m4, lerp, clamp, smoothstep } from './engine.js';

const C = {
  wall: 0xf6f1e7, trim: 0xfffdf8, roof: 0x30353d, door: 0xf2561d, glass: 0x33404d,
  lawn: 0xbfc7a3, shrub: 0x86a077, leaf: 0x6f9068, pine: 0x5c7f63, trunk: 0x8c6b50,
  concrete: 0xddd7cb, dirty: 0xb9b1a3, clean: 0xf3efe6,
  wood: 0xcfae84, woodNew: 0xf0d9af, woodDark: 0xa9855e, fence: 0xcdb592,
  soil: 0x4b3a2f, clay: 0xb9542e, mulch: 0x6b4a36, kraft: 0xc9a27a, tape: 0xead9b9,
  metal: 0x9aa0a6, steel: 0xc9ced2, ink: 0x1b2026, orange: 0xff5b14, red: 0xe2431b, white: 0xffffff,
  floor: 0xe4d8c0, sofa: 0x5a6b7b, rug: 0xd9603a, counter: 0x3b424b, cabinet: 0xfbf8f1,
  paint: 0xc3d0ae, autumn: 0xd98a3d, brick: 0xb9542e, lamp: 0xffd27a,
};

const T = 0.2;                 // wall thickness
const X0 = -5.2, X1 = 1.8;     // house, outside faces
const Z0 = -3.4, Z1 = 1.6;
const FL = 0.3;                // finished floor
const WH = 2.6;                // wall height
const EAVE = FL + WH;
const CX = (X0 + X1) / 2, CZ = (Z0 + Z1) / 2;
const rad = (d) => (d * Math.PI) / 180;

export const ANCHORS = {
  gutters:  { pos: [-2.1, 3.2, 2.2],   az: 26,  el: 27, zoom: 1.9, open: 0, follow: 'roof' },
  door:     { pos: [-1.0, 1.75, 1.8],  az: 14,  el: 22, zoom: 2.2, open: 0 },
  moving:   { pos: [0.25, 1.35, 2.2],  az: 30,  el: 26, zoom: 2.2, open: 0 },
  wash:     { pos: [5.0, 0.75, 4.6],   az: 50,  el: 36, zoom: 1.9, open: 0 },
  junk:     { pos: [5.2, 1.45, 0.9],   az: 66,  el: 30, zoom: 2.0, open: 0 },
  yard:     { pos: [-4.9, 0.95, 4.7],  az: -34, el: 30, zoom: 1.9, open: 0 },
  fence:    { pos: [-6.7, 1.6, 0.6],   az: -31, el: 27, zoom: 2.1, open: 0 },
  deck:     { pos: [0.5, 0.95, -4.7],  az: 152, el: 30, zoom: 1.9, open: 0 },
  tv:       { pos: [-0.65, 2.35, -3.1], az: 20, el: 36, zoom: 2.1, open: 1 },
  hang:     { pos: [-1.8, 2.3, -1.9],  az: 58,  el: 34, zoom: 2.2, open: 1 },
  fixtures: { pos: [-0.4, 2.7, -1.1],  az: 38,  el: 40, zoom: 2.1, open: 1 },
  plumbing: { pos: [-3.6, 1.6, -2.95], az: -24, el: 38, zoom: 2.3, open: 1 },
  drywall:  { pos: [-2.0, 1.9, -2.22], az: -62, el: 34, zoom: 2.3, open: 1 },
  paint:    { pos: [-2.0, 2.45, -1.2], az: -52, el: 33, zoom: 2.2, open: 1 },
  assembly: { pos: [-2.1, 2.35, -0.1], az: -44, el: 34, zoom: 2.2, open: 1 },
};

export function buildScene() {
  const parts = [];
  const P = (name, o = {}) => {
    const p = new Part(name, o);
    Object.assign(p, { intro: o.intro || ['fade', 0], role: o.role || 'static', normal: o.normal || null, keys: o.keys || [] });
    parts.push(p);
    return p;
  };

  /* ---- the page shadow and the slice of ground -------------------------- */
  const page = P('page', { catcher: true, shadow: false });
  page.poly([[-34, -0.86, 34], [34, -0.86, 34], [34, -0.86, -34], [-34, -0.86, -34]], 0);

  const base = P('base', { pivot: [0, -0.85, 0], intro: ['rise', 0] });
  base.box(0, -0.85, 0, 16, 0.55, 13, C.clay);
  base.box(0, -0.3, 0, 16, 0.16, 13, C.soil);
  base.box(0, -0.14, 0, 16, 0.14, 13, C.lawn);

  /* ---- hardscape -------------------------------------------------------- */
  const hard = P('hardscape', { intro: ['fade', 0.35] });
  hard.box(5.2, 0, 3.0, 3.2, 0.05, 7.0, C.dirty);                      // driveway
  for (const z of [1.25, 3.0, 4.75]) hard.line([3.6, 0.052, z], [6.8, 0.052, z], 0);
  hard.box(-1.0, 0, 4.6, 1.1, 0.05, 3.8, C.concrete);                  // front walk
  for (const z of [3.7, 4.65, 5.6]) hard.line([-1.55, 0.052, z], [-0.45, 0.052, z], 0);
  hard.box(-0.7, 0, 2.15, 2.6, 0.26, 1.1, C.concrete);                 // porch slab
  hard.box(-1.0, 0, 2.86, 1.5, 0.13, 0.32, C.concrete);                // step
  hard.box(-3.65, 0, 2.05, 2.9, 0.05, 0.7, C.mulch, 0);                // planting beds
  hard.box(1.25, 0, 2.05, 1.1, 0.05, 0.7, C.mulch, 0);
  hard.box(-5.75, 0, -2.2, 0.9, 0.06, 0.9, C.concrete, 0);             // a/c pad + unit
  hard.box(-5.75, 0.06, -2.2, 0.72, 0.7, 0.72, C.steel);
  for (const y of [0.25, 0.42, 0.59]) {
    hard.line([-6.11, y, -1.84], [-5.39, y, -1.84], 0);
    hard.line([-6.11, y, -2.56], [-6.11, y, -1.84], 0);
  }

  /* ---- slab and floor --------------------------------------------------- */
  const slab = P('slab', { intro: ['drop', 0.45] });
  slab.box(CX, 0, CZ, X1 - X0 + 0.2, FL - 0.02, Z1 - Z0 + 0.2, C.concrete);
  slab.box(CX, FL - 0.02, CZ, X1 - X0 - 2 * T, 0.02, Z1 - Z0 - 2 * T, C.floor, -1);
  for (let z = Z0 + T + 0.46; z < Z1 - T; z += 0.46) slab.line([X0 + T, FL + 0.002, z], [X1 - T, FL + 0.002, z], 0);

  /* ---- window + door helpers ------------------------------------------- */
  // axis 'z': the wall runs along x at z = at. axis 'x': runs along z at x = at.
  const slabBox = (p, axis, c, y0, at, len, h, thick, color, w) =>
    (axis === 'z' ? p.box(c, y0, at, len, h, thick, color, w) : p.box(at, y0, c, thick, h, len, color, w));
  const windowAt = (p, axis, c, y0, w, h, at) => {
    slabBox(p, axis, c, y0, at, w, h, T + 0.04, C.glass, -1);
    slabBox(p, axis, c, y0 + h, at, w + 0.2, 0.09, T + 0.12, C.trim, 1);          // head
    slabBox(p, axis, c, y0 - 0.09, at, w + 0.28, 0.09, T + 0.2, C.trim, 1);       // sill
    slabBox(p, axis, c - w / 2 - 0.045, y0, at, 0.09, h, T + 0.12, C.trim, 1);
    slabBox(p, axis, c + w / 2 + 0.045, y0, at, 0.09, h, T + 0.12, C.trim, 1);
    slabBox(p, axis, c, y0, at, 0.05, h, T + 0.08, C.trim, 0);                    // muntins
    slabBox(p, axis, c, y0 + h / 2 - 0.025, at, w, 0.05, T + 0.08, C.trim, 0);
  };

  /* ---- walls (each can fade to a phantom outline) ----------------------- */
  const wallOpts = (normal, t) => ({ pivot: [0, FL, 0], intro: ['rise', t], role: 'wall', normal });

  const wallB = P('wallBack', wallOpts([0, 0, -1], 0.7));
  wallB.box(CX, FL, Z0 + T / 2, X1 - X0, WH, T, C.wall);
  windowAt(wallB, 'z', -3.6, FL + 1.3, 1.2, 0.95, Z0 + T / 2);
  wallB.box(0.9, FL, Z0 + T / 2, 0.95, 2.08, T + 0.04, C.glass, -1);            // patio door
  wallB.box(0.9, FL + 2.08, Z0 + T / 2, 1.15, 0.09, T + 0.12, C.trim);
  wallB.box(0.38, FL, Z0 + T / 2, 0.09, 2.08, T + 0.12, C.trim);
  wallB.box(1.42, FL, Z0 + T / 2, 0.09, 2.08, T + 0.12, C.trim);
  wallB.box(0.9, FL + 1.0, Z0 + T / 2, 0.95, 0.05, T + 0.08, C.trim, 0);

  const wallL = P('wallLeft', wallOpts([-1, 0, 0], 0.78));
  wallL.box(X0 + T / 2, FL, CZ, T, WH, Z1 - Z0 - 2 * T, C.wall);
  windowAt(wallL, 'x', 0.1, FL + 0.95, 1.4, 1.2, X0 + T / 2);

  const wallR = P('wallRight', wallOpts([1, 0, 0], 0.86));
  wallR.box(X1 - T / 2, FL, CZ, T, WH, Z1 - Z0 - 2 * T, C.wall);
  windowAt(wallR, 'x', -0.5, FL + 0.95, 1.7, 1.2, X1 - T / 2);

  const wallF = P('wallFront', wallOpts([0, 0, 1], 0.94));
  wallF.box(CX, FL, Z1 - T / 2, X1 - X0, WH, T, C.wall);
  windowAt(wallF, 'z', -3.4, FL + 0.95, 1.5, 1.2, Z1 - T / 2);
  windowAt(wallF, 'z', 0.55, FL + 0.95, 1.4, 1.2, Z1 - T / 2);
  wallF.box(-1.0, FL + 2.07, Z1 - T / 2, 1.19, 0.1, T + 0.12, C.trim);          // door casing
  wallF.box(-1.52, FL, Z1 - T / 2, 0.1, 2.07, T + 0.12, C.trim);
  wallF.box(-0.48, FL, Z1 - T / 2, 0.1, 2.07, T + 0.12, C.trim);
  wallF.box(-0.1, FL + 1.72, Z1 + 0.07, 0.13, 0.24, 0.13, C.lamp);              // porch light
  wallF.box(X1 - 0.16, 0.05, Z1 + 0.06, 0.1, EAVE - 0.03, 0.1, C.trim);         // downspout
  wallF.box(X1 - 0.16, 0.05, Z1 + 0.2, 0.1, 0.1, 0.24, C.trim, 0);

  const door = P('door', { pivot: [0, FL, 0], intro: ['rise', 0.94], role: 'wall', normal: [0, 0, 1], keys: ['door'] });
  door.box(-1.0, FL, Z1 - T / 2, 0.94, 2.07, T + 0.06, C.door);
  for (const [y, h] of [[0.2, 0.75], [1.1, 0.8]]) {
    const z = Z1 + 0.032, a = -1.33, b = -0.67;
    door.line([a, FL + y, z], [b, FL + y, z], 0).line([b, FL + y, z], [b, FL + y + h, z], 0);
    door.line([b, FL + y + h, z], [a, FL + y + h, z], 0).line([a, FL + y + h, z], [a, FL + y, z], 0);
  }
  door.box(-0.63, FL + 0.98, Z1 + 0.05, 0.07, 0.07, 0.06, C.ink, -1);

  /* ---- the dividing wall inside ---------------------------------------- */
  const PX = -1.9;                                   // partition centre line
  const inner = P('partition', { pivot: [0, FL, 0], intro: ['rise', 0.8], role: 'inside', shadow: false });
  inner.box(PX, FL, -1.35, 0.14, WH, 3.7, C.wall);

  /* ---- living room ------------------------------------------------------ */
  const living = P('living', { intro: ['fade', 0.9], role: 'inside' });
  living.box(-0.65, FL, -1.25, 2.3, 0.02, 1.6, C.rug, 0);
  living.box(-0.65, FL + 0.02, -1.25, 0.95, 0.34, 0.5, C.wood);                 // coffee table
  living.box(-0.65, FL, -2.96, 1.9, 0.46, 0.44, C.wood);                        // media console
  living.line([-0.65, FL, -2.74], [-0.65, FL + 0.46, -2.74], 0);
  living.box(-0.65, FL, 0.38, 2.0, 0.42, 0.8, C.sofa);                          // sofa
  living.box(-0.65, FL + 0.42, 0.7, 2.0, 0.44, 0.2, C.sofa);
  living.box(-1.75, FL, 0.38, 0.2, 0.62, 0.8, C.sofa);
  living.box(0.45, FL, 0.38, 0.2, 0.62, 0.8, C.sofa);
  living.frustum(1.15, FL, -2.8, 0.16, 0.2, 0.3, 6, C.wall);                    // plant
  living.frustum(1.15, FL + 0.3, -2.8, 0.14, 0.34, 0.5, 6, C.leaf);
  living.frustum(1.15, FL + 0.8, -2.8, 0.34, 0.08, 0.36, 6, C.leaf);

  const tv = P('tv', { intro: ['fade', 0.9], role: 'inside', keys: ['tv'] });
  tv.box(-0.65, FL + 1.05, Z0 + T + 0.045, 1.5, 0.86, 0.07, C.ink);
  tv.box(-0.65, FL + 1.1, Z0 + T + 0.085, 1.4, 0.76, 0.012, 0x2b3742, -1);
  tv.box(-0.02, FL + 1.075, Z0 + T + 0.09, 0.03, 0.02, 0.01, C.orange, -1);

  const hang = P('gallery', { intro: ['fade', 0.9], role: 'inside', keys: ['hang'] });
  const fx = PX + 0.07;
  const frame = (z, y, w, h, art) => {
    hang.box(fx + 0.02, FL + y, z, 0.04, h, w, C.ink);
    hang.box(fx + 0.045, FL + y + 0.05, z, 0.012, h - 0.1, w - 0.1, C.trim, -1);
    hang.box(fx + 0.055, FL + y + 0.12, z, 0.01, h - 0.24, w - 0.24, art, -1);
  };
  frame(-2.55, 1.2, 0.56, 0.72, C.orange);
  frame(-1.95, 1.48, 0.42, 0.44, C.leaf);
  frame(-1.95, 0.95, 0.42, 0.4, C.sofa);
  frame(-1.35, 1.2, 0.5, 0.64, C.rug);
  hang.box(fx + 0.12, FL + 1.3, -0.35, 0.24, 0.05, 1.0, C.wood);                // floating shelf
  hang.box(fx + 0.12, FL + 1.35, -0.62, 0.16, 0.26, 0.05, C.red, 0);
  hang.box(fx + 0.12, FL + 1.35, -0.55, 0.16, 0.3, 0.05, C.trim, 0);
  hang.box(fx + 0.12, FL + 1.35, -0.48, 0.16, 0.22, 0.05, C.sofa, 0);
  hang.frustum(fx + 0.12, FL + 1.35, -0.05, 0.07, 0.09, 0.14, 6, C.wall, 0);
  hang.frustum(fx + 0.12, FL + 1.49, -0.05, 0.05, 0.14, 0.2, 5, C.leaf, 0);

  const fan = P('fan', { pivot: [-0.4, 0, -1.1], intro: ['fade', 0.9], role: 'inside', keys: ['fixtures'], shadow: false });
  fan.box(-0.4, FL + 2.28, -1.1, 0.05, 0.32, 0.05, C.ink, 0);
  fan.frustum(-0.4, FL + 2.18, -1.1, 0.13, 0.13, 0.12, 8, C.ink, 0);
  fan.frustum(-0.4, FL + 2.06, -1.1, 0.07, 0.12, 0.12, 8, C.lamp, 0);
  for (let i = 0; i < 4; i++) {
    fan.with(m4.mul(m4.translation(-0.4, 0, -1.1), m4.rotationY((i * Math.PI) / 2)), (f) =>
      f.box(0.48, FL + 2.22, 0, 0.7, 0.025, 0.17, C.wood));
  }

  /* ---- kitchen run ------------------------------------------------------ */
  const kitchen = P('kitchen', { intro: ['fade', 0.9], role: 'inside' });
  kitchen.box(-3.8, FL, -2.9, 2.4, 0.88, 0.6, C.cabinet);
  for (const x of [-4.4, -3.8, -3.2]) kitchen.line([x, FL + 0.06, -2.598], [x, FL + 0.88, -2.598], 0);
  kitchen.box(-3.8, FL + 0.88, -2.88, 2.46, 0.05, 0.66, C.counter);
  kitchen.box(-2.25, FL, -2.84, 0.62, 1.85, 0.72, C.steel);                     // fridge
  kitchen.line([-2.56, FL + 1.2, -2.478], [-1.94, FL + 1.2, -2.478], 0);

  const sink = P('sink', { intro: ['fade', 0.9], role: 'inside', keys: ['plumbing'] });
  sink.box(-3.6, FL + 0.93, -2.86, 0.62, 0.014, 0.42, C.steel);
  sink.box(-3.6, FL + 0.93, -3.1, 0.05, 0.3, 0.05, C.metal);
  sink.box(-3.6, FL + 1.2, -3.02, 0.05, 0.05, 0.2, C.metal);

  /* ---- painting + patching, on the left face of the dividing wall ------- */
  const paint = P('paint', { intro: ['fade', 0.9], role: 'inside', keys: ['drywall', 'paint'] });
  const px = PX - 0.076;
  paint.box(px, FL + 0.02, -0.98, 0.012, WH - 0.04, 0.62, C.paint, -1);         // finished section
  paint.line([px - 0.007, FL + 0.02, -1.29], [px - 0.007, FL + WH - 0.02, -1.29], 0);
  [[-1.42, 2.25], [-1.66, 1.7], [-1.9, 2.4]].forEach(([z, h]) => paint.box(px, FL + 0.02, z, 0.012, h, 0.22, C.paint, -1));
  paint.box(px, FL + 1.15, -2.22, 0.012, 0.5, 0.56, C.white, 0);                // fresh patch
  paint.box(px - 0.004, FL + 1.25, -2.22, 0.012, 0.3, 0.34, 0xe9e4d8, 0);
  // step ladder
  paint.with(m4.mul(m4.translation(-2.75, FL, -1.55), m4.rotationZ(rad(13))), (p) => {
    p.box(0, 0, -0.24, 0.05, 1.55, 0.05, C.orange, 0).box(0, 0, 0.24, 0.05, 1.55, 0.05, C.orange, 0);
    for (let i = 1; i <= 4; i++) p.box(0, i * 0.31, 0, 0.14, 0.03, 0.46, C.steel, 0);
  });
  paint.with(m4.mul(m4.translation(-3.45, FL, -1.55), m4.rotationZ(rad(-13))), (p) => {
    p.box(0, 0, -0.24, 0.04, 1.55, 0.04, C.orange, 0).box(0, 0, 0.24, 0.04, 1.55, 0.04, C.orange, 0);
  });
  paint.box(-3.1, FL + 1.5, -1.55, 0.3, 0.04, 0.56, C.steel, 0);
  paint.frustum(-2.55, FL, -0.75, 0.11, 0.11, 0.22, 8, C.steel, 0);             // paint can
  paint.frustum(-2.55, FL + 0.22, -0.75, 0.1, 0.1, 0.012, 8, C.paint, -1);

  /* ---- flat-pack bookcase, mid-build ------------------------------------ */
  const kit = P('assembly', { intro: ['fade', 0.9], role: 'inside', keys: ['assembly'] });
  const bx = PX - 0.07 - 0.17;
  kit.box(bx, FL, -0.52, 0.34, 1.95, 0.04, C.woodNew).box(bx, FL, 0.32, 0.34, 1.95, 0.04, C.woodNew);
  for (const y of [0.05, 0.68, 1.3, 1.91]) kit.box(bx, FL + y, -0.1, 0.34, 0.04, 0.8, C.woodNew, 0);
  kit.box(PX - 0.085, FL, -0.1, 0.014, 1.95, 0.86, C.woodNew, -1);
  kit.with(m4.mul(m4.translation(-3.3, FL, 0.25), m4.rotationY(rad(18))), (p) => {
    p.box(0, 0, 0, 1.35, 0.13, 0.5, C.kraft);                                   // the box it came in
    p.line([-0.675, 0.131, 0], [0.675, 0.131, 0], 0);
    p.box(0.15, 0.13, 0.05, 0.84, 0.035, 0.34, C.woodNew, 0);                   // loose shelf
  });

  /* ---- roof (lifts and ghosts when the house opens) --------------------- */
  const OV = 0.45, RZ = CZ, RIDGE = EAVE + 1.72;
  const roof = P('roof', { pivot: [CX, EAVE, CZ], intro: ['drop', 1.25], role: 'roof' });
  roof.extrude(
    [[Z0 - OV, EAVE], [Z0 - OV, EAVE + 0.16], [RZ, RIDGE], [Z1 + OV, EAVE + 0.16], [Z1 + OV, EAVE]],
    X0 - OV, X1 + OV, C.roof,
  );
  for (const s of [-1, 1]) {                                                    // gable faces
    const x = s < 0 ? X0 - OV - 0.012 : X1 + OV + 0.012;
    const pts = [[x, EAVE + 0.22, Z0 - OV + 0.42], [x, RIDGE - 0.3, RZ], [x, EAVE + 0.22, Z1 + OV - 0.42]];
    roof.poly(s < 0 ? [pts[0], pts[2], pts[1]] : pts, C.wall);
    roof.line(pts[0], pts[1], 0).line(pts[1], pts[2], 0).line(pts[2], pts[0], 0);
    roof.box(x, EAVE + 0.62, RZ, 0.02, 0.4, 0.5, C.glass, 0);                   // attic vent
  }
  for (let i = 1; i <= 5; i++) {                                                // shingle courses
    const t = i / 6;
    for (const s of [-1, 1]) {
      const z = RZ + s * lerp(0, (Z1 - Z0) / 2 + OV, t), y = lerp(RIDGE, EAVE + 0.16, t) + 0.004;
      roof.line([X0 - OV, y, z], [X1 + OV, y, z], 0);
    }
  }
  roof.box(0.7, EAVE + 0.75, -2.3, 0.72, 1.55, 0.6, C.brick);                   // chimney
  roof.box(0.7, EAVE + 2.3, -2.3, 0.86, 0.1, 0.74, C.concrete);

  const gutters = P('gutters', { pivot: [CX, EAVE, CZ], intro: ['drop', 1.3], role: 'roof', keys: ['gutters'] });
  gutters.box(CX, EAVE + 0.01, Z1 + OV + 0.075, X1 - X0 + 2 * OV, 0.13, 0.15, C.trim);
  gutters.box(CX, EAVE + 0.01, Z0 - OV - 0.075, X1 - X0 + 2 * OV, 0.13, 0.15, C.trim);

  const ladder = P('ladder', { intro: ['pop', 2.0], pivot: [-2.1, 0, 3.0], keys: ['gutters'] });
  ladder.with(m4.mul(m4.translation(-2.1, 0, 3.02), m4.rotationX(rad(-13.5))), (p) => {
    p.box(-0.21, 0, 0, 0.05, 3.3, 0.06, C.steel).box(0.21, 0, 0, 0.05, 3.3, 0.06, C.steel);
    for (let y = 0.3; y < 3.2; y += 0.3) p.box(0, y, 0, 0.4, 0.035, 0.04, C.steel, 0);
  });
  ladder.frustum(-1.55, 0, 3.2, 0.15, 0.19, 0.3, 8, C.orange);                  // bucket

  /* ---- deck -------------------------------------------------------------- */
  const deck = P('deck', { pivot: [0.5, 0, -4.65], intro: ['pop', 1.55], keys: ['deck'] });
  deck.box(0.5, 0, -4.65, 3.7, 0.22, 2.4, C.woodDark);
  for (let i = 0; i < 12; i++) {
    deck.box(0.5, 0.22, -5.9 + 0.104 + i * 0.2083, 3.84, 0.06, 0.195, i === 4 || i === 5 ? C.woodNew : C.wood, 0);
  }
  for (const [x, z] of [[-1.37, -5.86], [0.5, -5.86], [2.37, -5.86], [2.37, -4.65], [2.37, -3.5]]) deck.box(x, 0.28, z, 0.1, 1.0, 0.1, C.wood);
  deck.box(0.5, 1.2, -5.86, 3.84, 0.06, 0.12, C.wood);
  deck.box(2.37, 1.2, -4.68, 0.12, 0.06, 2.46, C.wood);
  for (let x = -1.18; x < 2.3; x += 0.2) if (Math.abs(x - 0.5) > 0.08) deck.box(x, 0.34, -5.86, 0.04, 0.86, 0.04, C.wood, 0);
  for (let z = -5.66; z < -3.56; z += 0.2) if (Math.abs(z + 4.65) > 0.08) deck.box(2.37, 0.34, z, 0.04, 0.86, 0.04, C.wood, 0);
  deck.box(-1.62, 0, -4.4, 0.44, 0.14, 1.3, C.woodDark);

  /* ---- fence: every run fades when it gets between you and the yard ------ */
  const FH = 1.65;
  const fenceRun = (name, axis, at, a, b, normal, t, ghostable, fix) => {
    const f = P(name, { intro: ['rise', t], role: ghostable ? 'fence' : 'static', normal, pivot: [0, 0, 0] });
    const len = b - a, bays = Math.max(1, Math.round(len / 2.1));
    const put = (p, c, y0, lenC, h, thick, color, w) => slabBox(p, axis, c, y0, at, lenC, h, thick, color, w);
    for (let i = 0; i <= bays; i++) put(f, a + (len * i) / bays, 0, 0.12, FH + 0.12, 0.12, C.fence, 1);
    const inside = axis === 'z' ? -normal[2] * 0.06 : -normal[0] * 0.06;
    for (const y of [0.45, 1.3]) slabBox(f, axis, (a + b) / 2, y, at + inside, len, 0.09, 0.05, C.woodDark, 0);
    const pt = (c, y) => (axis === 'z' ? [c, y, at] : [at, y, c]);
    f.line(pt(a, FH + 0.07), pt(b, FH + 0.07), 1).line(pt(a, 0.07), pt(b, 0.07), 1);
    const n = Math.round(len / 0.165), step = len / n;
    for (let i = 0; i < n; i++) {
      const c = a + step * (i + 0.5);
      if (fix && c > fix[0] && c < fix[1]) continue;
      put(f, c, 0.07, step - 0.014, FH, 0.035, C.fence, 0);
    }
    return f;
  };
  fenceRun('fenceBack', 'z', -6.25, -7.75, 7.75, [0, 0, -1], 1.6, true);
  fenceRun('fenceLeft', 'x', -7.75, -6.25, 0.6, [-1, 0, 0], 1.66, true);
  fenceRun('fenceRight', 'x', 7.75, -6.25, -1.2, [1, 0, 0], 1.72, true);
  fenceRun('fenceRightFront', 'z', -1.2, X1, 7.75, [0, 0, 1], 1.78, false);
  fenceRun('fenceLeftFront', 'z', 0.6, -7.75, X0, [0, 0, 1], 1.84, false, [-7.2, -6.2]);
  const fix = P('fenceFix', { intro: ['rise', 1.84], keys: ['fence'] });
  for (let i = 0; i < 4; i++) fix.box(-7.12 + i * 0.165, 0.07, 0.6, 0.151, FH, 0.035, C.woodNew, 0);
  fix.with(m4.mul(m4.translation(-6.5, 0, 0.76), m4.rotationX(rad(9))), (p) => p.box(0, 0.02, 0, 0.151, FH, 0.035, C.woodNew, 0));
  fix.with(m4.mul(m4.translation(-6.9, 0, 1.25), m4.rotationY(rad(24))), (p) => p.box(0, 0.02, 0, 1.5, 0.035, 0.151, C.woodNew, 0));

  /* ---- driveway being washed --------------------------------------------- */
  const wash = P('wash', { intro: ['fade', 1.9], keys: ['wash'] });
  wash.box(4.02, 0.05, 4.5, 0.66, 0.012, 4.0, C.clean, 0);
  wash.box(4.72, 0.05, 5.05, 0.66, 0.012, 2.9, C.clean, 0);
  wash.box(5.42, 0.05, 5.6, 0.66, 0.012, 1.8, C.clean, 0);
  wash.box(6.2, 0.2, 5.2, 0.44, 0.34, 0.56, C.red);                             // washer
  wash.box(6.2, 0.54, 5.14, 0.3, 0.14, 0.3, C.ink, 0);
  wash.with(m4.mul(m4.translation(6.2, 0.17, 5.44), m4.rotationZ(rad(90))), (p) => {
    p.frustum(0, 0.2, 0, 0.17, 0.17, 0.07, 8, C.ink, 0).frustum(0, -0.27, 0, 0.17, 0.17, 0.07, 8, C.ink, 0);
  });
  wash.with(m4.mul(m4.translation(6.2, 0.4, 4.9), m4.rotationX(rad(-24))), (p) => p.box(0, 0, 0, 0.4, 0.55, 0.04, C.ink, 0));
  wash.with(m4.mul(m4.translation(5.42, 0.07, 4.62), m4.rotationX(rad(58))), (p) => p.box(0, 0, 0, 0.035, 1.25, 0.035, C.ink, 0));
  wash.frustum(5.42, 0.062, 4.62, 0.3, 0.3, 0.07, 10, C.steel, 0);

  /* ---- trailer loaded for the dump --------------------------------------- */
  const trailer = P('trailer', { pivot: [5.2, 0, 0.9], intro: ['pop', 2.1], keys: ['junk'] });
  trailer.box(5.2, 0.42, 0.9, 1.7, 0.08, 2.6, C.ink);
  trailer.box(4.37, 0.5, 0.9, 0.05, 0.42, 2.6, C.steel).box(6.03, 0.5, 0.9, 0.05, 0.42, 2.6, C.steel);
  trailer.box(5.2, 0.5, -0.38, 1.7, 0.42, 0.05, C.steel);
  trailer.box(5.2, 0.4, 2.75, 0.09, 0.07, 1.1, C.ink, 0);
  trailer.box(5.2, 0.05, 3.2, 0.07, 0.36, 0.07, C.ink, 0);
  for (const x of [4.22, 6.18]) {
    trailer.with(m4.mul(m4.translation(x, 0.36, 1.0), m4.rotationZ(rad(90))), (p) => p.frustum(0, -0.09, 0, 0.31, 0.31, 0.18, 10, C.ink, 0));
  }
  trailer.box(4.95, 0.5, 0.15, 0.85, 0.42, 0.8, C.sofa);                        // old armchair
  trailer.box(4.95, 0.92, -0.17, 0.85, 0.5, 0.18, C.sofa);
  trailer.box(5.6, 0.5, 1.25, 0.6, 0.48, 0.55, C.kraft).box(5.55, 0.98, 1.22, 0.46, 0.36, 0.44, C.kraft);
  trailer.box(4.8, 0.5, 1.45, 0.55, 0.36, 0.6, C.kraft);
  trailer.with(m4.mul(m4.translation(5.2, 0.62, 1.95), m4.rotationZ(rad(90))), (p) => p.frustum(0, -0.75, 0, 0.14, 0.14, 1.5, 8, C.rug, 0));
  trailer.with(m4.mul(m4.translation(5.78, 0.5, 0.3), m4.rotationZ(rad(14))), (p) => p.box(0, 0, 0, 0.14, 1.15, 0.95, C.trim));

  /* ---- boxes and a hand truck on the porch -------------------------------- */
  const moving = P('moving', { pivot: [0.2, 0.26, 2.2], intro: ['pop', 2.2], keys: ['moving'] });
  const carton = (x, y, z, sx, sy, sz, r = 0) => moving.with(m4.mul(m4.translation(x, y, z), m4.rotationY(rad(r))), (p) => {
    p.box(0, 0, 0, sx, sy, sz, C.kraft);
    p.box(0, sy, 0, 0.07, 0.004, sz, C.tape, -1);
  });
  carton(0.25, 0.26, 2.2, 0.56, 0.42, 0.5, 6);
  carton(0.27, 0.68, 2.2, 0.5, 0.38, 0.46, -8);
  carton(-0.42, 0.26, 2.3, 0.44, 0.34, 0.42, 20);
  moving.with(m4.mul(m4.translation(0.95, 0.05, 2.45), m4.rotationX(rad(-12))), (p) => {
    p.box(-0.17, 0.1, 0, 0.035, 1.25, 0.035, C.red, 0).box(0.17, 0.1, 0, 0.035, 1.25, 0.035, C.red, 0);
    p.box(0, 1.3, 0, 0.38, 0.035, 0.035, C.red, 0).box(0, 0.7, 0, 0.38, 0.035, 0.035, C.red, 0);
    p.box(0, 0.08, 0.16, 0.4, 0.025, 0.3, C.steel, 0);
  });
  for (const x of [0.74, 1.16]) {
    moving.with(m4.mul(m4.translation(x, 0.18, 2.36), m4.rotationZ(rad(90))), (p) => p.frustum(0, -0.03, 0, 0.13, 0.13, 0.06, 8, C.ink, 0));
  }

  /* ---- trees, shrubs, mailbox ---------------------------------------------- */
  const tree = (p, x, z, s = 1, tw = 0) => {
    p.frustum(x, 0, z, 0.2 * s, 0.14 * s, 1.5 * s, 6, C.trunk);
    p.frustum(x, 1.25 * s, z, 0.85 * s, 1.35 * s, 0.7 * s, 7, C.leaf, 1, tw);
    p.frustum(x, 1.95 * s, z, 1.35 * s, 1.12 * s, 0.9 * s, 7, C.leaf, 1, tw);
    p.frustum(x, 2.85 * s, z, 1.12 * s, 0.4 * s, 0.8 * s, 7, C.leaf, 1, tw);
  };
  const pine = (p, x, z, s = 1) => {
    p.frustum(x, 0, z, 0.15 * s, 0.12 * s, 0.9 * s, 6, C.trunk);
    p.frustum(x, 0.7 * s, z, 1.1 * s, 0, 1.5 * s, 7, C.pine);
    p.frustum(x, 1.55 * s, z, 0.88 * s, 0, 1.35 * s, 7, C.pine, 1, 0.4);
    p.frustum(x, 2.35 * s, z, 0.62 * s, 0, 1.2 * s, 7, C.pine, 1, 0.8);
  };
  const shrub = (p, x, z, s, color) => {
    p.frustum(x, 0.04, z, 0.26 * s, 0.38 * s, 0.24 * s, 6, color, 0, x);
    p.frustum(x, 0.04 + 0.24 * s, z, 0.38 * s, 0.16 * s, 0.26 * s, 6, color, 0, x);
  };
  const t1 = P('treeFront', { pivot: [-6.1, 0, 4.0], intro: ['pop', 1.95] });
  tree(t1, -6.1, 4.0, 1, 0.2);
  const t2 = P('treeBack', { pivot: [-6.2, 0, -4.5], intro: ['pop', 2.05] });
  pine(t2, -6.2, -4.5, 1.12);
  const t3 = P('treeSide', { pivot: [6.1, 0, -3.9], intro: ['pop', 2.12] });
  pine(t3, 6.1, -3.9, 0.9);
  const shrubs = P('shrubs', { intro: ['fade', 2.0] });
  [[-4.75, 1], [-4.0, 0.8], [-3.3, 1.05], [-2.55, 0.85]].forEach(([x, s], i) => shrub(shrubs, x, 2.05, s, i % 2 ? C.leaf : C.shrub));
  shrub(shrubs, 0.95, 2.05, 0.9, C.shrub); shrub(shrubs, 1.5, 2.05, 0.75, C.leaf);
  shrub(shrubs, 3.0, -5.3, 1.3, C.shrub); shrub(shrubs, -3.2, -5.4, 1.1, C.leaf);
  shrubs.box(1.9, 0, 5.9, 0.1, 1.05, 0.1, C.woodDark);                          // mailbox
  shrubs.box(1.9, 1.05, 5.9, 0.22, 0.2, 0.46, C.ink);
  shrubs.box(2.02, 1.12, 5.78, 0.02, 0.16, 0.05, C.red, 0);

  /* ---- yard cleanup: bagged leaves at the curb ------------------------------ */
  const yard = P('yard', { pivot: [-4.9, 0, 4.7], intro: ['pop', 2.3], keys: ['yard'] });
  yard.frustum(-4.7, 0, 3.55, 0.82, 0.5, 0.16, 9, 0xc9803a, -1);
  yard.frustum(-4.64, 0.16, 3.52, 0.5, 0.16, 0.13, 7, C.autumn, -1, 0.5);
  for (let i = 0; i < 9; i++) {
    const a0 = (i / 9) * Math.PI * 2, a1 = ((i + 1) / 9) * Math.PI * 2;
    yard.line([-4.7 + Math.cos(a0) * 0.82, 0.004, 3.55 + Math.sin(a0) * 0.82], [-4.7 + Math.cos(a1) * 0.82, 0.004, 3.55 + Math.sin(a1) * 0.82], 0);
  }
  [[-4.95, 5.05, 8], [-4.45, 5.3, -12], [-5.45, 5.4, 20]].forEach(([x, z, r]) =>
    yard.with(m4.mul(m4.translation(x, 0, z), m4.rotationY(rad(r))), (p) => {
      p.box(0, 0, 0, 0.36, 0.66, 0.36, C.kraft);
      p.frustum(0, 0.66, 0, 0.2, 0.08, 0.1, 5, C.autumn, 0);
    }));
  yard.with(m4.mul(m4.translation(-3.95, 0.02, 4.1), m4.rotationY(rad(-32))), (p) => {
    p.box(0, 0, 0, 1.5, 0.035, 0.035, C.woodDark, 0);
    p.box(0.75, 0, 0, 0.04, 0.035, 0.46, C.steel, 0);
  });

  /* ---- and because it's Huntsville: somebody's kid built a rocket ---------- */
  const rocket = P('rocket', { pivot: [-3.7, 0, -5.1], intro: ['drop', 2.5] });
  rocket.box(-3.7, 0, -5.1, 0.9, 0.05, 0.9, C.concrete, 0);
  rocket.frustum(-3.7, 0.05, -5.1, 0.17, 0.17, 0.6, 8, C.white);
  rocket.frustum(-3.7, 0.65, -5.1, 0.174, 0.174, 0.22, 8, C.ink, -1);
  rocket.frustum(-3.7, 0.87, -5.1, 0.17, 0.17, 0.7, 8, C.white);
  rocket.frustum(-3.7, 1.57, -5.1, 0.17, 0.0, 0.46, 8, C.red);
  for (let i = 0; i < 4; i++) {
    rocket.with(m4.mul(m4.translation(-3.7, 0.05, -5.1), m4.rotationY((i * Math.PI) / 2 + 0.4)), (p) => p.box(0.25, 0, 0, 0.18, 0.36, 0.03, C.ink, 0));
  }

  /* ------------------------------------------------------------ per-frame */
  const byName = Object.fromEntries(parts.map((p) => [p.name, p]));
  const INTRO_END = 3.2;
  const ease = {
    out: (t) => 1 - Math.pow(1 - t, 3),
    back: (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  };

  /**
   * @param {{time:number, intro:number, open:number, camDir:number[], focus:(string|null), glow:(number|undefined)}} s
   *   intro = seconds since the build animation began (pass 99 to skip it); glow scales the highlight.
   */
  function update(s) {
    const pulse = (0.2 + 0.14 * Math.sin(s.time * 3.6)) * (s.glow === undefined ? 1 : s.glow);
    for (const p of parts) {
      const [kind, t0] = p.intro;
      const k = clamp((s.intro - t0) / 0.62, 0, 1);
      p.visible = k > 0 || p.catcher;
      p.offset[1] = 0; p.scale[0] = p.scale[1] = p.scale[2] = 1;
      let alpha = 1;
      if (k < 1) {
        if (kind === 'rise') p.scale[1] = Math.max(0.001, ease.out(k));
        else if (kind === 'drop') { p.offset[1] = (1 - ease.out(k)) * 5; alpha = clamp(k * 2.5, 0, 1); }
        else if (kind === 'pop') { const e = Math.max(0.001, ease.back(k)); p.scale[0] = p.scale[1] = p.scale[2] = e; }
        else alpha = k;
      }
      let ghost = 0;
      if (p.role === 'roof') {
        ghost = s.open;
        p.offset[1] += 1.5 * ease.out(s.open);
      } else if (p.role === 'wall') {
        ghost = s.open * smoothstep(-0.12, 0.3, p.normal[0] * s.camDir[0] + p.normal[2] * s.camDir[2]);
      } else if (p.role === 'fence') {
        ghost = smoothstep(0.12, 0.5, p.normal[0] * s.camDir[0] + p.normal[2] * s.camDir[2]);
      } else if (p.role === 'inside') {
        p.visible = p.visible && (s.open > 0.01 || s.intro < INTRO_END);
      }
      p.opacity = alpha * lerp(1, p.role === 'roof' ? 0.045 : 0.07, ghost);
      p.lineOpacity = alpha * lerp(1, p.role === 'roof' ? 0.3 : 0.36, ghost);
      p.fine = 1 - smoothstep(0.1, 0.7, ghost);
      p.glow = s.focus && p.keys.includes(s.focus) ? pulse : 0;
    }
    byName.fan.spin = s.time * 2.2;
  }

  /** Where an anchor is right now (it may ride on a moving part). */
  function anchorPos(key) {
    const a = ANCHORS[key];
    if (!a) return null;
    const f = a.follow && byName[a.follow];
    return f ? [a.pos[0] + f.offset[0], a.pos[1] + f.offset[1], a.pos[2] + f.offset[2]] : a.pos;
  }

  /** Big boxes that can hide a callout: the house when shut, the dividing wall when open. */
  function occluders(open) {
    return open > 0.5
      ? [[PX - 0.07, FL, -3.2, PX + 0.07, EAVE, 0.5]]
      : [[X0, 0, Z0, X1, EAVE + 0.95, Z1]];
  }

  return { parts, update, anchorPos, occluders, radius: 14.5, center: [0, 1.2, 0], introEnd: INTRO_END };
}
