// Small reusable object builders. Everything is made from simple shapes in code.
// Coordinates are the ones used by the SVG drawings: u = right and back, v = left and back, z = up.
// Three.js equivalent: x = u, y = z, z = -v. The side facing the viewer on the right is the front (v is smallest).
import {
  BufferGeometry, BufferAttribute, InstancedBufferAttribute, ExtrudeGeometry, ShapeGeometry, Shape, Path,
  Mesh, InstancedMesh, Group, Matrix4, Vector3
} from './vendor/three.min.js';
import { tone } from './materials.js';

const V = new Vector3(), M = new Matrix4();
const shapes = new Map(); // geometry data shared between objects
const cached = (k, make) => { if (!shapes.has(k)) shapes.set(k, make()); return shapes.get(k); };
export const clearShapes = () => shapes.clear();

/* ---------- shape data: { p: positions, n: normals, e: edge amount } as plain triangles ---------- */
function boxData(w, h, d, r) {
  r = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
  const H = [w / 2, h / 2, d / 2], p = [], n = [], e = [];
  const st = i => [-H[i], -(H[i] - r), H[i] - r, H[i]];
  const vert = c => {
    const q = c.map((x, i) => Math.max(-(H[i] - r), Math.min(H[i] - r, x))), k = c.map((x, i) => x - q[i]), l = Math.hypot(...k);
    k.forEach((x, i) => { n.push(x / l); p.push(q[i] + x / l * r); });
    e.push(k.filter(x => Math.abs(x) > 1e-6).length > 1 ? 1 : 0);
  };
  [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [2, 0, 1, 1], [2, 0, 1, -1]].forEach(([ax, a, b, s]) => {
    const A = st(a), B = st(b);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const at = (x, y) => { const c = []; c[ax] = s * H[ax]; c[a] = A[x]; c[b] = B[y]; return c; };
      const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
      (s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).forEach(k => vert(q[k]));
    }
  });
  return { p, n, e };
}
// Turned shape from a list of [radius, height, normal r, normal y, edge]
function latheData(prof, seg) {
  const p = [], n = [], e = [];
  for (let i = 0; i < seg; i++) {
    const a = i / seg * Math.PI * 2, b = (i + 1) / seg * Math.PI * 2;
    const at = (q, t) => { p.push(Math.sin(t) * q[0], q[1], Math.cos(t) * q[0]); n.push(Math.sin(t) * q[2], q[3], Math.cos(t) * q[2]); e.push(q[4]); };
    for (let j = 0; j < prof.length - 1; j++) { const s = prof[j], t = prof[j + 1]; at(s, a); at(t, a); at(t, b); at(s, a); at(t, b); at(s, b); }
  }
  return { p, n, e };
}
const cylData = (r1, r2, h, seg) => {
  const k = Math.min(1.2, r2 / 3 || .4, h / 3);
  return latheData([[0, h, 0, 1, 0], [r2 - k, h, 0, 1, 0], [r2 - k * .3, h - k * .3, .7, .7, 1], [r2, h - k, 1, 0, 0], [r1, 0, 1, 0, 0]], seg);
};
const ballData = (r, seg) => latheData(Array.from({ length: seg / 2 + 1 }, (_, i) => { const a = i / (seg / 2) * Math.PI; return [Math.sin(a) * r, Math.cos(a) * r, Math.sin(a), Math.cos(a), 0]; }), seg);
function fromGeo(g, edges) {
  const q = g.index ? g.toNonIndexed() : g, p = Array.from(q.attributes.position.array), n = Array.from(q.attributes.normal.array), e = [];
  for (let i = 0; i < n.length; i += 3) { const z = Math.abs(n[i + 2]); e.push(edges && z > .2 && z < .95 ? 1 : 0); }
  return { p, n, e };
}
const extrudeData = (shape, depth, bevel = 1) => fromGeo(new ExtrudeGeometry(shape, {
  depth: Math.max(.01, depth - bevel * 2), bevelEnabled: bevel > 0, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 10
}).translate(0, 0, bevel), true);

/* ---------- 2D outlines ---------- */
export const roundRect = (x, y, w, h, r) => {
  const s = new Shape(); r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
};
export const disc = (x, y, r) => { const s = new Shape(); s.absarc(x, y, r, 0, Math.PI * 2); return s; };
export const hoop = (x, y, r, w) => { const s = disc(x, y, r + w / 2), h = new Path(); h.absarc(x, y, r - w / 2, 0, Math.PI * 2, true); s.holes.push(h); return s; };
export const poly = pts => { const s = new Shape(); pts.forEach((q, i) => (i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1]))); return s; };
export const shieldShape = (w, h) => {
  const x = w / 60, y = h / 76, s = new Shape(), P = (a, b) => [(a - 30) * x, (76 - b) * y];
  s.moveTo(...P(30, 0)); s.lineTo(...P(60, 11)); s.lineTo(...P(60, 34)); s.bezierCurveTo(...P(60, 56), ...P(45, 67), ...P(30, 76));
  s.bezierCurveTo(...P(15, 67), ...P(0, 56), ...P(0, 34)); s.lineTo(...P(0, 11)); s.lineTo(...P(30, 0));
  return s;
};
export const gearShape = (ro, ri, teeth, hole) => {
  const pts = []; for (let i = 0; i < teeth; i++) { const a = i / teeth * Math.PI * 2; [[-.16, ro], [.16, ro], [.3, ri], [Math.PI * 2 / teeth - .3, ri]].forEach(([o, r]) => pts.push([Math.cos(a + o) * r, Math.sin(a + o) * r])); }
  const s = poly(pts), h = new Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(h); return s;
};
export const cloudShape = k => {
  const s = new Shape(), P = (x, y) => [x * k, (14 - y) * k];
  s.moveTo(...P(-34, 14)); s.bezierCurveTo(...P(-50, 14), ...P(-52, -10), ...P(-36, -14)); s.bezierCurveTo(...P(-34, -32), ...P(-10, -36), ...P(0, -24));
  s.bezierCurveTo(...P(10, -42), ...P(36, -38), ...P(38, -14)); s.bezierCurveTo(...P(54, -12), ...P(52, 14), ...P(34, 14)); s.lineTo(...P(-34, 14));
  return s;
};

/* ---------- Part: one object, made of any number of shapes, drawn as a single mesh ---------- */
export class Part {
  constructor(kit) { this.kit = kit; this.p = []; this.n = []; this.t = []; this.e = []; this.hulls = []; this.group = new Group(); this.lights = []; this.keyList = []; }
  // Adds shape data, placed by a matrix. Also keeps the corner points, so labels can stay clear of the shape.
  put(data, colour, m, solid = true) {
    const c = tone(colour), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], { p, n, e } = data;
    for (let i = 0; i < p.length; i += 3) {
      for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[i + k]); hi[k] = Math.max(hi[k], p[i + k]); }
      V.set(p[i], p[i + 1], p[i + 2]).applyMatrix4(m); this.p.push(V.x, V.y, V.z);
      V.set(n[i], n[i + 1], n[i + 2]).transformDirection(m); this.n.push(V.x, V.y, V.z);
      this.t.push(c); this.e.push(e[i / 3]);
    }
    if (solid) this.hulls.push(corners(lo, hi, m));
    return this;
  }
  // Rounded box: u, v, z = lowest corner
  box(u, v, w, d, h, z, colour, r = 1.3) {
    return this.put(cached(['b', w, h, d, r].join(), () => boxData(w, h, d, r)), colour, new Matrix4().makeTranslation(u + w / 2, z + h / 2, -(v + d / 2)));
  }
  cylinder(u, v, z, r, h, colour, r2 = r, seg = 28) { return this.put(cached(['c', r, r2, h, seg].join(), () => cylData(r, r2, h, seg)), colour, new Matrix4().makeTranslation(u, z, -v)); }
  ball(u, v, z, r, colour) { return this.put(cached('s' + r, () => ballData(r, 16)), colour, new Matrix4().makeTranslation(u, z, -v)); }
  // Solid cut-out standing upright. turn: 0 = parallel to the front, -45 = facing the viewer
  cut(shape, depth, u, v, z, colour, turn = 0, bevel = 1) { return this.put(extrudeData(shape, depth, bevel), colour, stand(u, v, z, turn)); }
  // Flat drawing on an upright surface
  draw(shape, colour, m) { return this.put(fromGeo(new ShapeGeometry(shape, 10)), colour, m, false); }
  // Screen or card face. fn receives helpers that use 0 to 100 across and down, like the SVG drawings.
  face(u, v, w, h, z, fn) {
    let lift = .35;
    const X = x => w * x / 100, Y = y => h * (1 - y / 100), at = () => new Matrix4().makeTranslation(u, z, -v + (lift += .06));
    const P = q => [X(q[0]), Y(q[1])], self = this;
    fn({
      rect: (x, y, a, b, r, c) => self.draw(roundRect(X(x), Y(y + b), X(a), h * b / 100, Math.min(w, h) * r / 100), c, at()),
      dot: (x, y, r, c) => self.draw(disc(X(x), Y(y), Math.min(w, h) * r / 100), c, at()),
      ring: (x, y, r, t, c) => self.draw(hoop(X(x), Y(y), Math.min(w, h) * r / 100, t), c, at()),
      area: (pts, c) => self.draw(poly(pts.map(P)), c, at()),
      line: (pts, t, c) => { const m = at(); lineShapes(pts.map(P), t).forEach(s => self.draw(s, c, m)); },
      person: (x, y, k, c) => { const q = Math.min(w, h) / 100 * k; self.draw(disc(X(x), Y(y), 11 * q), c, at()); const s = new Shape(); s.absellipse(X(x), Y(y) - 27 * q, 18 * q, 14 * q, 0, Math.PI); self.draw(s, c, at()); }
    });
    return this;
  }
  light(u, v, z, r, colour, phase) { this.lights.push([u, v, z, r, colour, phase]); return this; }
  key(u, v, z, w, d) { this.keyList.push([u, v, z, w, d]); return this; }
  // Ends the object: one mesh, plus instanced lights and keys
  done() {
    const g = this.group, k = this.kit;
    if (this.p.length) { const m = new Mesh(solidGeometry(this), k.solid); m.renderOrder = 3; g.add(m); }
    if (this.lights.length) {
      const geo = cachedLight(), m = new InstancedMesh(geo.clone(), k.led, this.lights.length);
      this.lights.forEach(([u, v, z, r], i) => m.setMatrixAt(i, M.makeScale(r, r, 1).setPosition(u, z, -v + .5)));
      m.geometry.setAttribute('iTone', new InstancedBufferAttribute(new Float32Array(this.lights.map(l => tone(l[4]))), 1));
      m.geometry.setAttribute('iPhase', new InstancedBufferAttribute(new Float32Array(this.lights.map(l => l[5])), 1));
      m.frustumCulled = false; m.renderOrder = 4; g.add(m);
    }
    if (this.keyList.length) g.add(instanced(k, 'fMist', this.keyList.map(([u, v, z, w, d]) => [u, v, z, w, d, 1.4])));
    g.userData.hulls = this.hulls;
    this.p = this.n = this.t = this.e = this.lights = this.keyList = null;
    return g;
  }
}
const cachedLight = () => cached('light', () => { const g = new BufferGeometry(), p = []; for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI, b = (i + 1) / 6 * Math.PI; p.push(0, 0, 0, Math.cos(a), Math.sin(a), 0, Math.cos(b), Math.sin(b), 0); } g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); return g; });
function solidGeometry(o) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(o.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(o.n), 3));
  g.setAttribute('aTone', new BufferAttribute(new Float32Array(o.t), 1)); g.setAttribute('aEdge', new BufferAttribute(new Float32Array(o.e), 1));
  return g;
}
const corners = (lo, hi, m) => { const r = []; for (let i = 0; i < 8; i++) r.push(new Vector3(i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]).applyMatrix4(m)); return r; };
export const stand = (u, v, z, turn = 0) => new Matrix4().makeRotationY(turn * Math.PI / 180).setPosition(u, z, -v);
// Thick line as rectangles with round joints
function lineShapes(pts, t) {
  const out = pts.map(q => disc(q[0], q[1], t / 2));
  for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = -(b[1] - a[1]) / l * t / 2, y = (b[0] - a[0]) / l * t / 2; out.push(poly([[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]])); }
  return out;
}

/* ---------- repeated boxes (cubes, windows, keys) as one instanced mesh: [u, v, z, w, d, h] ---------- */
export function instanced(kit, colour, list, material = kit.solid) {
  const o = { ...boxData(1, 1, 1, .06), t: null }; o.t = o.p.filter((_, i) => i % 3 === 0).map(() => tone(colour));
  const m = new InstancedMesh(solidGeometry(o), material, list.length), hulls = [];
  list.forEach(([u, v, z, w, d, h], i) => { M.makeScale(w, h, d).setPosition(u + w / 2, z + h / 2, -(v + d / 2)); m.setMatrixAt(i, M); hulls.push(corners([-.5, -.5, -.5], [.5, .5, .5], M)); });
  m.frustumCulled = false; m.renderOrder = 3; m.userData.hulls = hulls;
  return m;
}

/* ---------- ground details ---------- */
const quads = (list, name, size) => {
  const g = new BufferGeometry(), p = [], a = [];
  list.forEach(q => [0, 1, 2, 0, 2, 3].forEach(i => { p.push(q.at[i][0], q.z, -q.at[i][1]); a.push(...q.a[i]); }));
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute(name, new BufferAttribute(new Float32Array(a), size)); return g;
};
export function paths(kit, lines, z = .7) {
  const list = [], W = 3;
  lines.forEach((pts, n) => {
    let len = n * 11;
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / l * W, y = (b[1] - a[1]) / l * W;
      list.push({ z, at: [[a[0] + y, a[1] - x], [b[0] + y, b[1] - x], [b[0] - y, b[1] + x], [a[0] - y, a[1] + x]], a: [[len, -W], [len + l, -W], [len + l, W], [len, W]] });
      len += l;
    }
  });
  const m = new Mesh(quads(list, 'aAlong', 2), kit.path); m.renderOrder = 2; return m;
}
// Soft shadows under objects: [u, v, w, d, z, strength, softness]
export function shadows(kit, list) {
  const g = new BufferGeometry(), p = [], b = [], s = [];
  list.forEach(([u, v, w, d, z = .4, k = .2, soft = 10]) => {
    const cu = u + w / 2, cv = v + d / 2, W = w / 2 + soft, D = d / 2 + soft;
    [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => { p.push(cu + x * W, z, -(cv + y * D)); b.push(x * W, y * D, w / 2, d / 2); s.push(soft, k); });
  });
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('aBox', new BufferAttribute(new Float32Array(b), 4)); g.setAttribute('aSoft', new BufferAttribute(new Float32Array(s), 2));
  const m = new Mesh(g, kit.shade); m.renderOrder = 1; m.userData.shadow = true; return m;
}
export function ring(kit, u, v, z, r, { speed = 0, count = 1, width = .02, upright = false } = {}) {
  const m = new Mesh(quads([{ z: 0, at: [[-r, -r], [r, -r], [r, r], [-r, r]], a: [[-1, -1], [1, -1], [1, 1], [-1, 1]] }], 'aAlong', 2), kit.ring(speed, count, width));
  m.position.set(u, z, -v); if (upright) { m.rotation.order = 'YXZ'; m.rotation.set(Math.PI / 2, -Math.PI / 4, 0); } m.renderOrder = 2; return m;
}
export { extrudeData };
