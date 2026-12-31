// Every object used in the 3D scenes, built around its own centre (0, 0). Sizes match the SVG illustrations.
// A builder may set group.userData.move = function (seconds) for its one moving detail.
import { Group, Vector3 } from './vendor/three.min.js';
import { Part, stand, shieldShape, gearShape, cloudShape, roundRect, disc, hoop, poly, ring, shadows, extrudeData } from './builders.js';

const FACE = -45; // turned towards the viewer
// Hoop bent into an arc, for the headset band and the antennae of access points
const arc = (r, w, a, b) => { const o = [], N = 18; for (let i = 0; i <= N; i++) { const t = a + (b - a) * i / N; o.push([Math.cos(t) * (r + w / 2), Math.sin(t) * (r + w / 2)]); } for (let i = N; i >= 0; i--) { const t = a + (b - a) * i / N; o.push([Math.cos(t) * (r - w / 2), Math.sin(t) * (r - w / 2)]); } return poly(o); };
const plate = (p, w, d, h, colour) => p.box(-w / 2, -d / 2, w, d, h, 0, colour);
const upright = (p, u, v, w, h, z, back) => p.box(u, v, w, 6, h, z, 'white').face(u, v, w, h, z, f => { f.rect(6, 6, 88, 88, 6, back); });


export const OBJECTS = {
  /* ----- floor 1: IT Foundation ----- */
  shield(kit) {
    const p = new Part(kit); plate(p, 80, 80, 16, 'white');
    p.cut(shieldShape(50, 78), 9, 0, 3, 17, 'orange', FACE, 1.6);
    const s = Math.SQRT1_2, m = (off, up) => stand(-s * off, 3 - s * off, 17 + up, FACE);
    p.put(extrudeData(roundRect(-9, 0, 18, 16, 3), 2.4, .6), 'white', m(9, 27), false).put(extrudeData(arc(5.4, 3, 0, Math.PI), 1.8, .4), 'white', m(9, 43), false);
    const g = p.done(); g.add(ring(kit, 0, 0, 16.6, 39, { speed: .28, count: 2, width: .022 })); return g;
  },
  racks(kit) {
    const p = new Part(kit);
    [[-40, 124], [2, 112]].forEach(([u, h], r) => {
      p.box(u, -24, 38, 48, h, 0, 'navy');
      for (let k = 0; k < 7; k++) {
        const z = 12 + k * (h - 20) / 7;
        p.box(u + 13, -24.6, 18, 1, 2.2, z - 1, 'fSteel', .2).light(u + 8, -24.4, z, 2.1, k % 3 ? 'fGreen' : 'fOrange', k * 1.9 + r * 2.3);
      }
    });
    return p.done();
  },
  meeting(kit) {
    const p = new Part(kit); plate(p, 90, 70, 12, 'orange');
    [[-32, 'fSteel'], [4, 'fOrange']].forEach(([u, c]) => p.box(u, 12, 30, 5, 42, 12, 'white').face(u, 12, 30, 42, 12, f => { f.rect(6, 5, 88, 90, 6, 'fDark'); f.person(50, 40, 1.25, c); }));
    return p.done();
  },
  router(kit) {
    const p = new Part(kit); plate(p, 72, 56, 22, 'navy');
    for (let m = 0; m < 6; m++) p.box(-32 + m * 11, -28.5, 6, 1, 5, 7, 'fBlue', .2).light(-29 + m * 11, -28.3, 17, 1.6, 'fGreen', m * 1.7);
    [[-22, 18], [24, 18]].forEach(([u, v]) => p.cylinder(u, v, 21, 1.4, 28, 'navy', 1.4, 10).ball(u, v, 51, 4, 'orange'));
    return p.done();
  },
  monitor(kit) {
    const p = new Part(kit); plate(p, 34, 26, 4, 'white'); p.box(-8, -2, 16, 7, 24, 4, 'white').box(-40, -4, 80, 6, 62, 24, 'white');
    p.face(-40, -4, 80, 62, 24, f => { f.rect(4, 5, 92, 90, 5, 'fDark'); f.ring(30, 52, 27, 1.1, 'fBlue'); f.ring(30, 52, 15, 1.1, 'fBlue'); f.line([[30, 52], [30, 28]], 1.5, 'fOrange'); f.dot(41, 40, 4, 'fOrange'); f.line([[57, 72], [66, 53], [74, 61], [82, 34], [91, 44]], 2, 'fOrange'); });
    return p.done();
  },
  /* ----- floor 2: Cloud & Data ----- */
  audit(kit) {
    const p = new Part(kit); plate(p, 80, 80, 14, 'white');
    p.cut(shieldShape(46, 72), 9, 0, 3, 15, 'navy', FACE, 1.6);
    const s = Math.SQRT1_2, m = off => stand(-s * off, 3 - s * off, 15, FACE);
    p.put(extrudeData(hoop(-3, 42, 10.5, 3.6), 2.4, .6), 'orange', m(9), false);
    p.put(extrudeData(roundRect(-2, -13, 4, 13, 2), 2.4, .6), 'orange', m(9).multiply(stand(4.5, 0, 34.5).multiply(turnZ(40))), false);
    const g = p.done(); g.add(ring(kit, 0, 0, 14.6, 39, { speed: .28, count: 2, width: .022 })); return g;
  },
  checklist(kit) {
    const p = new Part(kit); plate(p, 70, 58, 12, 'white'); upright(p, -28, -3, 56, 74, 12, 'fDark');
    p.face(-28, -3.2, 56, 74, 12, f => { f.rect(30, 10, 40, 8, 4, 'fOrange'); [[35, 42, 'fSky'], [56, 36, 'fSky'], [77, 44, 'fBlue']].forEach(([y, w, c]) => { f.line([[16, y], [22, y + 6], [32, y - 6]], 2.6, 'fGreen'); f.rect(40, y - 3, w, 6, 3, c); }); });
    return p.done();
  },
  laptop(kit) {
    const p = new Part(kit); p.box(-37, -26, 74, 50, 7, 0, 'white').box(-37, 20, 74, 5, 54, 6, 'white');
    p.face(-37, 20, 74, 54, 6, f => { f.rect(4, 5, 92, 88, 5, 'fDark'); [['fOrange', 'fBlue', 'fWhite'], ['fSky', 'fPeach', 'fBlue']].forEach((r, y) => r.forEach((c, x) => f.rect(12 + x * 28, 15 + y * 37, 20, 29, 5, c))); });
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) p.key(-30 + k * 10.2, 10 - r * 8.5, 6.6, 8, 6);
    p.key(-14, -20, 6.4, 28, 11);
    return p.done();
  },
  pulse(kit) {
    const p = new Part(kit); plate(p, 90, 70, 12, 'orange'); p.box(-33, 2, 66, 6, 52, 12, 'white');
    p.face(-33, 2, 66, 52, 12, f => { f.rect(5, 6, 90, 88, 6, 'fDark'); f.line([[12, 58], [28, 58], [38, 32], [50, 76], [62, 44], [72, 58], [88, 58]], 2.8, 'fOrange'); f.dot(20, 22, 4.5, 'fGreen'); f.rect(32, 18, 44, 8, 4, 'fSteel'); });
    return p.done();
  },
  target(kit) {
    const p = new Part(kit); plate(p, 34, 26, 4, 'white'); p.box(-8, -2, 16, 7, 20, 4, 'white').box(-40, -4, 80, 6, 58, 20, 'white');
    p.face(-40, -4, 80, 58, 20, f => { f.rect(4, 5, 92, 90, 5, 'fDark'); f.line([[50, 13], [50, 87]], .8, 'fSteel'); f.line([[14, 50], [86, 50]], .8, 'fSteel'); f.ring(50, 50, 35, 2, 'fBlue'); f.ring(50, 50, 21, 2.2, 'fOrange'); f.dot(50, 50, 8, 'fOrange'); });
    return p.done();
  },
  /* ----- floor 3: AI ----- */
  eye(kit) {
    const p = new Part(kit); plate(p, 80, 80, 14, 'white');
    const s = Math.SQRT1_2, m = off => stand(-s * off, 3 - s * off, 15, FACE), lid = (w, h, y) => { const n = [], N = 14; for (let i = 0; i <= N; i++) n.push([-w + 2 * w * i / N, y + Math.sin(i / N * Math.PI) * h]); for (let i = N - 1; i > 0; i--) n.push([-w + 2 * w * i / N, y - Math.sin(i / N * Math.PI) * h]); return poly(n); };
    p.cut(shieldShape(50, 74), 7, 0, 3, 14, 'orange', FACE, 1.4).cut(shieldShape(44, 67), 9.5, 0, 3, 17, 'navy', FACE, 1.4);
    p.draw(lid(16, 9, 45), 'fOrange', m(9.9)).draw(lid(13, 6.6, 45), 'fDark', m(10.1)).draw(disc(0, 45, 5.6), 'fOrange', m(10.3)).draw(disc(0, 45, 2.2), 'fWhite', m(10.5));
    const g = p.done(); g.add(ring(kit, 0, 0, 14.6, 39, { width: .022 })); return g;
  },
  chip(kit) {
    const p = new Part(kit); plate(p, 68, 60, 10, 'white'); p.box(-24, -20, 48, 40, 14, 12, 'navy');
    for (let k = 0; k < 4; k++) p.box(-19 + k * 11, -25, 3, 6, 2.4, 14, 'orange', .4).box(-29, -15 + k * 9, 6, 3, 2.4, 14, 'orange', .4);
    p.box(-15, -13, 30, 26, 1, 26, 'fDark', .3).box(-10, -9, 20, 18, 9, 26, 'orange');
    bubble(p, 27, 16, 46, 'fOrange', .8);
    return p.done();
  },
  automation(kit) {
    const p = new Part(kit); plate(p, 66, 34, 4, 'white'); p.box(-29, -3, 58, 6, 70, 4, 'white');
    p.face(-29, -3, 58, 70, 4, f => { f.rect(2.5, 2, 95, 96, 2, 'fWhite'); f.rect(12, 12, 52, 9, 3, 'fNavy'); f.rect(12, 29, 76, 7, 3, 'fOrange'); f.rect(12, 43, 66, 7, 3, 'fMist'); f.rect(12, 57, 74, 7, 3, 'fPeach'); f.rect(12, 71, 56, 7, 3, 'fMist'); f.rect(12, 84, 40, 6, 3, 'fMist'); });
    return p.done();
  },
  aiServer(kit) {
    const p = new Part(kit); plate(p, 96, 76, 12, 'orange'); p.box(-24, -25, 48, 50, 74, 12, 'navy');
    for (let k = 0; k < 4; k++) { const z = 24 + k * 16; p.box(-18, -25.7, 36, 1, 2.6, z, 'fOrange', .2).light(-16, -25.4, z + 7.5, 2.2, 'fGreen', k * 1.7).light(-8, -25.4, z + 7.5, 2.2, 'fGreen', k * 1.7 + 2.4); }
    return p.done();
  },
  cloud(kit) {
    const p = new Part(kit); plate(p, 78, 68, 12, 'white'); const g = p.done(), c = cloud(kit, .82, true);
    g.add(shadows(kit, [[-24, -14, 48, 28, 12.6, .3, 9]]), c); g.userData.hulls = g.userData.hulls.concat(shift(c.userData.hulls, 0, 30, 0)); c.position.y = 30;
    g.userData.move = t => { c.position.y = 30 + Math.sin(t * 1.1) * 3; }; return g;
  },
  flask(kit) {
    const p = new Part(kit); plate(p, 60, 56, 12, 'white');
    p.cylinder(0, 0, 12, 21, 11, 'orange', 17).cylinder(0, 0, 22.6, 17.4, 15, 'navy', 7).cylinder(0, 0, 36.8, 6.4, 15, 'navy').cylinder(0, 0, 51, 9, 5, 'white');
    [[-9, 8, 2.8], [4, 5, 2.2], [11, 9, 1.8]].forEach(([x, y, r]) => { const k = 21 - y * .36 + .5, a = Math.asin(x / 21) - Math.PI / 4; p.ball(Math.sin(a) * k, -Math.cos(a) * k, 12 + y, r, 'white'); });
    return p.done();
  },
  /* ----- floor 4: Business Apps ----- */
  analytics(kit) {
    const p = new Part(kit); plate(p, 80, 80, 14, 'white');
    p.box(-14, -24, 15, 15, 24, 14, 'navy').box(4, -24, 15, 15, 42, 14, 'navy').box(22, -24, 15, 15, 58, 14, 'orange');
    const g = p.done(), a = gear(kit, 15, 11, 'orange'), b = gear(kit, 10.5, 7.4, 'navy');
    a.position.set(-26, 31, -14); b.position.set(-7, 47, -32); g.add(a, b, ring(kit, 0, 0, 14.6, 39, { width: .022 }));
    g.userData.hulls = g.userData.hulls.concat(shift(a.userData.hulls, -26, 31, -14), shift(b.userData.hulls, -7, 47, -32));
    g.userData.move = t => { a.children[0].rotation.z = t * .5; b.children[0].rotation.z = -t * .5 - .39; }; return g;
  },
  people(kit) { const p = new Part(kit); plate(p, 70, 58, 12, 'white'); idCard(p, -28, -3, 12); return p.done(); },
  invoice(kit) {
    const p = new Part(kit); plate(p, 66, 30, 4, 'white'); invoice(p, -29, 2, 4);
    [[42, 14, 2], [54, -6, 4], [68, 10, 6]].forEach(([u, v, n]) => coins(p, u, v, n));
    return p.done();
  },
  funnel(kit) { const p = new Part(kit); plate(p, 90, 70, 12, 'orange'); crm(p, -33, 2, 12); return p.done(); },
  headset(kit) { const p = new Part(kit); plate(p, 78, 68, 12, 'white'); headset(p, -11, 6, 14, 1); bubble(p, 24, -10, 44, 'fWhite', .95); return p.done(); }
};

/* ---------- pieces shared by the floors and the smaller scenes ---------- */
function turnZ(deg) { return stand(0, 0, 0).makeRotationZ(deg * Math.PI / 180); }
const shift = (hulls, x, y, z) => hulls.map(h => h.map(q => new Vector3(q.x + x, q.y + y, q.z + z)));
export function crm(p, u, v, z) {
  p.box(u, v, 66, 6, 56, z, 'white').face(u, v, 66, 56, z, f => { f.rect(5, 6, 90, 88, 6, 'fDark'); f.area([[14, 15], [86, 15], [78, 31], [22, 31]], 'fOrange'); f.area([[24, 35], [76, 35], [69, 51], [31, 51]], 'fPeach'); f.area([[33, 55], [67, 55], [61, 71], [39, 71]], 'fBlue'); f.area([[41, 75], [59, 75], [56, 88], [44, 88]], 'fSky'); });
}
export function idCard(p, u, v, z) {
  p.box(u, v, 56, 6, 74, z, 'white').face(u, v, 56, 74, z, f => { f.rect(6, 5, 88, 90, 6, 'fDark'); f.rect(36, 11, 28, 5, 3, 'fSteel'); f.person(33, 34, .95, 'fOrange'); f.person(67, 34, .95, 'fSky'); f.rect(18, 70, 64, 5, 3, 'fSky'); f.rect(18, 81, 44, 5, 3, 'fBlue'); });
}
export function invoice(p, u, v, z) {
  p.box(u, v, 56, 6, 72, z, 'white').face(u, v, 56, 72, z, f => { f.rect(2.5, 2, 95, 96, 2, 'fWhite'); f.rect(10, 10, 80, 16, 3, 'fOrange'); [[38, 62, 'fSlate'], [52, 76, 'fMist'], [66, 54, 'fSlate'], [80, 68, 'fMist']].forEach(([y, w, c]) => f.rect(10, y, w, 7, 3, c)); });
}
export function coins(p, u, v, n, z = 0) { for (let i = 0; i < n; i++) p.cylinder(u, v, z + i * 6, 9.5, 5.6, 'orange', 9.5, 24); }
export function headset(p, u, v, z, k) {
  const s = Math.SQRT1_2, at = (off, up = 0) => stand(u - s * off, v - s * off, z + up, FACE);
  p.put(extrudeData(arc(20 * k, 6 * k, -.05, Math.PI + .05), 7 * k, 1.2), 'navy', at(0, 24 * k));
  [-20, 20].forEach(x => p.put(extrudeData(roundRect((x - 5.5) * k, 3 * k, 11 * k, 23 * k, 5 * k), 13 * k, 1.6), 'orange', at(-3 * k)));
  p.put(extrudeData(arc(17 * k, 2.8 * k, -Math.PI / 2, -.1), 3, .6), 'navy', at(8 * k, 14 * k).multiply(stand(2 * k, 0, 6 * k)), false).ball(u + s * 2 * k - s * 10 * k, v - s * 2 * k - s * 10 * k, z + 3.4 * k, 4 * k, 'orange');
}
function bubble(p, u, v, z, dots, k) {
  const s = roundRect(-20 * k, 0, 40 * k, 25 * k, 9 * k), m = stand(u, v, z, FACE), q = Math.SQRT1_2 * 6.4;
  p.put(extrudeData(s, 6, 1), 'navy', m).put(extrudeData(poly([[-12 * k, 3 * k], [-15 * k, -8 * k], [-3 * k, 2 * k]]), 5, .5), 'navy', m, false);
  [-9, 0, 9].forEach((x, i) => p.draw(disc(x * k, 12.5 * k, 2.7 * k), i === 1 ? 'fWhite' : dots, stand(u - q, v - q, z, FACE)));
}
export function cloud(kit, k, nodes) {
  const p = new Part(kit); p.put(extrudeData(cloudShape(k), 20 * k, 3 * k), 'navy', stand(7 * k, 7 * k, 0, FACE));
  if (nodes) {
    const q = Math.SQRT1_2 * (20 * k + .4) - 7 * k, at = o => stand(-q - o, -q - o, 0, FACE), pts = [[-14, 18], [0, 28], [16, 16]].map(a => a.map(x => x * k));
    [[0, 1], [1, 2]].forEach(([a, b]) => { const [x, y] = [pts[a], pts[b]], l = Math.hypot(y[0] - x[0], y[1] - x[1]), nx = -(y[1] - x[1]) / l, ny = (y[0] - x[0]) / l; p.draw(poly([[x[0] - nx, x[1] - ny], [y[0] - nx, y[1] - ny], [y[0] + nx, y[1] + ny], [x[0] + nx, x[1] + ny]]), 'fSky', at(0)); });
    pts.forEach((a, i) => p.draw(disc(a[0], a[1], 4.3 * k), i === 1 ? 'fWhite' : 'fOrange', at(.3)));
  }
  return p.done();
}
// A gear turns inside a holder that faces the viewer
function gear(kit, ro, ri, colour) {
  const p = new Part(kit); p.put(extrudeData(gearShape(ro, ri, 8, ri * .42), 6, .8), colour, stand(0, 0, 0)); const inner = p.done(), g = new Group();
  g.add(inner); g.rotation.y = -Math.PI / 4; g.updateMatrixWorld(true); g.userData.hulls = inner.userData.hulls.map(h => h.map(q => q.clone().applyMatrix4(g.matrix))); return g;
}
export { FACE, arc, plate, shift };
