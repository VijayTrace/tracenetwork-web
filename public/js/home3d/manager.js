// The scene manager: one renderer and one WebGL canvas for every 3D scene on the homepage.
// The canvas sits behind the labels of the building. The smaller scenes are drawn with the same canvas while the
// building is out of view (or just before it), and copied to a plain 2D canvas inside each card.
import { WebGLRenderer, Scene, OrthographicCamera } from './vendor/three.min.js';
import { createKit, setTime } from './materials.js';
import { clearShapes } from './builders.js';
import { createBuilding, GAP, HALF } from './building.js';
import { createSmall } from './small.js';
import { isoX, isoY, place, project } from './labels.js';

// Which illustration becomes which scene. A card's own id wins over its illustration name.
const BY_CARD = { networking: 'campus', 'zoho-solutions': 'zoho' };
const BY_ART = { shield: 'security', rack: 'backup', chip: 'ai' };
const UNIT = Math.sqrt(2 / 3); // length of one drawing unit on the screen of a true isometric camera
const TURN = 4 * Math.PI / 180;

export function createStage({ onGiveUp }) {
  const wrap = document.querySelector('[data-floors]'), pin = wrap && wrap.querySelector('.fl-pin');
  const floorEls = wrap ? [...wrap.querySelectorAll('.flr')] : [];
  const canvas = document.createElement('canvas');
  canvas.className = 'gl3'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, failIfMajorPerformanceCaveat: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(1); renderer.autoClear = false;
  const small = matchMedia('(max-width: 1023px)'), mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const phone = () => !mouse.matches || innerWidth < 768;
  const ratio = () => (phone() ? Math.min(devicePixelRatio || 1, 1.5) : Math.min(Math.max(devicePixelRatio || 1, 1.5), 2)); // 1.5 keeps thin edges smooth on standard screens
  const scene = new Scene(), camera = new OrthographicCamera();
  // True isometric: 45 degrees around, 35.264 degrees down
  camera.position.set(-2000, 2000, 2000); camera.lookAt(0, 0, 0); camera.near = 1; camera.far = 8000;
  // view: x, y = where the scene's origin lands in the picture, s = pixels per drawing unit
  const aim = (w, h, x, y, s) => {
    const k = UNIT / s; camera.left = -x * k; camera.right = (w - x) * k; camera.top = y * k; camera.bottom = (y - h) * k; camera.updateProjectionMatrix();
  };
  const undo = [], on = (el, type, fn, opt) => { el.addEventListener(type, fn, opt); undo.push(() => el.removeEventListener(type, fn, opt)); };
  const kit = createKit(), cards = [];
  let raf = 0, last = 0, clock = 0, gone = false, quality = phone() ? 1 : 2, bufW = 0, bufH = 0;

  /* ---------- building ---------- */
  const B = floorEls.length && floorEls.every(e => e.dataset.scene) ? {
    model: createBuilding(floorEls.map(e => JSON.parse(e.dataset.scene))), labels: floorEls.map(e => [...e.querySelectorAll('.hot')]),
    seen: false, progress: 0, turn: 0, wantTurn: 0, view: null, from: null, intro: 0, w: 0, h: 0, dirty: true, spots: [], hot: null
  } : null;
  if (B) {
    B.model.floors.forEach((f, i) => f.objects.forEach((o, k) => { o.label = B.labels[i][k]; }));
    B.saved = B.labels.flat().map(l => [l, l.getAttribute('style')]);
    B.model.root.visible = false; scene.add(B.model.root); pin.prepend(canvas);
    on(wrap, 'floors:move', e => { B.progress = e.detail; });
    B.progress = Number((wrap.querySelector('[data-fbtn][aria-current="true"]') || { dataset: { fbtn: 0 } }).dataset.fbtn);
  }

  function layout() {
    if (!B) return;
    const pr = pin.getBoundingClientRect(), st = wrap.querySelector('.fl-stage').getBoundingClientRect(), dpr = ratio();
    const art = floorEls[0].querySelector('.scene').getBoundingClientRect();
    B.w = pr.width; B.h = pr.height; B.sx = st.left - pr.left; B.sy = st.top - pr.top; B.list = small.matches;
    bufW = Math.max(Math.round(B.w * dpr), 16); bufH = Math.max(Math.round(B.h * dpr), 16);
    renderer.setSize(bufW, bufH, false);
    // The platform is 900 wide and 556 high in drawing units. The back object and its label need a little more on top.
    if (B.list) {
      const w = art.width, h = art.width * .62, y = B.sy, s = Math.min(w / 912, h / 562);
      B.view = { x: B.w / 2, y: y + h / 2 - 5 * s, s };
    } else {
      const s = Math.min((B.w - 116) / 900, (B.h - 34) / 566), x = B.w / 2;
      B.view = { s, x, y: 20 + 270 * s + (B.h - 34 - 566 * s) / 2 };
    }
    // The SVG drawing's own position, so the 3D version can grow out of it
    const k = B.sw = st.width / 1000, top = B.list ? B.sy : B.sy;
    B.from = { x: B.sx + 500 * k, y: top + 282 * k, s: k };
    if (!B.list) labels();
    B.dirty = true;
  }

  function labels() {
    const box = el => { const a = el.getBoundingClientRect(), b = pin.getBoundingClientRect(); return [a.left - b.left - 8, a.top - b.top - 8, a.right - b.left + 8, a.bottom - b.top + 8]; };
    const blocked = [box(wrap.querySelector('.fl-hud')), box(wrap.querySelector('.fl-nav'))];
    B.spots = B.model.floors.map(f => {
      const items = f.objects.map(o => ({ hulls: o.group.userData.hulls, offset: [o.at[0] - HALF, HALF - o.at[1]], top: o.top, w: o.label.offsetWidth, h: o.label.offsetHeight }));
      const spots = place(items, { hulls: f.cubes.userData.hulls, offset: [-HALF, HALF] }, blocked, B.view, [6, 6, B.w - 6, B.h - 6]);
      return items.map((it, i) => ({ ...spots[i], ...it }));
    });
    wrap.dataset.labels = B.spots.flat().some(s => s.failed) ? 'tight' : 'ok';
  }
  function moveLabels(view, q) {
    const i = Math.round(q), away = Math.abs(q - i);
    floorEls[i].style.setProperty('--lo', Math.max(0, 1 - away * 6) * Math.max(0, B.intro * 2 - 1));
    (B.spots[i] || []).forEach((s, k) => {
      const l = B.labels[i][k], [tx, ty] = project(s.offset[0], s.top, s.offset[1], view, B.turn), y = ty - (i - q) * GAP * view.s;
      l.style.setProperty('--x', (tx + s.dx - s.w / 2 - B.sx).toFixed(1) + 'px'); l.style.setProperty('--y', (y + s.dy - s.h / 2 - B.sy).toFixed(1) + 'px');
      if (s.len === undefined) { // thin line from the label to its object
        const ax = Math.max(-s.w / 2 + 14, Math.min(s.w / 2 - 14, -s.dx)), below = s.dy < 0, ay = Math.abs(s.dx) > s.w / 2 && Math.abs(s.dy) < s.h ? 0 : below ? s.h / 2 : -s.h / 2;
        const px = ay ? ax : Math.sign(-s.dx) * s.w / 2, x = -s.dx - px, z = -s.dy - ay + 2; s.len = Math.hypot(x, z);
        l.style.setProperty('--ax', (px + s.w / 2 - 1) + 'px'); l.style.setProperty('--ay', (ay + s.h / 2 - 1) + 'px'); l.style.setProperty('--ll', s.len.toFixed(1) + 'px'); l.style.setProperty('--la', Math.atan2(z, x).toFixed(3) + 'rad');
      }
    });
  }

  /* ---------- mouse: small turn, hover and click ---------- */
  function setHot(o) {
    if (!B || B.hot === o) return;
    if (B.hot) { B.hot.want = 0; B.hot.label.classList.remove('is-hot'); }
    B.hot = o; if (o) { o.want = 8; o.label.classList.add('is-hot'); }
    pin.style.cursor = o ? 'pointer' : '';
  }
  function pick(x, y) { // the front-most object whose outline holds the point
    const i = Math.round(B.model.q); if (Math.abs(B.model.q - i) > .1) return null;
    const near = B.model.floors[i].objects.filter(o => o.group.userData.hulls.some(h => {
      const p = h.map(q => project(q.x + o.at[0] - HALF, q.y, q.z + HALF - o.at[1], B.view, B.turn)); let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
      p.forEach(q => { a = Math.min(a, q[0]); b = Math.max(b, q[0]); c = Math.min(c, q[1]); d = Math.max(d, q[1]); });
      return x > a && x < b && y > c && y < d;
    }));
    return near.sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1])[0] || null;
  }
  if (B) {
    on(pin, 'pointermove', e => {
      if (e.pointerType !== 'mouse' || B.list || phone()) return;
      const r = pin.getBoundingClientRect(), l = e.target.closest('.hot');
      B.wantTurn = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)) * TURN;
      setHot(l ? B.model.floors.flatMap(f => f.objects).find(o => o.label === l) : e.target.closest('a,button') ? null : pick(e.clientX - r.left, e.clientY - r.top));
    });
    on(pin, 'pointerleave', () => { B.wantTurn = 0; setHot(null); });
    on(pin, 'click', e => { if (B.hot && !e.target.closest('a,button')) B.hot.label.click(); });
    on(pin, 'focusin', e => { const l = e.target.closest('.hot'); if (l) setHot(B.model.floors.flatMap(f => f.objects).find(o => o.label === l)); });
    on(pin, 'focusout', () => setHot(null));
  }

  /* ---------- smaller scenes ---------- */
  document.querySelectorAll('#solutions [data-art],#services [data-art],#ai [data-art]').forEach(el => {
    const card = el.closest('.tick'), name = (card && BY_CARD[card.id]) || BY_ART[el.dataset.art];
    if (name) cards.push({ el, name, seen: false, turn: 0, wantTurn: 0 });
  });
  function openCard(c) { // built the first time it comes near the screen
    c.model = createSmall(c.name, kit); c.model.root.visible = false; scene.add(c.model.root);
    let a = 1e9, b = -1e9, t = 1e9, d = -1e9;
    [-TURN, 0, TURN].forEach(r => c.model.hulls.forEach(h => h.forEach(q => { const [x, y] = project(q.x, q.y, q.z, { x: 0, y: 0, s: 1 }, r); a = Math.min(a, x); b = Math.max(b, x); t = Math.min(t, y); d = Math.max(d, y); })));
    c.box = [a, t, b, d]; c.out = document.createElement('canvas'); c.out.className = 'gl3c'; c.ctx = c.out.getContext('2d'); c.el.append(c.out);
  }
  function drawCard(c) {
    const w = c.el.clientWidth, h = c.el.clientHeight; if (!w || !h) return;
    const dpr = ratio(), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (bufW < W || bufH < H) { bufW = Math.max(bufW, W); bufH = Math.max(bufH, H); renderer.setSize(bufW, bufH, false); if (B) B.dirty = true; }
    if (c.out.width !== W || c.out.height !== H) { c.out.width = W; c.out.height = H; }
    const [a, t, b, d] = c.box, s = Math.min((W - 14 * dpr) / (b - a), (H - 14 * dpr) / (d - t));
    aim(W, H, W / 2 - (a + b) / 2 * s, H / 2 - (t + d) / 2 * s, s);
    c.model.root.visible = true; c.model.root.rotation.y = c.turn;
    renderer.setScissorTest(true); renderer.setViewport(0, bufH - H, W, H); renderer.setScissor(0, bufH - H, W, H);
    renderer.clear(); renderer.render(scene, camera); c.model.root.visible = false;
    c.ctx.clearRect(0, 0, W, H); c.ctx.drawImage(canvas, 0, 0, W, H, 0, 0, W, H);
    if (!c.shown) { c.shown = true; c.el.classList.add('has-3d'); setTimeout(() => !gone && c.el.classList.add('done-3d'), 700); }
  }
  on(document, 'pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    cards.forEach(c => {
      if (!c.seen) return;
      const area = c.el.closest('.tick') || c.el, r = area.getBoundingClientRect(), inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      c.wantTurn = inside ? ((e.clientX - r.left) / r.width - .5) * 2 * TURN : 0;
    });
  }, { passive: true });

  /* ---------- drawing ---------- */
  const lerp = (a, b, t) => a + (b - a) * t;
  function drawBuilding(dt) {
    const m = B.model, e = B.intro = Math.min(1, B.intro + dt / .7), t = 1 - Math.pow(1 - e, 3), dpr = bufW / B.w;
    const v = { x: lerp(B.from.x, B.view.x, t), y: lerp(B.from.y, B.view.y, t), s: lerp(B.from.s, B.view.s, t) };
    const q = m.setProgress(B.progress, B.list);
    aim(bufW, bufH, v.x * dpr, (v.y + q * GAP * v.s) * dpr, v.s * dpr);
    m.root.visible = true; m.root.rotation.y = B.turn;
    renderer.setScissorTest(false); renderer.setViewport(0, 0, bufW, bufH); renderer.clear(); renderer.render(scene, camera); m.root.visible = false;
    if (!B.list) moveLabels(v, q);
    if (!B.shown) { B.shown = true; wrap.classList.add('has-3d'); setTimeout(() => !gone && wrap.classList.add('done-3d'), 700); }
  }
  function frame(now) {
    raf = 0; if (gone) return;
    const gap = last ? now - last : 16, dt = Math.min(.05, gap / 1000), ease = 1 - Math.exp(-dt * 7); last = now;
    clock += dt; setTime(clock); measure(gap);
    if (gone) return;
    const live = cards.filter(c => c.seen);
    live.forEach(c => { c.turn += (c.wantTurn - c.turn) * ease; if (c.model.move) c.model.move(clock); drawCard(c); });
    if (B && B.seen) { B.turn += (B.wantTurn - B.turn) * ease; B.model.update(clock, 1 - Math.exp(-dt * 12)); drawBuilding(dt); }
    wake();
  }
  // Runs only while a scene is on screen and the tab is in front
  function wake() {
    if (raf || gone || document.hidden || !((B && B.seen) || cards.some(c => c.seen))) { if (!raf) last = 0; return; }
    raf = requestAnimationFrame(frame);
  }

  /* ---------- speed check: first fewer shadows, then the SVG version ---------- */
  let times = [], warm = 0, spent = 0;
  function measure(gap) {
    if (gap > 400) { times = []; spent = 0; return; }
    if (++warm < 20) return; // building the first picture is always slower
    times.push(gap); spent += gap; if (times.length < 40 || spent < 1500) return;
    const mid = times.sort((a, b) => a - b)[times.length >> 1]; times = []; spent = 0;
    if (mid <= (phone() ? 34.5 : 21)) return;
    if (quality > 0) { quality--; if (B) B.model.setShadows(quality); warm = 0; } else onGiveUp();
  }

  /* ---------- start ---------- */
  if (B) B.model.setShadows(quality);
  layout();
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (B && e.target === pin) { B.seen = e.isIntersecting; if (!B.seen) { B.wantTurn = 0; setHot(null); } return; }
      const c = cards.find(k => k.el === e.target); if (!c) return;
      c.seen = e.isIntersecting; if (c.seen && !c.model) openCard(c);
    });
    wake();
  }, { rootMargin: '160px 0px' });
  if (B) io.observe(pin); cards.forEach(c => io.observe(c.el));
  let sizeT; const ro = new ResizeObserver(() => { clearTimeout(sizeT); sizeT = setTimeout(() => !gone && layout(), 60); });
  if (pin) ro.observe(pin);
  if (document.fonts) document.fonts.ready.then(() => !gone && layout());
  on(document, 'visibilitychange', () => { last = 0; wake(); });
  on(canvas, 'webglcontextlost', e => { e.preventDefault(); if (!gone) onGiveUp(); });

  return {
    dispose() {
      if (gone) return; gone = true;
      cancelAnimationFrame(raf); clearTimeout(sizeT); io.disconnect(); ro.disconnect(); undo.forEach(f => f());
      if (B) {
        setHot(null); wrap.classList.remove('has-3d', 'done-3d'); delete wrap.dataset.labels; pin.style.cursor = '';
        B.saved.forEach(([l, s]) => (s === null ? l.removeAttribute('style') : l.setAttribute('style', s))); floorEls.forEach(f => f.style.removeProperty('--lo')); B.model.dispose();
      }
      cards.forEach(c => { c.el.classList.remove('has-3d', 'done-3d'); if (c.out) { c.out.width = c.out.height = 0; c.out.remove(); } if (c.model) c.model.kits.forEach(k => k.dispose()); });
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); scene.clear(); kit.dispose(); clearShapes();
      const lost = renderer.getContext().isContextLost(); renderer.dispose(); if (!lost) renderer.forceContextLoss(); canvas.remove();
    }
  };
}
