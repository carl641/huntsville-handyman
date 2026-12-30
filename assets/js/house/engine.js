/*
 * engine.js — a tiny WebGL2 renderer built for one look: an inked technical
 * illustration you can turn around. Flat-shaded solids, constant-width ink
 * outlines, one sun, and cast shadows drawn as pen hatching.
 *
 * No dependencies. The scene itself lives in scene.js; the page glue in figure.js.
 */

/* ------------------------------------------------------------------ math */

export const m4 = {
  identity() {
    const m = new Float32Array(16);
    m[0] = m[5] = m[10] = m[15] = 1;
    return m;
  },
  // returns a * b (column-major, so b is applied first)
  mul(a, b) {
    const o = new Float32Array(16);
    for (let i = 0; i < 4; i++) {
      const b0 = b[i * 4], b1 = b[i * 4 + 1], b2 = b[i * 4 + 2], b3 = b[i * 4 + 3];
      o[i * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
      o[i * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
      o[i * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      o[i * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return o;
  },
  translation(x, y, z) {
    const m = m4.identity();
    m[12] = x; m[13] = y; m[14] = z;
    return m;
  },
  scaling(x, y, z) {
    const m = m4.identity();
    m[0] = x; m[5] = y; m[10] = z;
    return m;
  },
  rotationX(a) {
    const m = m4.identity(), c = Math.cos(a), s = Math.sin(a);
    m[5] = c; m[6] = s; m[9] = -s; m[10] = c;
    return m;
  },
  rotationY(a) {
    const m = m4.identity(), c = Math.cos(a), s = Math.sin(a);
    m[0] = c; m[2] = -s; m[8] = s; m[10] = c;
    return m;
  },
  rotationZ(a) {
    const m = m4.identity(), c = Math.cos(a), s = Math.sin(a);
    m[0] = c; m[1] = s; m[4] = -s; m[5] = c;
    return m;
  },
  ortho(l, r, b, t, n, f) {
    const m = new Float32Array(16);
    m[0] = 2 / (r - l); m[5] = 2 / (t - b); m[10] = -2 / (f - n);
    m[12] = -(r + l) / (r - l); m[13] = -(t + b) / (t - b); m[14] = -(f + n) / (f - n);
    m[15] = 1;
    return m;
  },
  lookAt(e, c, u) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
    let l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx;
    l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * e[0] + xy * e[1] + xz * e[2]),
      -(yx * e[0] + yy * e[1] + yz * e[2]),
      -(zx * e[0] + zy * e[1] + zz * e[2]), 1,
    ]);
  },
  point(m, p) {
    const x = p[0], y = p[1], z = p[2];
    return [
      m[0] * x + m[4] * y + m[8] * z + m[12],
      m[1] * x + m[5] * y + m[9] * z + m[13],
      m[2] * x + m[6] * y + m[10] * z + m[14],
    ];
  },
  dir(m, d) {
    const x = d[0], y = d[1], z = d[2];
    return [
      m[0] * x + m[4] * y + m[8] * z,
      m[1] * x + m[5] * y + m[9] * z,
      m[2] * x + m[6] * y + m[10] * z,
    ];
  },
};

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const hexToRgb = (hex) => [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];

/* ------------------------------------------------------------ geometry */

/**
 * A Part is a rigid chunk of the model: its solids are merged into one draw
 * call, and it can move, fade to a "phantom" outline, or glow as a unit.
 */
export class Part {
  constructor(name, opts = {}) {
    this.name = name;
    this.tris = [];        // x,y,z, nx,ny,nz, r,g,b per vertex
    this.lines = [];       // ax,ay,az, bx,by,bz, weight per segment
    this.xf = null;        // optional transform applied to new geometry
    this.shadow = opts.shadow !== false;
    this.catcher = !!opts.catcher;   // draws only the shadow it receives
    this.pivot = opts.pivot || [0, 0, 0];
    // live state, written by the scene every frame
    this.offset = [0, 0, 0];
    this.scale = [1, 1, 1];
    this.spin = 0;
    this.opacity = 1;
    this.lineOpacity = 1;
    this.fine = 1;         // 0 hides the fine detail lines (used when a part goes phantom)
    this.glow = 0;
    this.visible = true;
    this.matrix = m4.identity();
  }

  /** Apply a transform to everything added inside fn. */
  with(matrix, fn) {
    const prev = this.xf;
    this.xf = prev ? m4.mul(prev, matrix) : matrix;
    fn(this);
    this.xf = prev;
    return this;
  }

  _p(p) { return this.xf ? m4.point(this.xf, p) : p; }

  _tri(a, b, c, rgb) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    this.tris.push(
      a[0], a[1], a[2], nx, ny, nz, rgb[0], rgb[1], rgb[2],
      b[0], b[1], b[2], nx, ny, nz, rgb[0], rgb[1], rgb[2],
      c[0], c[1], c[2], nx, ny, nz, rgb[0], rgb[1], rgb[2],
    );
  }

  /** Planar polygon, counter-clockwise when seen from outside. */
  poly(points, color) {
    const rgb = hexToRgb(color);
    const p = points.map((q) => this._p(q));
    for (let i = 1; i < p.length - 1; i++) this._tri(p[0], p[i], p[i + 1], rgb);
    return this;
  }

  line(a, b, weight = 1) {
    const p = this._p(a), q = this._p(b);
    this.lines.push(p[0], p[1], p[2], q[0], q[1], q[2], weight);
    return this;
  }

  /**
   * Box sitting on y0, centred on (x, z). `w` is the outline weight:
   * 1 = always inked, 0 = fine detail that fades when the model is small,
   * -1 = no outline at all.
   */
  box(x, y0, z, sx, sy, sz, color, w = 1) {
    const x0 = x - sx / 2, x1 = x + sx / 2, y1 = y0 + sy, z0 = z - sz / 2, z1 = z + sz / 2;
    const c = [
      [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
      [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
    ];
    this.poly([c[7], c[6], c[5], c[4]], color);   // top
    this.poly([c[0], c[1], c[2], c[3]], color);   // bottom
    this.poly([c[3], c[2], c[6], c[7]], color);   // +z
    this.poly([c[1], c[0], c[4], c[5]], color);   // -z
    this.poly([c[2], c[1], c[5], c[6]], color);   // +x
    this.poly([c[0], c[3], c[7], c[4]], color);   // -x
    if (w >= 0) {
      const e = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
      for (const [a, b] of e) this.line(c[a], c[b], w);
    }
    return this;
  }

  /**
   * N-sided frustum on y0: r1 = r0 gives a prism, r1 = 0 a cone.
   * Used for trunks, foliage, wheels, cans and the like.
   */
  frustum(x, y0, z, r0, r1, h, sides, color, w = 1, twist = 0) {
    const ring = (r, y) => {
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const a = twist + (i / sides) * Math.PI * 2;
        pts.push([x + Math.cos(a) * r, y, z + Math.sin(a) * r]);
      }
      return pts;
    };
    const bot = ring(r0, y0), top = r1 > 0 ? ring(r1, y0 + h) : null;
    const apex = [x, y0 + h, z];
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides;
      if (top) this.poly([bot[i], top[i], top[j], bot[j]], color);
      else this.poly([bot[i], apex, bot[j]], color);
      if (w >= 0) {
        this.line(bot[i], bot[j], w);
        this.line(bot[i], top ? top[i] : apex, w);
        if (top) this.line(top[i], top[j], w);
      }
    }
    this.poly(bot, color);
    if (top) this.poly(top.slice().reverse(), color);
    return this;
  }

  /**
   * Extrude a convex outline drawn in the z–y plane along x (from x0 to x1).
   * Points are [z, y], listed clockwise when sketched with z to the right and y up.
   */
  extrude(outline, x0, x1, color, w = 1) {
    const a = outline.map(([z, y]) => [x0, y, z]);
    const b = outline.map(([z, y]) => [x1, y, z]);
    const n = outline.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      this.poly([a[i], a[j], b[j], b[i]], color);
      if (w >= 0) {
        this.line(a[i], a[j], w);
        this.line(b[i], b[j], w);
        this.line(a[i], b[i], w);
      }
    }
    this.poly(b, color);
    this.poly(a.slice().reverse(), color);
    return this;
  }
}

/* ------------------------------------------------------------- shaders */

const VS_FACE = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec3 aCol;
uniform mat4 uModel, uViewProj, uLightVP;
uniform float uNormalBias;
out vec3 vN, vCol, vShadow, vWorld;
void main() {
  vec4 w = uModel * vec4(aPos, 1.0);
  vec3 n = normalize(mat3(uModel) * aNrm);
  vN = n; vCol = aCol; vWorld = w.xyz;
  vec4 s = uLightVP * vec4(w.xyz + n * uNormalBias, 1.0);
  vShadow = s.xyz * 0.5 + 0.5;
  gl_Position = uViewProj * w;
}`;

const FS_FACE = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 vN, vCol, vShadow, vWorld;
uniform sampler2DShadow uShadowMap;
uniform vec3 uLightDir, uSky, uGround, uSun, uInk, uGlowCol;
uniform float uOpacity, uGlow, uTexel, uHatchFreq, uHatchAmt, uShade, uCatcher, uCatchR;
out vec4 o;
float shadowAt(vec3 c) {
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float s = 0.0;
  for (int x = -1; x <= 1; x++)
    for (int y = -1; y <= 1; y++)
      s += texture(uShadowMap, vec3(c.xy + vec2(float(x), float(y)) * uTexel * 1.25, c.z - 0.0012));
  return s / 9.0;
}
float hatch(vec3 p) {
  float t = dot(p, vec3(0.74, 0.42, 0.52)) * uHatchFreq;
  float fw = fwidth(t);
  float w = fw * 0.9;
  float d = abs(fract(t) - 0.5);
  float h = 1.0 - smoothstep(0.12 - w, 0.12 + w, d);
  return mix(h, 0.24, smoothstep(0.3, 0.55, fw));   // too fine to draw: use the average tone
}
void main() {
  vec3 n = normalize(vN);
  float ndl = max(dot(n, uLightDir), 0.0);
  float sh = shadowAt(vShadow);
  if (uCatcher > 0.5) {
    float fade = 1.0 - smoothstep(uCatchR * 0.72, uCatchR, length(vWorld.xz));
    float a = (1.0 - sh) * fade;
    o = vec4(uInk, a * (0.10 + 0.20 * hatch(vWorld)));
    return;
  }
  float shaded = (1.0 - sh) * smoothstep(0.02, 0.2, ndl);
  vec3 amb = mix(uGround, uSky, n.y * 0.5 + 0.5);
  vec3 c = vCol * (amb + uSun * ndl * mix(1.0, sh, uShade));
  c = mix(c, uInk, shaded * hatch(vWorld) * uHatchAmt);
  c = mix(c, uGlowCol, uGlow);
  o = vec4(c, uOpacity);
}`;

const VS_DEPTH = `#version 300 es
layout(location=0) in vec3 aPos;
uniform mat4 uModel, uLightVP;
void main() { gl_Position = uLightVP * uModel * vec4(aPos, 1.0); }`;

const FS_DEPTH = `#version 300 es
precision mediump float;
void main() {}`;

const VS_LINE = `#version 300 es
layout(location=0) in vec2 aQuad;
layout(location=1) in vec3 aA;
layout(location=2) in vec3 aB;
layout(location=3) in float aW;
uniform mat4 uModel, uViewProj;
uniform vec2 uViewport;
uniform float uWidth, uDetail, uFine;
out float vAlpha;
void main() {
  vec4 a = uViewProj * uModel * vec4(aA, 1.0);
  vec4 b = uViewProj * uModel * vec4(aB, 1.0);
  vec2 sa = a.xy * uViewport * 0.5, sb = b.xy * uViewport * 0.5;
  vec2 d = sb - sa;
  float len = length(d);
  vec2 dir = len > 1e-4 ? d / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec4 p = mix(a, b, aQuad.x);
  float wpx = uWidth * mix(0.72, 1.0, aW);
  vec2 off = (nrm * aQuad.y + dir * (aQuad.x * 2.0 - 1.0)) * wpx * 0.5;
  p.xy += off / (uViewport * 0.5);
  p.z -= 0.00035;
  vAlpha = mix(uDetail * uFine, 1.0, aW);
  gl_Position = p;
}`;

const FS_LINE = `#version 300 es
precision mediump float;
in float vAlpha;
uniform vec3 uInk;
uniform float uOpacity;
out vec4 o;
void main() { o = vec4(uInk, uOpacity * vAlpha); }`;

/* ------------------------------------------------------------ renderer */

function compile(gl, vs, fs) {
  const mk = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader error');
    return s;
  };
  const p = gl.createProgram();
  gl.attachShader(p, mk(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link error');
  const u = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(p, i);
    u[info.name] = gl.getUniformLocation(p, info.name);
  }
  return { p, u };
}

export class Renderer {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{parts: Part[], radius: number, center: number[], look: object}} scene
   */
  constructor(canvas, scene) {
    this.canvas = canvas;
    this.scene = scene;
    this.look = Object.assign({
      sky: [0.74, 0.75, 0.77], ground: [0.69, 0.70, 0.73], sun: [0.44, 0.41, 0.36],
      ink: [0.082, 0.098, 0.118], glow: [1.0, 0.357, 0.078],
      lineWidth: 1.15, hatch: 0.55, shade: 0.55, hatchPx: 5.5,
    }, scene.look || {});
    this.gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!this.gl) throw new Error('WebGL2 unavailable');
    this.w = 1; this.h = 1; this.dpr = 1;
    this.viewProj = m4.identity();
    this.lost = false;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this._init(); if (this.onRestore) this.onRestore(); });
    this._init();
  }

  _init() {
    const gl = this.gl;
    this.face = compile(gl, VS_FACE, FS_FACE);
    this.depth = compile(gl, VS_DEPTH, FS_DEPTH);
    this.line = compile(gl, VS_LINE, FS_LINE);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 1, -1, 0, 1, 1, 1]), gl.STATIC_DRAW);

    for (const part of this.scene.parts) {
      const t = new Float32Array(part.tris);
      part.count = t.length / 9;
      part.vao = gl.createVertexArray();
      gl.bindVertexArray(part.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, t, gl.STATIC_DRAW);
      for (let i = 0; i < 3; i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12);
      }

      const l = new Float32Array(part.lines);
      part.lineCount = l.length / 7;
      part.lineVao = gl.createVertexArray();
      gl.bindVertexArray(part.lineVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, l, gl.STATIC_DRAW);
      const spec = [[1, 3, 0], [2, 3, 12], [3, 1, 24]];
      for (const [loc, size, off] of spec) {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 28, off);
        gl.vertexAttribDivisor(loc, 1);
      }
    }
    gl.bindVertexArray(null);

    // shadow map
    const size = this.shadowSize = Math.min(2048, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    this.shadowTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    this.shadowFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shadowTex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  resize(cssW, cssH, dpr) {
    this.dpr = dpr;
    this.cssW = cssW; this.cssH = cssH;
    this.w = Math.max(1, Math.round(cssW * dpr));
    this.h = Math.max(1, Math.round(cssH * dpr));
    if (this.canvas.width !== this.w || this.canvas.height !== this.h) {
      this.canvas.width = this.w;
      this.canvas.height = this.h;
    }
  }

  /** World position → CSS pixels inside the canvas (uses the last rendered camera). */
  project(p) {
    const m = this.viewProj;
    const x = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12];
    const y = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13];
    return [(x * 0.5 + 0.5) * this.cssW, (1 - (y * 0.5 + 0.5)) * this.cssH];
  }

  /**
   * @param {{az:number, el:number, target:number[], ppu:number}} cam
   *   az/el in radians, ppu = CSS pixels per world unit.
   */
  render(cam) {
    if (this.lost) return;
    const gl = this.gl, L = this.look, S = this.scene;
    const ca = Math.cos(cam.az), sa = Math.sin(cam.az), ce = Math.cos(cam.el), se = Math.sin(cam.el);
    const D = 60;
    const eye = [cam.target[0] + sa * ce * D, cam.target[1] + se * D, cam.target[2] + ca * ce * D];
    const view = m4.lookAt(eye, cam.target, [0, 1, 0]);
    const hw = this.cssW / 2 / cam.ppu, hh = this.cssH / 2 / cam.ppu;
    this.viewProj = m4.mul(m4.ortho(-hw, hw, -hh, hh, 0.1, D * 2), view);
    this.camDir = [sa * ce, se, ca * ce];

    // The sun rides with the camera's heading, so the lit side always faces the viewer.
    const l0 = [-0.6, 1.0, 0.38];
    let lx = l0[0] * ca + l0[2] * sa, ly = l0[1], lz = -l0[0] * sa + l0[2] * ca;
    const ll = Math.hypot(lx, ly, lz); lx /= ll; ly /= ll; lz /= ll;
    const R = S.radius, c = S.center;
    const lightVP = m4.mul(
      m4.ortho(-R, R, -R, R, 1, R * 4),
      m4.lookAt([c[0] + lx * R * 2, c[1] + ly * R * 2, c[2] + lz * R * 2], c, [0, 1, 0]),
    );

    for (const part of S.parts) {
      const pv = part.pivot, o = part.offset, s = part.scale;
      let m = m4.translation(o[0] + pv[0], o[1] + pv[1], o[2] + pv[2]);
      if (part.spin) m = m4.mul(m, m4.rotationY(part.spin));
      if (s[0] !== 1 || s[1] !== 1 || s[2] !== 1) m = m4.mul(m, m4.scaling(s[0], s[1], s[2]));
      part.matrix = m4.mul(m, m4.translation(-pv[0], -pv[1], -pv[2]));
    }
    const live = S.parts.filter((p) => p.visible && (p.opacity > 0.003 || p.lineOpacity > 0.01));

    // 1 — shadow map
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
    gl.viewport(0, 0, this.shadowSize, this.shadowSize);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.CULL_FACE);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 2.0);
    gl.useProgram(this.depth.p);
    gl.uniformMatrix4fv(this.depth.u.uLightVP, false, lightVP);
    for (const part of live) {
      if (!part.shadow || part.catcher || part.opacity < 0.5 || !part.count) continue;
      gl.uniformMatrix4fv(this.depth.u.uModel, false, part.matrix);
      gl.bindVertexArray(part.vao);
      gl.drawArrays(gl.TRIANGLES, 0, part.count);
    }

    // 2 — solids
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.w, this.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.polygonOffset(1.0, 1.0);
    const f = this.face;
    gl.useProgram(f.p);
    gl.uniformMatrix4fv(f.u.uViewProj, false, this.viewProj);
    gl.uniformMatrix4fv(f.u.uLightVP, false, lightVP);
    gl.uniform3f(f.u.uLightDir, lx, ly, lz);
    gl.uniform3fv(f.u.uSky, L.sky);
    gl.uniform3fv(f.u.uGround, L.ground);
    gl.uniform3fv(f.u.uSun, L.sun);
    gl.uniform3fv(f.u.uInk, L.ink);
    gl.uniform3fv(f.u.uGlowCol, L.glow);
    gl.uniform1f(f.u.uTexel, 1 / this.shadowSize);
    gl.uniform1f(f.u.uNormalBias, 0.03);
    gl.uniform1f(f.u.uHatchFreq, cam.ppu / L.hatchPx);
    gl.uniform1f(f.u.uHatchAmt, L.hatch);
    gl.uniform1f(f.u.uShade, L.shade);
    gl.uniform1f(f.u.uCatchR, R);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
    gl.uniform1i(f.u.uShadowMap, 0);

    const drawFaces = (part) => {
      gl.uniformMatrix4fv(f.u.uModel, false, part.matrix);
      gl.uniform1f(f.u.uOpacity, part.opacity);
      gl.uniform1f(f.u.uGlow, part.glow);
      gl.uniform1f(f.u.uCatcher, part.catcher ? 1 : 0);
      gl.bindVertexArray(part.vao);
      gl.drawArrays(gl.TRIANGLES, 0, part.count);
    };
    const solid = (p) => p.opacity > 0.995 && !p.catcher;
    for (const part of live) if (solid(part) && part.count) drawFaces(part);

    // 3 — everything see-through: the page shadow, then phantom parts
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    for (const part of live) if (part.catcher && part.count) drawFaces(part);
    for (const part of live) if (!solid(part) && !part.catcher && part.count && part.opacity > 0.003) drawFaces(part);

    // 4 — ink
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.disable(gl.CULL_FACE);
    const ln = this.line;
    gl.useProgram(ln.p);
    gl.uniformMatrix4fv(ln.u.uViewProj, false, this.viewProj);
    gl.uniform2f(ln.u.uViewport, this.w, this.h);
    gl.uniform1f(ln.u.uWidth, L.lineWidth * this.dpr);
    gl.uniform1f(ln.u.uDetail, smoothstep(13, 30, cam.ppu));
    gl.uniform3fv(ln.u.uInk, L.ink);
    for (const part of live) {
      if (!part.lineCount) continue;
      const a = part.lineOpacity;
      if (a < 0.01) continue;
      gl.uniformMatrix4fv(ln.u.uModel, false, part.matrix);
      gl.uniform1f(ln.u.uOpacity, a);
      gl.uniform1f(ln.u.uFine, part.fine);
      gl.bindVertexArray(part.lineVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, part.lineCount);
    }
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(null);
  }
}
