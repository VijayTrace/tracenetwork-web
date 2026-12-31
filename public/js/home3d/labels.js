// Places the HTML labels over the 3D objects so that they never cover an object, another label or the floor title.
export const isoX = (x, z) => (x + z) * .866, isoY = (x, y, z) => -(y + (x - z) * .5);

// Outline of a set of flat points
function outline(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = list => { const h = []; list.forEach(p => { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (p[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (p[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(p); }); h.pop(); return h; };
  return half(pts).concat(half(pts.slice().reverse()));
}
const bounds = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
export function hits(r, o) { // rectangle [x1, y1, x2, y2] against an outline
  const b = o.b; if (r[0] >= b[2] || r[2] <= b[0] || r[1] >= b[3] || r[3] <= b[1]) return false;
  const c = [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]], p = o.p;
  for (let i = 0; i < p.length; i++) {
    const a = p[i], q = p[(i + 1) % p.length], nx = q[1] - a[1], ny = a[0] - q[0];
    let inside = 0; p.forEach(k => { inside += (k[0] - a[0]) * nx + (k[1] - a[1]) * ny; });
    if (c.every(k => ((k[0] - a[0]) * nx + (k[1] - a[1]) * ny) * inside <= 0)) return false;
  }
  return true;
}
const inside = (x, y, o) => { let s = 0; for (let i = 0; i < o.p.length; i++) { const a = o.p[i], b = o.p[(i + 1) % o.p.length], c = Math.sign((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])); if (c && s && c !== s) return false; s = c || s; } return true; };
const TURN = 4 * Math.PI / 180, POSES = [0, -TURN, TURN];
export function outlines(hulls, offset, view, turn) { // hulls: lists of 3D points, offset: [x, z] of the object
  const c = Math.cos(turn), s = Math.sin(turn);
  return hulls.filter(h => h.length > 2).map(h => {
    const p = outline(h.map(q => { const x = q.x + offset[0], z = q.z + offset[1], X = x * c + z * s, Z = -x * s + z * c; return [view.x + isoX(X, Z) * view.s, view.y + isoY(X, q.y, Z) * view.s]; }));
    return { p, b: bounds(p) };
  });
}
export const project = (x, y, z, view, turn) => { const c = Math.cos(turn), s = Math.sin(turn), X = x * c + z * s, Z = -x * s + z * c; return [view.x + isoX(X, Z) * view.s, view.y + isoY(X, y, Z) * view.s]; };

// items: [{ hulls, offset, top, w, h }]; extra: other hulls on the floor; blocked: fixed rectangles; area: [x1, y1, x2, y2]
// Returns for each item the label centre relative to the object's top point.
export function place(items, extra, blocked, view, area) {
  const poses = POSES.map(t => ({
    t, own: items.map(i => outlines(i.hulls, i.offset, view, t)), shapes: items.flatMap(i => outlines(i.hulls, i.offset, view, t)).concat(outlines(extra.hulls, extra.offset, view, t)),
    tops: items.map(i => project(i.offset[0], i.top, i.offset[1], view, t)), used: []
  }));
  const PAD = 5, result = [];
  items.map((it, i) => i).sort((a, b) => poses[0].tops[a][1] - poses[0].tops[b][1]).forEach(i => {
    const it = items[i], w = it.w / 2 + PAD, h = it.h / 2 + PAD, base = -(it.h / 2 + 8 * view.s + 4);
    let best = null;
    // The line from a label to its object should not cross other objects either
    const others = poses[0].own.flatMap((o, k) => (k === i ? [] : o)), top = poses[0].tops[i];
    const crosses = (dx, y) => [.05, .15, .25, .35, .45, .55, .65, .75, .85].some(k => others.some(o => inside(top[0] + dx * k, top[1] + y * k, o)));
    for (let dy = -96; dy <= 150; dy += 6) for (let dx = -260; dx <= 260; dx += 10) {
      const y = base + dy, cost = Math.hypot(dx * 1.15, dy * (dy < 0 ? 1.1 : 1.5));
      if (best && cost >= best.cost) continue;
      const ok = poses.every(p => {
        const [tx, ty] = p.tops[i], r = [tx + dx - w, ty + y - h, tx + dx + w, ty + y + h];
        return r[0] >= area[0] && r[1] >= area[1] && r[2] <= area[2] && r[3] <= area[3]
          && !blocked.concat(p.used).some(b => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]) && !p.shapes.some(s => hits(r, s));
      });
      const full = ok ? cost + (crosses(dx, y) ? 140 : 0) : 0;
      if (ok && (!best || full < best.cost)) best = { cost: full, dx, dy: y };
    }
    best = best || { dx: 0, dy: base, failed: true };
    poses.forEach(p => { const [tx, ty] = p.tops[i]; p.used.push([tx + best.dx - w, ty + best.dy - h, tx + best.dx + w, ty + best.dy + h]); });
    result[i] = best;
  });
  return result;
}
