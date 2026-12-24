// FYI siang 24 Des 2026 — mitos menelan 8 laba-laba setahun saat tidur.
// Custom story riyenz30 stickman kit via Windows GitHub Actions.
// VO Ardi terolah 40,43 dtk, 24 fps, TOTAL 960 frame (audio -shortest),
// loop visual kembali ke hook sejak frame 890.
// Audit teks panel: chars x 0,66 x size <= 400 untuk semua label.
export const FPS = 24, TOTAL = 960, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 80, light: 'day' },
  { id: 'tes', a: 81, b: 268, light: 'day' },
  { id: 'hindar', a: 269, b: 361, light: 'day' },
  { id: 'getaran', a: 362, b: 481, light: 'day' },
  { id: 'sudut', a: 482, b: 574, light: 'day' },
  { id: 'wajah', a: 575, b: 680, light: 'day' },
  { id: 'mitos', a: 681, b: 789, light: 'day' },
  { id: 'kirim', a: 790, b: 959, light: 'day' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  day: { az: 8, el: 9, sky: '#7ec8f7', ground: '#8a6a4a', hemi: 0.6, sun: '#fff2cc', sunI: 1.0, fog: '#bfe3f7', fogNear: 60, fogFar: 760,
    skyTop: '#3a90d9', skyHor: '#ffe9b8', sunDisc: '#fff7d6', sunSize: 0.0035, sat: 1.08, gain: '#fff4e0', waterDeep: '#2a6ea8', waterShal: '#6ab8d9',
    glint: '#ffffff', vig: 0.3, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const HERO = [-21.5, DECK, -0.38];
const CAM = (a, b) => [ { f: a, pos: [-16.6, 7.7, 0.15], look: [-21.3, 7.2, 0.05], fov: 43 },
                        { f: b, pos: [-17.0, 7.65, 0.10], look: [-21.3, 7.2, 0.05], fov: 41 } ];
const CAMS = { hook: CAM(0, 80), tes: CAM(81, 268), hindar: CAM(269, 361), getaran: CAM(362, 481),
               sudut: CAM(482, 574), wajah: CAM(575, 680), mitos: CAM(681, 789), kirim: CAM(790, 959) };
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
const HERO_OUTFIT = { tunic: '#e8641e', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = '#fff4e0';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); break;
    case 'tes': hero({ expr: 'neutral', L: 'cheek', R: 'cheek', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'hindar': hero({ expr: 'shock', L: 'point', R: 'wave', look: 0.4, headTilt: 5 }); break;
    case 'getaran': hero({ expr: 'neutral', L: 'belly', R: 'cheek', look: 0.2, headTilt: q(3 * Math.sin(f * 0.28), 1) }); break;
    case 'sudut': hero({ expr: 'neutral', L: 'cheek', R: 'cheek', look: 0.3, headTilt: 8 }); break;
    case 'wajah': hero({ expr: 'shock', L: 'cheek', R: 'cheek', bob: q(Math.abs(Math.sin(f * 0.3)) * 0.02, 3) }); break;
    case 'mitos': hero({ expr: 'neutral', L: 'point', R: 'wave', look: 0.2 }); break;
    case 'kirim': hero(f >= 905
      ? { expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }
      : { expr: 'smile', L: 'cheek', R: 'wave', look: 0.2 }); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const txt = (p, t, x, y, size, col = '#ffffff') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.min(14, Math.max(6, size / 10)); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
// Panel canvas 600x1000, panel w=440 centered x=300 -> x 80..520, y 190..810.
const panel = (p, x, y, w, h, fill = '#bfe8ff') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
const moonStars = (p, f) => {
  for (let i = 0; i < 7; i++) {
    const sx = 120 + i * 52, sy = 215 + (i % 3) * 14 + 4 * Math.sin(f * 0.1 + i);
    p.ell(sx, sy, 6, 6, '#ffffff', 5);
  }
};
// Laba-laba besar: badan + kepala + 8 kaki bergerak + mata merah.
const spider = (p, cx, cy, s, f) => {
  for (let i = 0; i < 4; i++) {
    const w = Math.sin(f * 0.35 + i * 1.4) * 10 * s;
    const y0 = cy - 18 * s + i * 14 * s;
    p.line([[cx - 28 * s, y0], [cx - 78 * s, y0 - 34 * s + w], [cx - 108 * s, y0 + 26 * s + w]], '#160f24', Math.max(6, 11 * s), false);
    p.line([[cx + 28 * s, y0], [cx + 78 * s, y0 - 34 * s - w], [cx + 108 * s, y0 + 26 * s - w]], '#160f24', Math.max(6, 11 * s), false);
  }
  p.ell(cx, cy + 16 * s, 52 * s, 62 * s, '#3d2b5e', 12);
  p.ell(cx, cy - 34 * s, 34 * s, 32 * s, '#5e3d8a', 11);
  p.ell(cx - 14 * s, cy - 40 * s, 8 * s, 10 * s, '#ff3b3b', 6);
  p.ell(cx + 14 * s, cy - 40 * s, 8 * s, 10 * s, '#ff3b3b', 6);
  p.ell(cx - 16 * s, cy + 22 * s, 16 * s, 22 * s, '#8a6ad9', 7);
};
const bed = (p, f) => {
  p.poly([[95, 810], [505, 810], [505, 700], [95, 700]], '#e8641e', 10);
  p.poly([[95, 745], [505, 745], [505, 810], [95, 810]], '#3a90d9', 8);
  p.poly([[110, 700], [290, 700], [290, 640], [110, 640]], '#ffffff', 10);
  const br = 4 * Math.sin(f * 0.12);
  p.ell(200, 668 + br, 52, 40, '#f5c9a0', 10);
  p.ell(182, 660 + br, 6, 4, '#160f24', 5);
  p.ell(218, 660 + br, 6, 4, '#160f24', 5);
  p.ell(200, 688 + br, 16, 10, '#8a3b2e', 7);
  txt(p, 'Z z', 300, 625 + br, 34, '#ffffff');
};
const drawHook = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#2a2a5e');
  moonStars(p, f);
  const drop = 18 * Math.sin(f * 0.18);
  p.line([[300, 302], [300, 330 + drop]], '#ffffff', 5, false);
  spider(p, 300, 420 + drop, 1.15, f);
  bed(p, f);
  txt(p, '8 LABA-LABA', 300, 268, 50, '#ffe98a');
  const s = 1 + 0.04 * Math.sin(f * 0.3);
  txt(p, 'SETAHUN?!', 300, 575, 52 * s, '#ffffff');
};
const drawTes = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#fff3d6');
  txt(p, 'TES JUJUR', 300, 262, 54, '#e8641e');
  const opts = [['0', '#39c98a'], ['1', '#ffd93d'], ['8', '#ff8fa3']];
  opts.forEach(([n, col], i) => {
    const x = 160 + i * 140, bob = Math.sin(f * 0.16 + i * 2) * 8;
    panel(p, x, 470 + bob, 120, 220, col);
    txt(p, n, x, 470 + bob, 84, '#160f24');
  });
  txt(p, 'ANGKAMU?', 300, 665, 50, '#160f24');
  txt(p, '0, 1, ATAU 8?', 300, 740, 44, '#e83a4f');
};
const drawHindar = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#d6f2ff');
  txt(p, 'MENGHINDAR!', 300, 262, 42, '#e83a4f');
  const sx = 300 + 90 * Math.sin(f * 0.05);
  spider(p, sx, 430, 0.95, f);
  p.line([[150, 560], [450, 560]], '#160f24', 8, false);
  txt(p, 'BUKAN MENDEKAT', 300, 650, 36, '#160f24');
  txt(p, 'MANUSIA TIDUR', 300, 725, 38, '#e8641e');
};
const drawGetaran = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#ffe3d6');
  txt(p, 'GETARAN BAHAYA', 300, 262, 36, '#e83a4f');
  for (let i = 2; i >= 0; i--) {
    const r = 48 + i * 30 + 6 * Math.sin(f * 0.3 - i);
    p.ell(215, 490, r, r * 0.72, i % 2 ? '#ffd93d' : '#ff8fa3', 7);
  }
  p.ell(215, 490, 44, 38, '#f5c9a0', 10);
  p.ell(215, 510, 17, 11, '#8a3b2e', 7);
  txt(p, 'Zzz', 215, 418, 32, '#160f24');
  spider(p, 425, 455, 0.7, f);
  txt(p, 'NAPAS + DENGKUR', 300, 680, 34, '#160f24');
  txt(p, 'MEREKA KABUR', 300, 750, 42, '#e8641e');
};
const drawSudut = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#e8ffd6');
  txt(p, 'SUDUT RUANGAN', 300, 262, 36, '#160f24');
  p.line([[95, 330], [95, 620], [300, 620]], '#8a6a4a', 10, false);
  for (let i = 1; i <= 4; i++) p.line([[95, 330 + i * 42], [95 + i * 48, 330]], '#8a6a4a', 5, false);
  spider(p, 205, 450, 0.85, f);
  bed(p, f);
  txt(p, 'BUKAN MULUTMU', 300, 575, 36, '#e83a4f');
};
const drawWajah = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#2a2a5e');
  moonStars(p, f);
  txt(p, 'KAMU TERBANGUN', 300, 262, 36, '#ffe98a');
  const j = f % 48 < 8 ? 10 : 0;
  p.ell(300, 500 - j, 105, 100, '#f5c9a0', 12);
  p.ell(262, 478 - j, 14, 18, '#160f24', 7);
  p.ell(338, 478 - j, 14, 18, '#160f24', 7);
  p.ell(300, 545 - j, 30, 20, '#8a3b2e', 8);
  spider(p, 440, 360, 0.45, f);
  txt(p, 'SEBELUM MENELAN', 300, 700, 34, '#ffffff');
  txt(p, 'ITU PUN JARANG', 300, 765, 38, '#ff8fa3');
};
const drawMitos = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#fff3d6');
  txt(p, 'TIDAK DIUKUR!', 300, 262, 40, '#e83a4f');
  txt(p, '8', 300, 470, 160, '#160f24');
  const w = 150 + 10 * Math.sin(f * 0.2);
  p.line([[300 - w, 390], [300 + w, 555]], '#e83a4f', 20, false);
  p.line([[300 - w, 555], [300 + w, 390]], '#e83a4f', 20, false);
  txt(p, 'MITOS MENYEBAR', 300, 675, 36, '#160f24');
  txt(p, 'KARENA SERAM', 300, 750, 42, '#e8641e');
};
const drawKirim = (f) => (p) => {
  if (f >= 905) return drawHook(f - 905)(p);
  panel(p, 300, 500, 440, 620, '#2a2a5e');
  moonStars(p, f);
  txt(p, 'TEMANMU TAKUT?', 300, 300, 36, '#ffe98a');
  spider(p, 300, 475, 0.9, f);
  bed(p, f);
  txt(p, 'SEBELUM TIDUR', 300, 600, 38, '#ffffff');
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, [-22.5, DECK + 0.08, 0.50], 1.22, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('laba-hook', drawHook(f))];
    case 'tes': return [P('tes-angka', drawTes(f))];
    case 'hindar': return [P('laba-hindar', drawHindar(f))];
    case 'getaran': return [P('getaran', drawGetaran(f))];
    case 'sudut': return [P('sudut', drawSudut(f))];
    case 'wajah': return [P('wajah', drawWajah(f))];
    case 'mitos': return [P('mitos-8', drawMitos(f))];
    case 'kirim': return [P('kirim-teman', drawKirim(f))];
    default: return [];
  }
};
