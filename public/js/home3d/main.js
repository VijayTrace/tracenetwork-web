// Homepage 3D. Decides whether to use it, waits until the page is readable, then swaps the SVG illustrations for 3D.
// Anything that rules it out (no WebGL, data saver, reduced motion, an error, a slow device) leaves the SVG version in place.
const reduce = matchMedia('(prefers-reduced-motion: reduce)'), net = navigator.connection;
const allowed = () => !reduce.matches && !(net && net.saveData) && 'IntersectionObserver' in window && 'ResizeObserver' in window && !!window.WebGL2RenderingContext;
// Asks the browser for a real (not software) WebGL context before anything large is downloaded
function hasWebGL() {
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!gl) return false;
  const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true;
}
let stage = null, off = false;

async function start() {
  if (stage || off || !allowed()) return;
  if (!hasWebGL()) { off = true; return; }
  try {
    const { createStage } = await import('./manager.js');
    if (!stage && allowed()) stage = createStage({ onGiveUp() { off = true; stop(); } });
  } catch (e) { off = true; stop(); }
}
function stop() { const s = stage; stage = null; if (s) s.dispose(); }

const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 300));
if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
reduce.addEventListener('change', () => (reduce.matches ? stop() : start()));
addEventListener('pagehide', stop);
addEventListener('pageshow', e => { if (e.persisted) start(); });
