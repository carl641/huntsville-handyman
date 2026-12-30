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
  concrete: 0xddd7cb,
  wood: 0xcfae84, woodNew: 0xf0d9af, woodDark: 0xa9855e, fence: 0xcdb592,
  soil: 0x4b3a2f, clay: 0xb9542e, mulch: 0x6b4a36, kraft: 0xc9a27a, 
  metal: 0x9aa0a6, steel: 0xc9ced2, ink: 0x1b2026, orange: 0xff5b14, red: 0xe2431b, white: 0xffffff,
  floor: 0xe4d8c0, sofa: 0x5a6b7b, rug: 0xd9603a, counter: 0x3b424b, cabinet: 0xfbf8f1,
  tile: 0xdfe8e6, water: 0xa9c6cf, towel: 0xd9603a, shade: 0xf0e6d2, drape: 0xb9c9b0, brick: 0xb9542e, lamp: 0xffd27a,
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
  // plumbing & bath
  bath:     { pos: [-3.35, 1.55, -0.72], az: 4,   el: 40, zoom: 2.5, open: 1 },
  toilet:   { pos: [-3.95, 1.05, -0.35], az: 10,  el: 42, zoom: 2.5, open: 1 },
  drain:    { pos: [-3.2, 0.72, 0.62],   az: 22,  el: 40, zoom: 2.7, open: 1 },
  faucet:   { pos: [-3.6, 1.62, -2.95],  az: -24, el: 38, zoom: 2.4, open: 1 },
  disposal: { pos: [-3.6, 0.85, -2.5],   az: -20, el: 52, zoom: 2.6, open: 1 },
  // electrical & lighting
  fixtures: { pos: [-0.4, 2.7, -1.1],    az: 38,  el: 40, zoom: 2.1, open: 1 },
  outlets:  { pos: [-1.8, 1.5, 0.3],     az: 60,  el: 34, zoom: 2.5, open: 1 },
  // doors & hardware
  door:     { pos: [-0.75, 1.4, 1.75],   az: 14,  el: 22, zoom: 2.2, open: 0 },
  // home safety
  alarms:   { pos: [-1.78, 2.68, -0.4],  az: 52,  el: 32, zoom: 2.4, open: 1 },
  // smart home & mounts
  doorbell: { pos: [-0.34, 1.6, 1.75],   az: 32,  el: 20, zoom: 2.3, open: 0 },
  tv:       { pos: [-0.65, 1.95, -3.1],  az: 20,  el: 36, zoom: 2.1, open: 1 },
  smart:    { pos: [-1.62, 1.95, -3.14], az: 26,  el: 34, zoom: 2.5, open: 1 },
  // around the house
  hang:     { pos: [-1.8, 1.85, -1.95],  az: 58,  el: 34, zoom: 2.2, open: 1 },
  blinds:   { pos: [1.5, 2.3, -0.5],     az: -48, el: 36, zoom: 2.2, open: 1 },
  assembly: { pos: [1.2, 1.35, -2.0],    az: -36, el: 40, zoom: 2.4, open: 1 },
  drywall:  { pos: [-2.0, 1.75, -2.05],  az: -62, el: 34, zoom: 2.3, open: 1 },
  shelving: { pos: [-2.15, 2.25, -0.1],  az: -52, el: 34, zoom: 2.4, open: 1 },
  caulk:    { pos: [-4.32, 0.86, 0.55],  az: 40,  el: 44, zoom: 2.5, open: 1 },
  dryer:    { pos: [-4.65, 1.35, -1.35], az: 34,  el: 48, zoom: 2.5, open: 1 },
  // whole lists
  honeydo:    { pos: [-2.25, 1.75, -2.45], az: -10, el: 32, zoom: 2.4, open: 1 },
  commercial: { pos: [5.2, 1.95, 2.2],     az: 48,  el: 28, zoom: 1.9, open: 0 },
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
  hard.box(5.2, 0, 3.0, 3.2, 0.05, 7.0, C.concrete);                      // driveway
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
  door.box(-0.63, FL + 1.18, Z1 + 0.045, 0.06, 0.06, 0.03, C.steel, 0);         // deadbolt

  const bell = P('doorbell', { intro: ['rise', 0.94], role: 'wall', normal: [0, 0, 1], keys: ['doorbell'] });
  bell.box(-0.34, FL + 1.12, Z1 + 0.025, 0.09, 0.2, 0.05, C.ink, 0);
  bell.box(-0.34, FL + 1.24, Z1 + 0.055, 0.045, 0.045, 0.012, C.steel, -1);
  bell.box(-0.34, FL + 1.15, Z1 + 0.055, 0.045, 0.045, 0.012, C.orange, -1);
  bell.box(1.42, FL + 2.36, Z1 + 0.06, 0.07, 0.07, 0.12, C.ink, 0);             // camera under the eave
  bell.box(1.42, FL + 2.3, Z1 + 0.18, 0.12, 0.12, 0.22, C.white, 0);
  bell.box(1.42, FL + 2.32, Z1 + 0.295, 0.08, 0.08, 0.012, C.ink, -1);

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
  living.frustum(1.25, FL, 1.05, 0.16, 0.2, 0.3, 6, C.wall);                    // plant
  living.frustum(1.25, FL + 0.3, 1.05, 0.14, 0.34, 0.5, 6, C.leaf);
  living.frustum(1.25, FL + 0.8, 1.05, 0.34, 0.08, 0.36, 6, C.leaf);

  const tv = P('tv', { intro: ['fade', 0.9], role: 'inside', keys: ['tv'] });
  tv.box(-0.65, FL + 1.05, Z0 + T + 0.045, 1.5, 0.86, 0.07, C.ink);
  tv.box(-0.65, FL + 1.1, Z0 + T + 0.085, 1.4, 0.76, 0.012, 0x2b3742, -1);
  tv.box(-0.02, FL + 1.075, Z0 + T + 0.09, 0.03, 0.02, 0.01, C.orange, -1);

  tv.box(-0.65, FL + 0.86, Z0 + T + 0.07, 1.0, 0.09, 0.1, C.ink);               // sound bar

  const smart = P('smart', { intro: ['fade', 0.9], role: 'inside', keys: ['smart'] });
  smart.box(-1.62, FL + 1.38, Z0 + T + 0.02, 0.26, 0.26, 0.04, C.white, 0);     // thermostat
  smart.box(-1.62, FL + 1.43, Z0 + T + 0.045, 0.16, 0.16, 0.012, C.orange, -1);
  smart.frustum(-1.42, FL + 0.46, -2.96, 0.08, 0.07, 0.16, 8, C.ink, 0);        // speaker on the console

  const wiring = P('switches', { intro: ['fade', 0.9], role: 'inside', keys: ['outlets'] });
  wiring.box(PX + 0.08, FL + 1.06, 0.3, 0.02, 0.24, 0.16, C.white, 0);
  wiring.box(PX + 0.1, FL + 1.13, 0.3, 0.03, 0.1, 0.05, C.orange, -1);
  wiring.box(PX + 0.08, FL + 0.28, -0.3, 0.02, 0.22, 0.14, C.white, 0);
  wiring.box(PX + 0.092, FL + 0.41, -0.3, 0.01, 0.05, 0.06, C.ink, -1);
  wiring.box(PX + 0.092, FL + 0.32, -0.3, 0.01, 0.05, 0.06, C.ink, -1);

  const alarm = P('alarm', { intro: ['fade', 0.9], role: 'inside', keys: ['alarms'] });
  alarm.with(m4.mul(m4.translation(PX + 0.07, FL + 2.24, -0.4), m4.rotationZ(rad(-90))), (p) => {
    p.frustum(0, 0, 0, 0.17, 0.14, 0.07, 12, C.white, 0);
    p.frustum(0, 0.07, 0, 0.03, 0.03, 0.012, 6, C.red, -1);
  });

  /* ---- shades and curtains on the east window --------------------------- */
  const blinds = P('blinds', { intro: ['fade', 0.9], role: 'inside', keys: ['blinds'] });
  const wx = X1 - T - 0.06;
  blinds.box(wx, FL + 2.24, -0.5, 0.06, 0.05, 2.5, C.ink, 0);                   // rod
  blinds.box(wx + 0.01, FL + 2.12, -0.5, 0.07, 0.09, 1.66, C.white, 0);         // headrail
  blinds.box(wx + 0.01, FL + 1.42, -0.5, 0.03, 0.7, 1.6, C.shade, 0);
  for (let i = 1; i < 6; i++) blinds.line([wx - 0.008, FL + 1.42 + i * 0.117, -1.3], [wx - 0.008, FL + 1.42 + i * 0.117, 0.3], 0);
  blinds.box(wx, FL + 1.39, -0.5, 0.05, 0.035, 1.62, C.white, 0);
  for (const z of [-1.56, -1.43, 0.43, 0.56]) blinds.box(wx - 0.02, FL + 0.7, z, 0.07, 1.54, 0.12, C.drape, 0);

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

  const list = P('list', { intro: ['fade', 0.9], role: 'inside', keys: ['honeydo'] });
  list.box(-2.25, FL + 1.28, -2.47, 0.34, 0.44, 0.012, C.white, 0);             // the list on the fridge
  for (let i = 0; i < 5; i++) {
    list.box(-2.365, FL + 1.61 - i * 0.07, -2.46, 0.035, 0.035, 0.008, i < 2 ? C.orange : C.ink, -1);
    list.box(-2.21, FL + 1.615 - i * 0.07, -2.46, 0.2, 0.016, 0.008, C.ink, -1);
  }
  list.box(-2.25, FL + 1.7, -2.455, 0.06, 0.06, 0.02, C.red, -1);

  const disposal = P('disposal', { intro: ['fade', 0.9], role: 'inside', keys: ['disposal'] });
  disposal.box(-3.6, FL + 0.1, -2.592, 0.56, 0.7, 0.012, C.ink, -1);            // open cabinet
  disposal.frustum(-3.6, FL + 0.3, -2.5, 0.13, 0.15, 0.34, 10, C.steel);
  disposal.frustum(-3.6, FL + 0.64, -2.5, 0.07, 0.07, 0.15, 8, C.metal, 0);
  for (const x of [-3.92, -3.28]) disposal.box(x, FL + 0.08, -2.36, 0.03, 0.74, 0.44, C.cabinet, 0);

  const sink = P('sink', { intro: ['fade', 0.9], role: 'inside', keys: ['faucet'] });
  sink.box(-3.6, FL + 0.93, -2.86, 0.62, 0.014, 0.42, C.steel);
  sink.box(-3.6, FL + 0.93, -3.1, 0.05, 0.3, 0.05, C.metal);
  sink.box(-3.6, FL + 1.2, -3.02, 0.05, 0.05, 0.2, C.metal);

  /* ---- patching, on the left face of the dividing wall ------------------ */
  const patch = P('patch', { intro: ['fade', 0.9], role: 'inside', keys: ['drywall'] });
  const px = PX - 0.076;
  patch.box(px, FL + 1.05, -2.05, 0.012, 0.62, 0.66, C.white, 0);
  patch.box(px - 0.006, FL + 1.18, -2.05, 0.012, 0.36, 0.4, 0xe0d9c9, 0);
  patch.with(m4.mul(m4.translation(-2.4, FL, -1.42), m4.rotationZ(rad(11))), (p) => {   // step ladder
    p.box(0, 0, -0.2, 0.05, 1.05, 0.05, C.orange, 0).box(0, 0, 0.2, 0.05, 1.05, 0.05, C.orange, 0);
    for (let i = 1; i <= 3; i++) p.box(0, i * 0.28, 0, 0.14, 0.03, 0.38, C.steel, 0);
  });
  patch.with(m4.mul(m4.translation(-2.85, FL, -1.42), m4.rotationZ(rad(-11))), (p) => {
    p.box(0, 0, -0.2, 0.04, 1.05, 0.04, C.orange, 0).box(0, 0, 0.2, 0.04, 1.05, 0.04, C.orange, 0);
  });
  patch.box(-2.62, FL + 1.02, -1.42, 0.26, 0.04, 0.46, C.steel, 0);
  patch.frustum(-3.05, FL, -2.0, 0.12, 0.14, 0.24, 8, C.white, 0);              // bucket of compound

  /* ---- hall closet: shelves, rod and clothes ---------------------------- */
  const closet = P('closet', { intro: ['fade', 0.9], role: 'inside', keys: ['shelving'] });
  const cx = PX - 0.07 - 0.19;
  for (const z of [-0.86, 0.46]) closet.box(cx, FL, z, 0.38, 2.0, 0.04, C.woodNew);
  closet.box(cx, FL + 1.96, -0.2, 0.38, 0.04, 1.36, C.woodNew);
  closet.box(cx, FL + 1.56, -0.2, 0.36, 0.035, 1.28, C.woodNew, 0);
  closet.box(cx, FL, -0.2, 0.036, 1.56, 0.036, C.woodNew, 0);
  closet.box(cx, FL + 1.42, -0.52, 0.03, 0.03, 0.6, C.steel, 0);
  [[-0.74, C.sofa], [-0.62, C.rug], [-0.5, C.trim], [-0.38, C.leaf]].forEach(([z, c]) => closet.box(cx, FL + 0.66, z, 0.3, 0.74, 0.07, c, 0));
  for (const y of [0.3, 0.7, 1.12]) closet.box(cx, FL + y, 0.13, 0.36, 0.035, 0.6, C.woodNew, 0);
  closet.box(cx, FL + 0.335, 0.12, 0.28, 0.24, 0.42, C.kraft, 0);
  closet.box(cx, FL + 0.735, 0.1, 0.28, 0.16, 0.36, C.sofa, 0);
  closet.box(cx, FL + 1.595, -0.45, 0.28, 0.24, 0.4, C.kraft, 0).box(cx, FL + 1.595, 0.1, 0.28, 0.2, 0.44, C.rug, 0);

  /* ---- bathroom: low cutaway walls, tub, toilet, basin ------------------ */
  const BX = -2.95, BZ = -0.86, BL = X0 + T;                                    // its east and north sides
  const bathroom = P('bathroom', { intro: ['fade', 0.9], role: 'inside' });
  bathroom.box((BL + BX) / 2, FL, (BZ + Z1 - T) / 2, BX - BL, 0.015, Z1 - T - BZ, C.tile, -1);
  for (let x = BL + 0.35; x < BX; x += 0.35) bathroom.line([x, FL + 0.017, BZ], [x, FL + 0.017, Z1 - T], 0);
  for (let z = BZ + 0.35; z < Z1 - T; z += 0.35) bathroom.line([BL, FL + 0.017, z], [BX, FL + 0.017, z], 0);
  bathroom.box((BL + BX) / 2, FL, BZ, BX - BL + 0.1, 1.5, 0.1, C.wall);
  bathroom.box(BX, FL, 1.12, 0.1, 0.9, 0.56, C.wall);                           // stub by the front wall

  const tub = P('tub', { intro: ['fade', 0.9], role: 'inside', keys: ['caulk'] });
  const tx = BL + 0.37, tz = 0.52;
  tub.box(tx, FL, tz, 0.72, 0.44, 1.7, C.white);
  tub.box(tx, FL + 0.441, tz, 0.5, 0.006, 1.42, C.water, 0);
  tub.box(BL + 0.02, FL + 0.44, tz, 0.035, 0.045, 1.7, C.orange, -1);           // the fresh bead
  tub.box(tx + 0.37, FL, tz, 0.03, 0.03, 1.7, C.orange, -1);
  tub.with(m4.mul(m4.translation(tx + 0.62, FL + 0.05, 0.95), m4.rotationX(rad(90))), (p) => {   // caulk gun
    p.frustum(0, -0.18, 0, 0.045, 0.045, 0.34, 8, C.orange, 0).frustum(0, 0.16, 0, 0.03, 0.006, 0.14, 6, C.white, 0);
  });

  const shower = P('shower', { intro: ['fade', 0.9], role: 'inside', keys: ['faucet'] });
  shower.box(tx, FL + 0.6, BZ + 0.09, 0.04, 1.35, 0.04, C.metal, 0);
  shower.box(tx, FL + 1.92, BZ + 0.2, 0.04, 0.04, 0.26, C.metal, 0);
  shower.frustum(tx, FL + 1.82, BZ + 0.34, 0.12, 0.05, 0.1, 10, C.steel, 0);
  shower.box(tx, FL + 0.62, BZ + 0.16, 0.06, 0.06, 0.18, C.metal, 0);

  const toilet = P('toilet', { intro: ['fade', 0.9], role: 'inside', keys: ['toilet'] });
  const ox = -3.95;
  toilet.box(ox, FL + 0.38, BZ + 0.17, 0.44, 0.4, 0.2, C.white);                // tank
  toilet.box(ox, FL + 0.78, BZ + 0.17, 0.48, 0.04, 0.24, C.white, 0);
  toilet.box(ox - 0.16, FL + 0.68, BZ + 0.285, 0.09, 0.03, 0.03, C.metal, 0);
  toilet.frustum(ox, FL, BZ + 0.5, 0.13, 0.2, 0.36, 10, C.white);
  toilet.box(ox, FL + 0.2, BZ + 0.3, 0.26, 0.18, 0.2, C.white, 0);
  toilet.frustum(ox, FL + 0.36, BZ + 0.5, 0.23, 0.23, 0.045, 10, C.white);

  const fittings = P('fittings', { intro: ['fade', 0.9], role: 'inside', keys: ['bath'] });
  fittings.box(-3.35, FL + 1.12, BZ + 0.12, 0.56, 0.03, 0.03, C.metal, 0);      // towel bar + towel
  for (const x of [-3.62, -3.08]) fittings.box(x, FL + 1.1, BZ + 0.09, 0.05, 0.07, 0.08, C.metal, 0);
  fittings.box(-3.38, FL + 0.6, BZ + 0.13, 0.34, 0.55, 0.05, C.towel);
  fittings.box(BL + 0.05, FL + 0.8, 0.5, 0.04, 0.04, 0.7, C.metal, 0);          // grab bar over the tub

  const basin = P('basin', { intro: ['fade', 0.9], role: 'inside', keys: ['drain'] });
  basin.box(-3.2, FL + 0.7, 0.62, 0.42, 0.13, 0.52, C.white);
  basin.box(-3.22, FL + 0.831, 0.62, 0.28, 0.006, 0.36, C.water, 0);
  basin.box(-3.02, FL + 0.83, 0.62, 0.04, 0.16, 0.04, C.metal, 0).box(-3.08, FL + 0.96, 0.62, 0.14, 0.035, 0.035, C.metal, 0);
  basin.box(-3.22, FL + 0.36, 0.62, 0.055, 0.34, 0.055, C.metal, 0);            // tailpiece and trap
  basin.box(-3.13, FL + 0.32, 0.62, 0.23, 0.055, 0.055, C.metal, 0).box(-3.04, FL + 0.32, 0.62, 0.055, 0.2, 0.055, C.metal, 0);
  for (const z of [0.4, 0.84]) basin.box(-3.03, FL, z, 0.04, 0.7, 0.04, C.metal, 0);

  /* ---- laundry: washer, dryer and the vent through the west wall -------- */
  const laundry = P('laundry', { intro: ['fade', 0.9], role: 'inside' });
  const lx = BL + 0.42;
  laundry.box(lx, FL, -2.05, 0.62, 0.86, 0.6, C.white);
  laundry.box(lx, FL + 0.861, -2.05, 0.42, 0.01, 0.42, C.steel, 0);
  const dryer = P('dryer', { intro: ['fade', 0.9], role: 'inside', keys: ['dryer'] });
  dryer.box(lx, FL, -1.38, 0.62, 0.86, 0.6, C.white);
  dryer.with(m4.mul(m4.translation(lx + 0.31, FL + 0.44, -1.38), m4.rotationZ(rad(-90))), (p) => {
    p.frustum(0, 0, 0, 0.22, 0.22, 0.03, 12, C.steel, 0).frustum(0, 0.03, 0, 0.15, 0.15, 0.012, 12, C.glass, -1);
  });
  dryer.box(lx + 0.315, FL + 0.74, -1.38, 0.012, 0.07, 0.5, C.ink, -1);
  for (let i = 0; i < 5; i++) dryer.frustum(BL + 0.06, FL + 0.86 + i * 0.09, -1.38, 0.075, 0.075, 0.07, 8, C.metal, 0);   // vent hose
  const hood = P('ventHood', { intro: ['fade', 1.2], role: 'wall', normal: [-1, 0, 0], keys: ['dryer'] });
  hood.box(X0 - 0.06, FL + 1.18, -1.38, 0.12, 0.2, 0.22, C.steel, 0);

  /* ---- flat-pack bookcase, mid-build ------------------------------------ */
  const kit = P('assembly', { intro: ['fade', 0.9], role: 'inside', keys: ['assembly'] });
  const bz = -2.0, bx = X1 - T - 0.18;
  for (const z of [bz - 0.42, bz + 0.42]) kit.box(bx, FL, z, 0.32, 1.7, 0.04, C.woodNew);
  for (const y of [0.05, 0.62, 1.18]) kit.box(bx, FL + y, bz, 0.32, 0.04, 0.8, C.woodNew, 0);
  kit.with(m4.mul(m4.translation(0.72, FL, -2.0), m4.rotationY(rad(74))), (p) => {
    p.box(0, 0, 0, 1.1, 0.13, 0.46, C.kraft);                                   // the box it came in
    p.line([-0.55, 0.131, 0], [0.55, 0.131, 0], 0);
    p.box(0.1, 0.13, 0.03, 0.78, 0.035, 0.3, C.woodNew, 0);                     // loose shelf
    p.box(-0.1, 0.165, 0.05, 0.24, 0.03, 0.03, C.orange, -1);                   // screwdriver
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

  const gutters = P('gutters', { pivot: [CX, EAVE, CZ], intro: ['drop', 1.3], role: 'roof' });
  gutters.box(CX, EAVE + 0.01, Z1 + OV + 0.075, X1 - X0 + 2 * OV, 0.13, 0.15, C.trim);
  gutters.box(CX, EAVE + 0.01, Z0 - OV - 0.075, X1 - X0 + 2 * OV, 0.13, 0.15, C.trim);

  /* ---- deck -------------------------------------------------------------- */
  const deck = P('deck', { pivot: [0.5, 0, -4.65], intro: ['pop', 1.55] });
  deck.box(0.5, 0, -4.65, 3.7, 0.22, 2.4, C.woodDark);
  for (let i = 0; i < 12; i++) {
    deck.box(0.5, 0.22, -5.9 + 0.104 + i * 0.2083, 3.84, 0.06, 0.195, C.wood, 0);
  }
  for (const [x, z] of [[-1.37, -5.86], [0.5, -5.86], [2.37, -5.86], [2.37, -4.65], [2.37, -3.5]]) deck.box(x, 0.28, z, 0.1, 1.0, 0.1, C.wood);
  deck.box(0.5, 1.2, -5.86, 3.84, 0.06, 0.12, C.wood);
  deck.box(2.37, 1.2, -4.68, 0.12, 0.06, 2.46, C.wood);
  for (let x = -1.18; x < 2.3; x += 0.2) if (Math.abs(x - 0.5) > 0.08) deck.box(x, 0.34, -5.86, 0.04, 0.86, 0.04, C.wood, 0);
  for (let z = -5.66; z < -3.56; z += 0.2) if (Math.abs(z + 4.65) > 0.08) deck.box(2.37, 0.34, z, 0.04, 0.86, 0.04, C.wood, 0);
  deck.box(-1.62, 0, -4.4, 0.44, 0.14, 1.3, C.woodDark);

  /* ---- fence: every run fades when it gets between you and the yard ------ */
  const FH = 1.65;
  const fenceRun = (name, axis, at, a, b, normal, t, ghostable) => {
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
      put(f, c, 0.07, step - 0.014, FH, 0.035, C.fence, 0);
    }
    return f;
  };
  fenceRun('fenceBack', 'z', -6.25, -7.75, 7.75, [0, 0, -1], 1.6, true);
  fenceRun('fenceLeft', 'x', -7.75, -6.25, 0.6, [-1, 0, 0], 1.66, true);
  fenceRun('fenceRight', 'x', 7.75, -6.25, -1.2, [1, 0, 0], 1.72, true);
  fenceRun('fenceRightFront', 'z', -1.2, X1, 7.75, [0, 0, 1], 1.78, false);
  fenceRun('fenceLeftFront', 'z', 0.6, -7.75, X0, [0, 0, 1], 1.84, false);

  /* ---- the work van ------------------------------------------------------- */
  const van = P('van', { pivot: [5.2, 0, 2.2], intro: ['pop', 2.1], keys: ['commercial'] });
  van.box(5.2, 0.34, 1.75, 1.6, 1.42, 2.9, C.white);                            // body
  van.box(5.2, 0.34, 3.6, 1.56, 0.62, 0.8, C.white);                            // hood
  van.box(5.2, 0.96, 3.3, 1.44, 0.62, 0.26, C.glass);                           // windshield
  van.box(5.2, 0.7, 1.75, 1.63, 0.12, 2.9, C.orange, -1);                       // stripe
  for (const x of [4.392, 6.008]) van.box(x, 1.08, 2.78, 0.02, 0.44, 0.6, C.glass, 0);
  for (const x of [4.39, 6.01]) {
    van.line([x, 0.4, 2.35], [x, 1.7, 2.35], 0).line([x, 0.4, 1.2], [x, 1.7, 1.2], 0);
    van.box(x, 1.02, 1.32, 0.03, 0.04, 0.14, C.ink, -1);
  }
  van.box(5.2, 0.3, 4.03, 1.6, 0.14, 0.1, C.ink, 0).box(5.2, 0.3, 0.27, 1.6, 0.14, 0.1, C.ink, 0);
  for (const x of [4.62, 5.78]) van.box(x, 0.62, 4.01, 0.2, 0.14, 0.03, C.lamp, 0);
  for (const z of [0.95, 3.35]) {
    for (const x of [4.46, 5.94]) {
      van.with(m4.mul(m4.translation(x, 0.31, z), m4.rotationZ(rad(90))), (p) => {
        p.frustum(0, -0.1, 0, 0.3, 0.3, 0.2, 12, C.ink, 0).frustum(0, -0.112, 0, 0.14, 0.14, 0.224, 8, C.steel, -1);
      });
    }
  }
  for (const z of [0.7, 2.7]) van.box(5.2, 1.76, z, 1.5, 0.07, 0.06, C.ink, 0);   // roof rack and ladder
  for (const x of [4.95, 5.35]) van.box(x, 1.85, 1.7, 0.05, 0.06, 2.7, C.orange, 0);
  for (let z = 0.5; z < 3; z += 0.3) van.box(5.15, 1.86, z, 0.4, 0.035, 0.035, C.steel, 0);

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
