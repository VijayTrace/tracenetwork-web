// The five smaller scenes. They reuse the building's objects and materials, and each has one gentle movement.
import { Group } from './vendor/three.min.js';
import { Part, instanced, paths, shadows, ring, shieldShape, roundRect, poly, stand, extrudeData } from './builders.js';
import { FACE, arc, plate, shift, crm, idCard, invoice, coins, headset, cloud } from './objects.js';
import { createKit } from './materials.js';

// Curved arrow for the backup scene
const arrowShape = (r, w, a, b, tip) => {
  const o = [], N = 24, at = (t, k) => o.push([Math.cos(t) * k, Math.sin(t) * k]);
  for (let i = 0; i <= N; i++) at(a + (b - a) * i / N, r + w / 2);
  at(b, r + tip); at(b + .3, r); at(b, r - tip);
  for (let i = N; i >= 0; i--) at(a + (b - a) * i / N, r - w / 2);
  return poly(o);
};

const SCENES = {
  security(kit, g) {
    const p = new Part(kit), s = Math.SQRT1_2, m = (off, up) => stand(-s * off, 4 - s * off, 17 + up, FACE);
    plate(p, 116, 116, 16, 'navy').cut(shieldShape(78, 112), 14, 0, 4, 17, 'orange', FACE, 2.4);
    p.put(extrudeData(roundRect(-14, 0, 28, 24, 4), 4, .9), 'white', m(14, 38), false).put(extrudeData(arc(8.4, 4.6, 0, Math.PI), 3, .6), 'white', m(14, 61), false);
    p.draw(roundRect(-1.8, 7, 3.6, 10, 1.8), 'fOrange', m(18.3, 38));
    const o = p.done();
    g.add(o, shadows(kit, [[-58, -58, 116, 116, -.2, .26, 14]]), ring(kit, 0, 0, 16.8, 56, { speed: .2, count: 3, width: .016 }), ring(kit, 0, 0, -.1, 104, { speed: .2, count: 3, width: .009 }));
    return o.userData.hulls;
  },
  campus(kit, g) {
    const p = new Part(kit), win = [], at = [[-88, -30, 56, 60, 58, 'navy'], [-14, 10, 60, 48, 84, 'white'], [58, -46, 54, 60, 46, 'navy']];
    p.box(-112, -78, 240, 160, 10, -10, 'slab', 2);
    at.forEach(([u, v, w, d, h, c]) => {
      p.box(u, v, w, d, h, 0, c).box(u + w / 2 - 6, v - .8, 12, 1.4, 14, 0, c === 'navy' ? 'fOrange' : 'fNavy', .3);
      for (let z = 20; z < h - 10; z += 15) for (let k = 0; k < 3; k++) {
        win.push([u + 8 + k * (w - 26) / 2, v - .7, z, 10, 1.4, 8], [u - .7, v + 8 + k * (d - 26) / 2, z, 1.4, 10, 8]);
      }
      p.cylinder(u + w / 2, v + d / 2, h, 8, 5, 'orange');
    });
    const o = p.done();
    g.add(o, instanced(kit, 'fBlue', win), shadows(kit, at.map(([u, v, w, d]) => [u + 5, v - 5, w, d, .4, .24, 14])));
    at.forEach(([u, v, w, d, h]) => g.add(ring(kit, u + w / 2, v + d / 2, h + 7, 34, { speed: .3, count: 3, width: .03 })));
    return o.userData.hulls;
  },
  zoho(kit, g) {
    // In a row across the card: invoice and coins, CRM screen, ID card, headset
    const p = new Part(kit);
    p.box(-119, 62, 66, 34, 6, 0, 'white'); invoice(p, -114, 78, 6); coins(p, -40, 66, 3);
    p.box(-46, -30, 92, 72, 12, 0, 'orange'); crm(p, -33, 6, 12);
    p.box(56, -66, 70, 40, 8, 0, 'white'); idCard(p, 63, -48, 8);
    p.box(104, -146, 66, 62, 10, 0, 'white'); headset(p, 137, -112, 12, 1);
    const o = p.done(), c = new Part(kit); coins(c, 0, 0, 1);
    const coin = c.done(); coin.position.set(-40, 24, -66);
    g.add(o, coin, shadows(kit, [[-119, 62, 66, 34, -.2, .2, 12], [-46, -30, 92, 72, -.2, .24, 12], [56, -66, 70, 40, -.2, .2, 12], [104, -146, 66, 62, -.2, .2, 12], [-49, 57, 19, 19, -.2, .2, 7]]));
    g.userData.move = t => { coin.position.y = 26 + Math.sin(t * 1.5) * 5; };
    return o.userData.hulls.concat(shift(coin.userData.hulls, -40, 31, -66));
  },
  backup(kit, g) {
    const p = new Part(kit); plate(p, 110, 100, 10, 'white');
    for (let k = 0; k < 4; k++) {
      p.box(-34, -30, 68, 60, 19, 10 + k * 21, 'navy').box(-6, -30.7, 32, 1.2, 3, 18 + k * 21, 'fSteel', .3);
      for (let i = 0; i < 3; i++) p.light(-27 + i * 7, -30.4, 19.5 + k * 21, 2.1, i ? 'fGreen' : 'fOrange', -1);
    }
    const o = p.done(), c = cloud(kit, 1.05, false), a = new Part(kit); c.position.set(96, 58, 96);
    [.3, .3 + Math.PI].forEach(x => a.put(extrudeData(arrowShape(74, 7, x, x + 2.2, 10), 4, .7), 'orange', stand(0, 0, 0).makeRotationX(-Math.PI / 2)));
    const arrow = a.done(); arrow.position.y = 46;
    const glass = createKit(); glass.op = .62; g.userData.kits = [glass];
    const cubes = instanced(glass, 'glass', [[-118, 70, 14, 34, 34, 34], [-96, 98, 58, 24, 24, 24], [-140, 104, 44, 18, 18, 18]]); cubes.renderOrder = 5;
    g.add(o, c, arrow, cubes, shadows(kit, [[-55, -50, 110, 100, -.2, .24, 14], [-116, 72, 30, 30, -.2, .14, 12], [74, -112, 44, 34, -.2, .16, 14]]));
    g.userData.move = t => { arrow.rotation.y = t * .45; };
    return o.userData.hulls.concat(shift(c.userData.hulls, 96, 58, 96), cubes.userData.hulls, [[[-85, 0], [85, 0], [0, 85], [0, -85]].map(([x, z]) => ({ x, y: 46, z }))]);
  },
  ai(kit, g) {
    const p = new Part(kit), T = [], B = 118;
    p.box(-B, -B, B * 2, B * 2, 14, -14, 'board', 3);
    [-42, -14, 14, 42].forEach((o, i) => {
      const e = o + Math.sign(o) * (i % 3 ? 14 : 30), k = 78 + (i % 2) * 14;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { const f = (a, b) => (x ? [a * x, b] : [b, a * y]); T.push([f(108, e), f(k, e), f(k, o), f(54, o)]); });
    });
    T.forEach(t => {
      t.slice(1).forEach((b, i) => { const a = t[i]; p.box(Math.min(a[0], b[0]) - .9, Math.min(a[1], b[1]) - .9, Math.abs(a[0] - b[0]) + 1.8, Math.abs(a[1] - b[1]) + 1.8, .4, 0, 'fSteel', .1); });
      p.cylinder(t[0][0], t[0][1], 0, 3, 1.4, 'fBlue', 3, 12);
    });
    p.box(-54, -54, 108, 108, 16, 3, 'navy', 2.4).box(-34, -34, 68, 68, 5, 19, 'board', 1.4).box(-18, -18, 36, 36, 13, 24, 'orange', 2);
    const o = p.done(), pins = [];
    for (let i = 0; i < 9; i++) { const c = -46 + i * 11.5; pins.push([c - 2, -61, 3, 4, 8, 3], [c - 2, 53, 3, 4, 8, 3], [-61, c - 2, 3, 8, 4, 3], [53, c - 2, 3, 8, 4, 3]); }
    g.add(o, instanced(kit, 'orange', pins), paths(kit, T, .9));
    return o.userData.hulls;
  }
};

export function createSmall(name, kit) {
  const root = new Group(), hulls = SCENES[name](kit, root);
  return { root, hulls, move: root.userData.move, kits: root.userData.kits || [] };
}
