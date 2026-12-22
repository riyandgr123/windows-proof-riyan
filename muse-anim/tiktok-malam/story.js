// TikTok Teori Gelap slot malam 22 Des 2026 — MKUltra: berkas dibakar, 7 kotak selamat
// Custom story for riyenz30/muse-ai-animation-skill stickman kit engine.
// Timed to Charon VO 58.19 s at 24 fps. Hero sharp focus; DOF background only.
export const FPS = 24, TOTAL = 1397, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 167,  light: 'night' },
  { id: 'program',a: 168,  b: 383,  light: 'night' },
  { id: 'senat',  a: 384,  b: 599,  light: 'dusk' },
  { id: 'fakta',  a: 600,  b: 791,  light: 'dusk' },
  { id: 'bakar',  a: 792,  b: 911,  light: 'ember' },
  { id: 'kotak',  a: 912,  b: 1127, light: 'night' },
  { id: 'teori',  a: 1128, b: 1271, light: 'ember' },
  { id: 'debat',  a: 1272, b: 1396, light: 'night' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  night: { az: 140, el: 30, sky: '#5a6a9a', ground: '#3a3a4a', hemi: 0.5, sun: '#cdd8ff', sunI: 0.85, fog: '#2a3050', fogNear: 55, fogFar: 700,
    skyTop: '#141c3a', skyHor: '#3a4470', sat: 1.05, waterDeep: '#16283e', waterShal: '#2c4a66', glint: '#bcd2ff', vig: 0.42, shadowExt: 18 },
  dusk: { az: 8, el: 9, sky: '#7a6a9a', ground: '#4a3a40', hemi: 0.52, sun: '#ffb46c', sunI: 1.0, fog: '#5a4a6a', fogNear: 55, fogFar: 700,
    skyTop: '#2c2c5e', skyHor: '#b06a5e', sunDisc: '#ffd9a8', sunSize: 0.0035, sat: 1.1, gain: '#ffe8d8', waterDeep: '#22365a', waterShal: '#7a5a6e',
    glint: '#ffd2a8', vig: 0.38, shadowExt: 18 },
  ember: { az: 20, el: 12, sky: '#8a5a5a', ground: '#4a2e28', hemi: 0.5, sun: '#ff9a5c', sunI: 1.05, fog: '#4a2c2c', fogNear: 50, fogFar: 650,
    skyTop: '#33182e', skyHor: '#a04a3a', sunDisc: '#ffc27e', sunSize: 0.004, sat: 1.12, gain: '#ffe2c8', waterDeep: '#2c243e', waterShal: '#6e3e3e',
    glint: '#ffb27e', vig: 0.45, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const HERO = [-21.5, DECK, 0];
const CAMS = {
  hook: [ { f: 0, pos: [-19.35, 7.42, 1.55], look: [-21.5, 7.32, 0], fov: 34 },
          { f: 60, pos: [-19.5, 7.42, 1.45], look: [-21.5, 7.32, 0], fov: 33 },
          { f: 167, pos: [-24.5, 8.6, 7.5], look: [-20.5, 6.6, -0.5], fov: 44 } ],
  program: [ { f: 168, pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 },
             { f: 383, pos: [-16.95, 7.4, 0.1], look: [-20.9, 7.05, -0.5], fov: 38 } ],
  senat: [ { f: 384, pos: [-18.75, 7.9, 0.15], look: [-20.6, 6.9, 0], fov: 40 },
           { f: 599, pos: [-19.2, 7.6, 0.05], look: [-20.6, 6.95, 0], fov: 36, roll: -2 } ],
  fakta: [ { f: 600, pos: [-16.2, 7.5, 0.15], look: [-21.5, 7.3, 0], fov: 32 },
           { f: 791, pos: [-18.2, 7.45, 0.1], look: [-21.5, 7.3, 0], fov: 30 } ],
  bakar: [ { f: 792, pos: [-19.0, 7.42, 1.3], look: [-21.5, 7.3, 0], fov: 33 },
           { f: 911, pos: [-19.3, 7.42, 1.2], look: [-21.5, 7.3, 0], fov: 31, roll: 2 } ],
  kotak: [ { f: 912, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1020, pos: [-14.5, 8.2, 4.5], look: [-20.0, 6.8, 0], fov: 44 },
           { f: 1127, pos: [-15.0, 8.0, 4.2], look: [-20.0, 6.8, 0], fov: 42 } ],
  teori: [ { f: 1128, pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 },
           { f: 1271, pos: [-17.4, 7.5, 0.6], look: [-20.9, 7.1, -0.3], fov: 37 } ],
  debat: [ { f: 1272, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1396, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
  }
  c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const C = camAt(f), eye = [HERO[0], 7.32, 0]; return { focus: dist(C.pos, eye), cinf: 7 }; };
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#23232e', skin: '#f5c9a0', hair: '#120e0c' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'night' ? '#d8e2ff' : '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  const friend = (o, pos = [-20.3, DECK, -1.05]) => out.push(R(T, 'civC', { seed: 32, blink: blinkAt(f, 32), ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); friend({ expr: 'shock', facing: 1, look: 0.6 }); break;
    case 'program': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); friend({ expr: 'neutral', facing: 1, look: 0.6 }); break;
    case 'senat': hero({ expr: 'stubborn', L: 'point', R: 'hip', look: -0.2 }); friend({ expr: 'shock', L: 'cheek', R: 'cheek', facing: 1, look: 0.5 }); break;
    case 'fakta': hero({ expr: 'neutral', L: 'reach', R: 'point', look: 0.4, headTilt: 5 }); friend({ expr: 'squint', L: 'point', facing: 1, look: 0.5 }); break;
    case 'bakar': { const s = q(smooth(ramp(f, 820, 900)), 2); hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, tilt: q(-3 * s, 1), headTilt: q(6 * Math.sin(f * 0.35), 1) }); friend({ expr: 'shock', L: 'belly', R: 'belly', facing: 1 }); break; }
    case 'kotak': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }); friend({ expr: 'neutral', L: 'point', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.35)) * 0.018, 3) }); break;
    case 'teori': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.3), 1) }); friend({ expr: 'shock', L: 'cheek', R: 'cheek', facing: 1, look: 0.6 }); break;
    case 'debat': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }); friend({ expr: 'squint', L: 'wave', R: 'point', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.3)) * 0.015, 3) }); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id === 'bakar' || S.id === 'teori') {
    for (let i = 0; i < 7; i++) { const t = (f * 0.015 + i * 0.19) % 1;
      out.push(FX('leaf' + (i % 3), (p) => T.fxLeaf(p, ['#3a3a3a','#5a2e1e','#2a2a2a'][i % 3]),
        [-24 + t * 8, DECK + 0.6 + t * 2.4, -1.2 + i * 0.4], 0.1, { roll: q(t * 8 + i, 1) })); }
  }
  if (S.id === 'hook' || S.id === 'kotak') {
    for (let i = 0; i < 3; i++) { const t = (f * 0.02 + i * 0.37) % 1;
      out.push(FX('drip' + i, (p) => T.fxDrip(p), [HERO[0] + 0.35, DECK + 1.1 - t * 1.0, 0.3 + i * 0.12], 0.09)); }
  }
  return out;
};
