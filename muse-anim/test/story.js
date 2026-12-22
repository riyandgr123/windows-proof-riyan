// FYI test proof 22 Des 2026 — "Jarimu Keriput Bukan Karena Air!"
// Custom story for riyenz30/muse-ai-animation-skill stickman kit engine.
// Timed to Charon VO 31.34 s at 24 fps. Hero always in sharp focus;
// DOF only softens background (cinf modest, focus locked on hero eyes).
export const FPS = 24, TOTAL = 752, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,   b: 97,  light: 'day' },
  { id: 'otak',   a: 98,  b: 157, light: 'day' },
  { id: 'saraf',  a: 158, b: 244, light: 'day' },
  { id: 'sempit', a: 245, b: 324, light: 'golden' },
  { id: 'keriput',a: 325, b: 410, light: 'golden' },
  { id: 'grip',   a: 411, b: 542, light: 'day' },
  { id: 'mode',   a: 543, b: 646, light: 'day' },
  { id: 'ab',     a: 647, b: 751, light: 'golden' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));

// Lights: kit presets with hemi/sun lowered per skill trap note (byte target blowout)
export const LIGHTS = {
  day: { az: 140, el: 46, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.6, sun: '#fff1dc', sunI: 1.1, fog: '#cadcf0', fogNear: 70, fogFar: 900,
    skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.2, shadowExt: 18 },
  golden: { az: 8, el: 9, sky: '#9a90c8', ground: '#6a4c40', hemi: 0.55, sun: '#ffb46c', sunI: 1.15, fog: '#f0b88c', fogNear: 60, fogFar: 760,
    skyTop: '#6f6eb0', skyHor: '#ffc27e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, gain: '#fff2e2', waterDeep: '#3d5a86', waterShal: '#d99a6e',
    glint: '#ffe2a8', vig: 0.26, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// Hero stands on bridge deck; friend beside him. Camera keys proven in kit example.
const HERO = [-21.5, DECK, 0];
const CAMS = {
  hook: [
    { f: 0,  pos: [-19.35, 7.42, 1.55], look: [-21.5, 7.32, 0], fov: 34 },
    { f: 30, pos: [-19.5, 7.42, 1.45],  look: [-21.5, 7.32, 0], fov: 33 },
    { f: 97, pos: [-24.5, 8.6, 7.5],    look: [-20.5, 6.6, -0.5], fov: 44 },
  ],
  otak: [
    { f: 98,  pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 },
    { f: 157, pos: [-16.95, 7.4, 0.1],  look: [-20.9, 7.05, -0.5], fov: 38 },
  ],
  saraf: [
    { f: 158, pos: [-18.75, 7.9, 0.15], look: [-20.6, 6.9, 0], fov: 40 },
    { f: 244, pos: [-19.2, 7.6, 0.05],  look: [-20.6, 6.95, 0], fov: 36, roll: -2 },
  ],
  sempit: [
    { f: 245, pos: [-16.2, 7.5, 0.15],  look: [-21.5, 7.3, 0], fov: 32 },
    { f: 324, pos: [-18.2, 7.45, 0.1],  look: [-21.5, 7.3, 0], fov: 30 },
  ],
  keriput: [
    { f: 325, pos: [-19.0, 7.42, 1.3],  look: [-21.5, 7.3, 0], fov: 33 },
    { f: 410, pos: [-19.3, 7.42, 1.2],  look: [-21.5, 7.3, 0], fov: 31, roll: 2 },
  ],
  grip: [
    { f: 411, pos: [-12.9, 7.65, 0.0],  look: [-19.5, 6.95, 0.0], fov: 42 },
    { f: 480, pos: [-14.5, 8.2, 4.5],   look: [-20.0, 6.8, 0], fov: 44 },
    { f: 542, pos: [-15.0, 8.0, 4.2],   look: [-20.0, 6.8, 0], fov: 42 },
  ],
  mode: [
    { f: 543, pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 },
    { f: 646, pos: [-17.4, 7.5, 0.6],   look: [-20.9, 7.1, -0.3], fov: 37 },
  ],
  ab: [
    { f: 647, pos: [-13.6, 7.75, 0.2],  look: [-20.5, 7.0, 0], fov: 40 },
    { f: 751, pos: [-14.6, 7.7, 0.2],   look: [-20.5, 7.1, 0], fov: 37 },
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
// Focus locked on hero eyes every shot: hero sharp, only background softens.
export const dofAt = (f) => {
  const C = camAt(f), eye = [HERO[0], 7.32, 0];
  return { focus: dist(C.pos, eye), cinf: 7 };
};

// Static living world: temple intact, banner waving, no collapse/age.
export const worldAt = (f) => ({
  collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null,
});

const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
// Modern hero: green hoodie tunic, dark hair. Friend: kit civC.
const HERO_OUTFIT = { tunic: '#2e9e5b', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'golden' ? '#ffe2c8' : '#ffffff';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  const friend = (o, pos = [-20.3, DECK, -1.05]) => out.push(R(T, 'civC', { seed: 32, blink: blinkAt(f, 32), ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': {
      hero({ expr: f < 55 ? 'shock' : 'squint', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) });
      friend({ expr: 'neutral', facing: 1, look: 0.6 });
      break;
    }
    case 'otak': {
      hero({ expr: 'neutral', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) });
      friend({ expr: f > 130 ? 'shock' : 'neutral', L: 'point', facing: 1, look: 0.6 });
      break;
    }
    case 'saraf': {
      hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 });
      friend({ expr: 'neutral', facing: 1, look: 0.5 });
      break;
    }
    case 'sempit': {
      const squeeze = q(smooth(ramp(f, 260, 310)), 2);
      hero({ expr: 'stubborn', L: 'belly', R: 'belly', tilt: q(-3 * squeeze, 1), headTilt: q(5 * squeeze, 1) });
      friend({ expr: 'grin', L: 'belly', R: 'belly', facing: 1, bob: q(Math.abs(Math.sin(f * 0.4)) * 0.02, 3) });
      break;
    }
    case 'keriput': {
      hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, headTilt: q(6 * Math.sin(f * 0.35), 1) });
      friend({ expr: 'laugh', L: 'point', R: 'belly', facing: 1, tilt: q(-4 + 3 * Math.sin(f * 0.45), 1) });
      break;
    }
    case 'grip': {
      hero({ expr: 'grin', L: 'thumb', R: 'hip', look: 0.3 });
      friend({ expr: 'grin', L: 'thumb', R: 'hang', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.35)) * 0.018, 3) });
      break;
    }
    case 'mode': {
      hero({ expr: 'grin', L: 'up', R: 'thumb', headTilt: q(3 * Math.sin(f * 0.3), 1) });
      friend({ expr: 'shock', L: 'cheek', R: 'cheek', facing: 1, look: 0.6 });
      break;
    }
    case 'ab': {
      hero({ expr: 'smile', L: 'point', R: 'wave', look: 0.2 });
      friend({ expr: 'smile', L: 'wave', R: 'point', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.3)) * 0.015, 3) });
      break;
    }
  }
  return out;
};

const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  // water drips near hero hand in saraf/keriput beats
  if (S.id === 'saraf' || S.id === 'keriput') {
    for (let i = 0; i < 3; i++) {
      const t = (f * 0.02 + i * 0.37) % 1;
      out.push(FX('drip' + i, (p) => T.fxDrip(p), [HERO[0] + 0.35, DECK + 1.1 - t * 1.0, 0.3 + i * 0.12], 0.09));
    }
  }
  // leaves drifting in grip wide shot
  if (S.id === 'grip') {
    for (let i = 0; i < 7; i++) {
      const t = ((f - 411) * 0.006 + i / 7) % 1, cols = ['#5da24a', '#7ab648', '#3e7d3a'];
      out.push(FX('leaf' + (i % 3), (p) => T.fxLeaf(p, cols[i % 3]),
        [-24 + t * 8, DECK + 3.0 - t * 2.6 + Math.sin(t * 9 + i) * 0.25, -1.5 + i * 0.45], 0.12,
        { roll: q(t * 8 + i, 1) }));
    }
  }
  return out;
};
