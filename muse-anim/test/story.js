// FYI sore 22 Des 2026 — Horor Tubuh #4 bayangan bergerak sendiri
// Custom story for riyenz30/muse-ai-animation-skill stickman kit engine.
// VO Ardi terolah 38.44 s, 24 fps. Hero sharp focus, DOF background only.
export const FPS = 24, TOTAL = 923, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 89, light: 'golden' },
  { id: 'ab', a: 90, b: 254, light: 'golden' },
  { id: 'sel', a: 255, b: 390, light: 'golden' },
  { id: 'parei', a: 391, b: 537, light: 'golden' },
  { id: 'lelah', a: 538, b: 615, light: 'golden' },
  { id: 'alarm', a: 616, b: 712, light: 'golden' },
  { id: 'share', a: 713, b: 811, light: 'golden' },
  { id: 'cliff', a: 812, b: 922, light: 'golden' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  golden: { az: 8, el: 9, sky: '#9a90c8', ground: '#6a4c40', hemi: 0.55, sun: '#ffb46c', sunI: 1.15, fog: '#f0b88c', fogNear: 60, fogFar: 760,
    skyTop: '#4a4a86', skyHor: '#ffc27e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, gain: '#fff2e2', waterDeep: '#3d5a86', waterShal: '#d99a6e',
    glint: '#ffe2a8', vig: 0.32, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const HERO = [-21.5, DECK, 0];
const CAMS = {
  hook: [
    { f: 0, pos: [-18.6, 7.5, 2.2], look: [-21.3, 7.1, -0.3], fov: 38 },
    { f: 55, pos: [-18.8, 7.5, 2.0], look: [-21.3, 7.1, -0.3], fov: 36 },
    { f: 89, pos: [-24.5, 8.6, 7.5], look: [-20.5, 6.6, -0.5], fov: 44 },
  ],
  ab: [
    { f: 90, pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 },
    { f: 254, pos: [-16.95, 7.4, 0.1], look: [-20.9, 7.05, -0.5], fov: 38 },
  ],
  sel: [
    { f: 255, pos: [-18.75, 7.9, 0.15], look: [-20.6, 6.9, 0], fov: 40 },
    { f: 390, pos: [-19.2, 7.6, 0.05], look: [-20.6, 6.95, 0], fov: 36, roll: -2 },
  ],
  parei: [
    { f: 391, pos: [-16.2, 7.5, 0.15], look: [-21.5, 7.3, 0], fov: 32 },
    { f: 537, pos: [-18.2, 7.45, 0.1], look: [-21.5, 7.3, 0], fov: 30 },
  ],
  lelah: [
    { f: 538, pos: [-19.0, 7.42, 1.3], look: [-21.5, 7.3, 0], fov: 33 },
    { f: 615, pos: [-19.3, 7.42, 1.2], look: [-21.5, 7.3, 0], fov: 31, roll: 2 },
  ],
  alarm: [
    { f: 616, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
    { f: 712, pos: [-14.5, 8.2, 4.5], look: [-20.0, 6.8, 0], fov: 44 },
  ],
  share: [
    { f: 713, pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 },
    { f: 811, pos: [-17.4, 7.5, 0.6], look: [-20.9, 7.1, -0.3], fov: 37 },
  ],
  cliff: [
    { f: 812, pos: [-18.6, 7.5, 2.2], look: [-21.3, 7.1, -0.3], fov: 38 },
    { f: 922, pos: [-18.9, 7.45, 1.9], look: [-21.3, 7.1, -0.3], fov: 35 },
  ],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id];
  let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
  }
  c.flash = 0;
  return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const C = camAt(f), eye = [HERO[0], 7.32, 0];
  return { focus: dist(C.pos, eye), cinf: 7 };
};
export const worldAt = (f) => ({
  collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null,
});
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#2e9e5b', skin: '#f5c9a0', hair: '#241a12' };
const SHADOW_OUTFIT = { tunic: '#101014', skin: '#101014', hair: '#101014' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  // Shadow figure: all-black, drifts opposite hero sway, feet on deck (y=DECK)
  const drift = q(Math.sin(f * 0.045) * 0.55, 3);
  const shadowPos = [-20.15 + drift, DECK, -1.15];
  const shadow = (o, pos = shadowPos) => out.push(R(T, SHADOW_OUTFIT, { seed: 99, blink: 0, ...o }, pos, { tint: '#8a8aa0' }));
  switch (S.id) {
    case 'hook': {
      hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) });
      shadow({ expr: 'neutral', L: 'up', R: 'hang', tilt: q(6 * Math.sin(f * 0.045 + 1), 1) });
      break;
    }
    case 'ab': {
      hero({ expr: 'squint', L: 'point', R: 'cheek', look: 0.5, headTilt: q(5 * Math.sin(f * 0.22), 1) });
      shadow({ expr: 'neutral', L: 'hang', R: 'point', tilt: q(-5 * Math.sin(f * 0.045), 1) });
      break;
    }
    case 'sel': {
      hero({ expr: 'neutral', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) });
      shadow({ expr: 'neutral', L: 'hang', R: 'hang' });
      break;
    }
    case 'parei': {
      hero({ expr: 'shock', L: 'cheek', R: 'point', look: 0.6, headTilt: q(6 * Math.sin(f * 0.35), 1) });
      shadow({ expr: 'neutral', L: 'up', R: 'up', tilt: q(8 * Math.sin(f * 0.06), 1), bob: q(Math.abs(Math.sin(f * 0.18)) * 0.03, 3) });
      break;
    }
    case 'lelah': {
      hero({ expr: 'squint', L: 'belly', R: 'belly', tilt: q(-3 + 2 * Math.sin(f * 0.12), 1), headTilt: 7 });
      shadow({ expr: 'neutral', L: 'reach', R: 'hang', tilt: q(7 * Math.sin(f * 0.07 + 2), 1) });
      break;
    }
    case 'alarm': {
      hero({ expr: 'grin', L: 'thumb', R: 'hip', look: 0.3 });
      shadow({ expr: 'neutral', L: 'hang', R: 'hang', tilt: q(3 * Math.sin(f * 0.04), 1) }, [-19.6, DECK, -1.4]);
      break;
    }
    case 'share': {
      hero({ expr: 'smile', L: 'point', R: 'wave', look: 0.2 });
      shadow({ expr: 'neutral', L: 'wave', R: 'hang' }, [-20.0, DECK, -1.2]);
      break;
    }
    case 'cliff': {
      hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) });
      shadow({ expr: 'neutral', L: 'up', R: 'hang', tilt: q(6 * Math.sin(f * 0.045 + 1), 1) });
      break;
    }
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const t = ((f) * 0.004 + i / 7) % 1, cols = ['#5da24a', '#7ab648', '#3e7d3a'];
    out.push(FX('leaf' + (i % 3), (p) => T.fxLeaf(p, cols[i % 3]),
      [-24 + t * 8, DECK + 3.0 - t * 2.6 + Math.sin(t * 9 + i) * 0.25, -1.5 + i * 0.45], 0.12,
      { roll: q(t * 8 + i, 1) }));
  }
  return out;
};
