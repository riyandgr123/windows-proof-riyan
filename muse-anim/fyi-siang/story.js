// FYI siang 23 Des 2026 — Cukur bikin rambut lebih tebal? Itu bohong.
// Custom story riyenz30 stickman kit. VO Ardi terolah 40.0 s, 24 fps.
// Margin aman: hero digeser ke tengah (z=-0.10), panel skala 1.22, teks muat panel.
export const FPS = 24, TOTAL = 960, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 86, light: 'golden' },
  { id: 'tes', a: 87, b: 263, light: 'golden' },
  { id: 'ujung', a: 264, b: 440, light: 'golden' },
  { id: 'akar', a: 441, b: 564, light: 'golden' },
  { id: 'bukti', a: 565, b: 789, light: 'golden' },
  { id: 'kirim', a: 790, b: 880, light: 'golden' },
  { id: 'loop', a: 881, b: 959, light: 'golden' },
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
const HERO = [-21.5, DECK, -0.38];
const CAM = (a, b) => [ { f: a, pos: [-16.6, 7.7, 0.15], look: [-21.3, 7.2, 0.05], fov: 43 },
                        { f: b, pos: [-17.0, 7.65, 0.10], look: [-21.3, 7.2, 0.05], fov: 41 } ];
const CAMS = { hook: CAM(0, 86), tes: CAM(87, 263), ujung: CAM(264, 440), akar: CAM(441, 564),
               bukti: CAM(565, 789), kirim: CAM(790, 880), loop: CAM(881, 959) };
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: 0 };
  }
  c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => ({ focus: dist(camAt(f).pos, [HERO[0], 7.32, 0]), cinf: 7 });
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#2e9e5b', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); break;
    case 'tes': hero({ expr: 'neutral', L: 'point', R: 'cheek', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'ujung': hero({ expr: 'neutral', L: 'point', R: 'cheek', look: 0.4, headTilt: 5 }); break;
    case 'akar': hero({ expr: 'neutral', L: 'point', R: 'belly', look: 0.3, headTilt: 6 }); break;
    case 'bukti': hero({ expr: 'grin', L: 'point', R: 'wave', bob: q(Math.abs(Math.sin(f * 0.3)) * 0.02, 3) }); break;
    case 'kirim': hero({ expr: 'smile', L: 'point', R: 'wave', look: 0.2 }); break;
    case 'loop': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const txt = (p, t, x, y, size, col = '#ffffff') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const panel = (p, x, y, w, h, fill = '#101a38') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
// Panel canvas 600x1000, panel w=440 centered x=300 -> margin 80px tiap sisi.
const drawHook = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#101a38');
  // giant hair strand, blunt cut top
  p.poly([[255,780],[345,780],[345,330],[255,330]], '#241a12', 14);
  p.poly([[255,330],[345,330],[345,375],[255,375]], '#ffe98a', 10);
  // razor sliding across
  const rx = 300 + 110 * Math.sin(f * 0.14);
  p.poly([[rx-120,265],[rx+120,265],[rx+120,320],[rx-120,320]], '#7df9ff', 12);
  p.poly([[rx-25,320],[rx+25,320],[rx+18,385],[rx-18,385]], '#e83a4f', 10);
  txt(p, 'TEBAL?', 300, 700, 64, '#ffe98a');
  const s = 1 + 0.06 * Math.sin(f * 0.3);
  txt(p, 'BOHONG!', 300, 850, 72 * s, '#ff5c7a');
};
const drawTes = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#101a38');
  txt(p, 'TES DULU', 300, 255, 60, '#ffe98a');
  const bob1 = Math.sin(f * 0.16) * 8, bob2 = Math.sin(f * 0.16 + 2) * 8;
  panel(p, 205, 470 + bob1, 165, 240, '#ff5c7a');
  txt(p, '1', 205, 415 + bob1, 84, '#160f24');
  txt(p, 'KASAR', 205, 510 + bob1, 29, '#160f24');
  panel(p, 395, 470 + bob2, 165, 240, '#39ff9a');
  txt(p, '2', 395, 415 + bob2, 84, '#160f24');
  txt(p, 'BELUM', 395, 510 + bob2, 29, '#160f24');
  txt(p, 'TULIS 1 / 2', 300, 700, 56, '#ffffff');
};
const drawUjung = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#12365e');
  // left: tapered soft tip; right: blunt cut
  p.poly([[150,760],[215,760],[183,330]], '#8a6a4a', 12);
  txt(p, 'LANCIP', 183, 810, 42, '#39ff9a');
  txt(p, 'LEMBUT', 183, 270, 38, '#ffffff');
  p.poly([[385,760],[465,760],[465,360],[385,360]], '#241a12', 12);
  p.poly([[385,360],[465,360],[465,405],[385,405]], '#ffe98a', 10);
  txt(p, 'TUMPUL', 425, 810, 42, '#ff5c7a');
  txt(p, 'KASAR', 425, 270, 38, '#ffffff');
  const rx = 425 + 40 * Math.sin(f * 0.2);
  p.poly([[rx-85,300],[rx+85,300],[rx+85,340],[rx-85,340]], '#7df9ff', 10);
};
const drawAkar = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#2b1a2e');
  // skin layers + follicle bulb below, razor only at surface
  p.poly([[110,470],[490,470],[490,790],[110,790]], '#f5c9a0', 12);
  p.poly([[110,470],[490,470],[490,540],[110,540]], '#e8a87c', 10);
  txt(p, 'KULIT', 180, 505, 36, '#160f24');
  p.poly([[285,760],[315,760],[310,470],[290,470]], '#241a12', 8);
  p.ell(300, 720, 62, 78, '#ff9db8', 12);
  txt(p, 'AKAR', 300, 720, 27, '#160f24');
  p.poly([[290,470],[310,470],[308,300],[292,300]], '#241a12', 8);
  const rx = 300 + 90 * Math.sin(f * 0.16);
  p.poly([[rx-110,415],[rx+110,415],[rx+110,462],[rx-110,462]], '#7df9ff', 12);
  txt(p, 'PISAU DI SINI', 300, 355, 40, '#7df9ff');
  txt(p, 'TAK TERSENTUH', 300, 845, 44, '#39ff9a');
};
const drawBukti = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#101a38');
  txt(p, '1970', 300, 255, 72, '#ffe98a');
  // two legs: shaved vs control
  p.poly([[150,340],[230,340],[225,720],[160,720]], '#f5c9a0', 12);
  p.poly([[370,340],[450,340],[440,720],[380,720]], '#f5c9a0', 12);
  for (let i = 0; i < 5; i++) {
    const y = 420 + i * 60;
    p.line([[395,y],[435,y-18]], '#241a12', 9, false);
    p.line([[405,y+22],[440,y+4]], '#241a12', 9, false);
  }
  txt(p, 'DICUKUR', 190, 770, 38, '#7df9ff');
  txt(p, 'KONTROL', 410, 770, 38, '#ff8fa3');
  if (f > 700) txt(p, 'SAMA!', 300, 540, 64, '#39ff9a');
};
const drawKirim = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#12365e');
  const pulse = 1 + Math.sin(f * 0.18) * 0.05;
  p.ell(300, 430, 130 * pulse, 130 * pulse, '#ffe98a', 14);
  txt(p, '!', 300, 430, 130, '#e83a4f');
  txt(p, 'TAKUT CUKUR?', 300, 640, 48, '#ffffff');
  txt(p, 'KIRIM KE DIA', 300, 725, 52, '#39ff9a');
  txt(p, 'SEBELUM CUKUR LAGI', 300, 805, 31, '#ffe98a');
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, [-22.5, DECK + 0.08, 0.50], 1.22, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('hair-razor', drawHook(f))];
    case 'tes': return [P('tes-12', drawTes(f))];
    case 'ujung': return [P('tip-compare', drawUjung(f))];
    case 'akar': return [P('follicle', drawAkar(f))];
    case 'bukti': return [P('legs-1970', drawBukti(f))];
    case 'kirim': return [P('share', drawKirim(f))];
    case 'loop': return [P('hair-razor-loop', drawHook(5))];
    default: return [];
  }
};
