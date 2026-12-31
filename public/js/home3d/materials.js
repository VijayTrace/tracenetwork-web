// The one shared set of colours and materials for every 3D scene on the homepage.
// Each colour has four tones: [top, left side, right side, edge line], as in the SVG illustrations. The tone
// follows the direction a surface faces, which gives one soft light from the upper left with a gentle fill.
import { ShaderMaterial, DoubleSide } from './vendor/three.min.js';

const flat = c => [c, c, c, c];
const TONES = {
  navy: ['#2A4F80', '#16304F', '#0D2038', '#0B1F3A'],
  orange: ['#FDB07A', '#F58220', '#C9620F', '#A85410'],
  white: ['#FFFFFF', '#E6EDF6', '#CFDAE7', '#9DB6D3'],
  slab: ['#F9FBFE', '#D3DEEB', '#BCCBDF', '#9FB3CC'],
  board: ['#16304F', '#0D2038', '#0D2038', '#3A6AB3'],
  glass: ['#DCE8F8', '#A9C6EE', '#8FB0DE', '#5F8FD6'],
  fNavy: flat('#16304F'), fDark: flat('#0D2038'), fSteel: flat('#2A4F80'),
  fOrange: flat('#F58220'), fPeach: flat('#FDB07A'), fWhite: flat('#FFFFFF'), fGreen: flat('#4FD1A0'),
  fSky: flat('#A9C6EE'), fBlue: flat('#5F8FD6'), fMist: flat('#CFDAE7'), fSlate: flat('#9DB6D3'), fGrid: flat('#DFE7F1')
};
const NAMES = Object.keys(TONES);
export const tone = name => { const i = NAMES.indexOf(name); if (i < 0) throw new Error('Unknown colour ' + name); return i; };

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const PALETTE = new Float32Array(NAMES.flatMap(n => TONES[n].flatMap(rgb)));
const uPal = { value: PALETTE }, uTime = { value: 0 };
export const setTime = t => { uTime.value = t; };
const ORANGE = 'vec3(.961,.51,.125)';

const POS = `
  vec4 p = vec4(position, 1.);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
  #endif
  gl_Position = projectionMatrix * modelViewMatrix * p;`;
const PAL = `uniform vec3 uPal[${NAMES.length * 4}];`;

const SOLID_V = `${PAL} attribute float aTone; attribute float aEdge; varying vec3 vC;
void main(){
  vec3 n = normal;
  #ifdef USE_INSTANCING
    n = mat3(instanceMatrix) * n;
  #endif
  n = normalize(mat3(modelMatrix) * n);
  vec3 w = n * n; int i = int(aTone + .5) * 4;
  vec3 side = uPal[i+1] * w.x + uPal[i+2] * w.z;
  vC = mix((n.y > 0. ? uPal[i] : uPal[i+2]) * w.y + side, uPal[i+3], aEdge * .8);
  ${POS}
}`;
const SOLID_F = 'uniform float uOp; varying vec3 vC; void main(){ gl_FragColor = vec4(vC, uOp); }';

// Server lights: each blinks slowly at its own moment
const LED_V = `${PAL} uniform float uTime; attribute float iTone; attribute float iPhase; varying vec3 vC;
void main(){
  float b = iPhase < 0. ? 1. : .62 + .38 * sin(uTime * 1.7 + iPhase);
  vC = mix(vec3(.051,.125,.22), uPal[int(iTone + .5) * 4], .25 + .75 * b);
  ${POS}
}`;

// Data pulses: short orange dashes that travel along the floor paths
const PATH_V = `attribute vec2 aAlong; varying vec2 vA; void main(){ vA = aAlong; ${POS} }`;
const PATH_F = `uniform float uOp, uTime; varying vec2 vA;
void main(){
  float d = mod(vA.x - uTime * 22., 36.) - 6.;
  float r = length(vec2(max(abs(d) - 3.2, 0.), vA.y * 1.6)) - 1.6;
  float a = 1. - smoothstep(-.5, .5, r);
  if (a < .01) discard;
  gl_FragColor = vec4(${ORANGE}, a * uOp);
}`;

// Soft contact shadows: a blurred rounded rectangle on the ground
const SHADE_V = `attribute vec4 aBox; attribute vec2 aSoft; varying vec4 vB; varying vec2 vS; void main(){ vB = aBox; vS = aSoft; ${POS} }`;
const SHADE_F = `uniform float uOp; varying vec4 vB; varying vec2 vS;
void main(){
  vec2 q = abs(vB.xy) - vB.zw + vS.x * .5;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.);
  gl_FragColor = vec4(.043,.122,.227, vS.y * uOp * (1. - smoothstep(-vS.x * .5, vS.x, d)));
}`;

// Thin orange rings that expand outward (speed 0 = one still ring)
const RING_V = `attribute vec2 aAlong; varying vec2 vA; void main(){ vA = aAlong; ${POS} }`;
const RING_F = `uniform float uOp, uTime, uSpeed, uCount, uWidth; varying vec2 vA;
void main(){
  float r = length(vA), a = 0., w = max(fwidth(r), .0001);
  for (float i = 0.; i < 3.; i++) {
    if (i >= uCount) break;
    float t = uSpeed > 0. ? fract(uTime * uSpeed + i / uCount) : .72;
    float fade = uSpeed > 0. ? smoothstep(0., .18, t) * (1. - smoothstep(.5, 1., t)) : .9;
    float at = .3 + .66 * t;
    a = max(a, fade * (1. - smoothstep(uWidth - w * .5, uWidth + w * .5, abs(r - at))));
  }
  if (a < .01) discard;
  gl_FragColor = vec4(${ORANGE}, a * uOp);
}`;

// One set per layer. A layer (for example one floor of the building) fades as a whole through its `op` value.
export function createKit() {
  const uOp = { value: 1 }, all = [];
  const make = (vertexShader, fragmentShader, uniforms, extra) => {
    const m = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { uOp, uPal, uTime, ...uniforms }, ...extra });
    all.push(m); return m;
  };
  const overlay = { transparent: true, depthWrite: false };
  const rings = {};
  const kit = {
    solid: make(SOLID_V, SOLID_F), screen: make(SOLID_V, SOLID_F, {}, { side: DoubleSide }),
    led: make(LED_V, SOLID_F), path: make(PATH_V, PATH_F, {}, overlay), shade: make(SHADE_V, SHADE_F, {}, overlay),
    ring(speed, count, width) {
      const k = [speed, count, width].join();
      return rings[k] || (rings[k] = make(RING_V, RING_F, { uSpeed: { value: speed }, uCount: { value: count }, uWidth: { value: width } }, { ...overlay, side: DoubleSide }));
    },
    get op() { return uOp.value; },
    set op(v) { uOp.value = v; const t = v < .999; [kit.solid, kit.screen, kit.led].forEach(m => { m.transparent = t; }); },
    dispose() { all.forEach(m => m.dispose()); }
  };
  return kit;
}
