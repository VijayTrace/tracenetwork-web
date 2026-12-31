// The 4-floor building: four stacked platforms. `q` is the camera height in floors (0 = first floor, 3 = fourth).
import { Group } from './vendor/three.min.js';
import { createKit } from './materials.js';
import { Part, instanced, paths, shadows } from './builders.js';
import { OBJECTS } from './objects.js';

export const GAP = 200, HALF = 260;
const LIFT = 190;
const LINES = [[[110, 110], [260, 110], [260, 260]], [[260, 260], [400, 260], [400, 400]], [[260, 260], [140, 260], [140, 380]], [[260, 260], [260, 140], [380, 140]]];
const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

export function createBuilding(data) {
  const root = new Group();
  const floors = data.map((f, i) => {
    const kit = createKit(), g = new Group(), inner = new Group();
    g.add(inner); inner.position.set(-HALF, 0, HALF); root.add(g);
    // platform with its grid (no corner pillars, each layer acts as a standalone floor)
    const p = new Part(kit); p.box(0, 0, 520, 520, 18, -18, 'slab', 2);
    for (let k = 52; k < 520; k += 52) p.box(k - .5, 2, 1, 516, .2, .02, 'fGrid', .01).box(2, k - .5, 516, 1, .2, .02, 'fGrid', .01);
    const base = p.done(); base.children[0].renderOrder = 0; inner.add(base);
    inner.add(paths(kit, f.lines ? LINES.concat(f.lines) : LINES));
    const cubes = instanced(kit, 'white', f.cubes.map(([u, v, s]) => [u, v, .1, s, s, s * .6])); inner.add(cubes);
    const contact = f.cubes.map(([u, v, s]) => [u, v, s, s, .4, .16, 7]), cast = [];
    const objects = f.objects.map(o => {
      const obj = OBJECTS[o.obj](kit); obj.position.set(o.at[0], 0, -o.at[1]); inner.add(obj);
      // footprint on the ground, for the soft shadow
      let a = 1e9, b = -1e9, c = 1e9, d = -1e9, top = 0;
      obj.userData.hulls.forEach(h => h.forEach(q => {
        top = Math.max(top, q.y);
        if (q.y < 14) { a = Math.min(a, q.x); b = Math.max(b, q.x); c = Math.min(c, -q.z); d = Math.max(d, -q.z); }
      }));
      contact.push([o.at[0] + a, o.at[1] + c, b - a, d - c, .4, .24, 9]);
      cast.push([o.at[0] + a + 12, o.at[1] + c - 10, b - a, d - c, .3, .13, 26]);
      return { ...o, group: obj, top, lift: 0, want: 0 };
    });
    const near = shadows(kit, contact), far = shadows(kit, cast); inner.add(near, far);
    return { g, kit, objects, near, far, cubes, moves: objects.map(o => o.group.userData.move).filter(Boolean) };
  });

  let q = 0;
  return {
    root, floors,
    get q() { return q; },
    // Holds each floor still for most of its scroll range, then rises to the next one
    setProgress(s, hideBelow) {
      const f = Math.floor(s); q = f + smooth((s - f - .3) / .4);
      floors.forEach((fl, i) => {
        const d = i - q, up = Math.max(0, d);
        fl.g.position.y = i * GAP + smooth(up) * LIFT;
        const op = d > 0 ? 1 - smooth(up * 1.9) : hideBelow ? 1 - smooth(-d * 1.35) : 1;
        fl.kit.op = op; fl.g.visible = op > .004 && d > -1.6;
      });
      return q;
    },
    // Only the floor in view moves. Hovered objects ease up and back down.
    update(t, k) {
      floors.forEach((fl, i) => {
        if (!fl.g.visible) return;
        if (Math.abs(i - q) < .6) fl.moves.forEach(m => m(t));
        fl.objects.forEach(o => { o.lift += (o.want - o.lift) * k; if (Math.abs(o.want - o.lift) < .01) o.lift = o.want; o.group.position.y = o.lift; });
      });
    },
    // 2 = full, 1 = contact shadows only, 0 = none
    setShadows(level) { floors.forEach(f => { f.near.visible = level > 0; f.far.visible = level > 1; }); },
    dispose() { floors.forEach(f => f.kit.dispose()); }
  };
}
