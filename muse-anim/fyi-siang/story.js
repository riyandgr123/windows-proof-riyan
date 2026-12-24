// FYI pagi 24 Des 2026 — perjalanan pulang terasa 22% lebih cepat.
// Custom story riyenz30 stickman kit via Windows GitHub Actions.
// VO Ardi terolah 39,42 dtk, 24 fps, TOTAL 960 frame (audio -shortest),
// loop visual kembali ke hook sejak frame 890.
// Audit teks panel: chars x 0,66 x size <= 400 untuk semua label.
export const FPS = 24, TOTAL = 960, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 100, light: 'day' },
  { id: 'tes', a: 101, b: 230, light: 'day' },
  { id: 'peneliti', a: 231, b: 395, light: 'day' },
  { id: 'rute', a: 396, b: 490, light: 'day' },
  { id: 'pergi', a: 491, b: 642, light: 'day' },
  { id: 'pulang', a: 643, b: 769, light: 'day' },
  { id: 'kirim', a: 770, b: 872, light: 'day' },
  { id: 'loop', a: 873, b: 959, light: 'day' },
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
const CAMS = { hook: CAM(0, 100), tes: CAM(101, 230), peneliti: CAM(231, 395), rute: CAM(396, 490),
               pergi: CAM(491, 642), pulang: CAM(643, 769), kirim: CAM(770, 872), loop: CAM(873, 959) };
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
    case 'tes': hero({ expr: 'neutral', L: 'point', R: 'cheek', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'peneliti': hero({ expr: 'neutral', L: 'point', R: 'cheek', look: 0.4, headTilt: 5 }); break;
    case 'rute': hero({ expr: 'shock', L: 'point', R: 'cheek', look: 0.3, headTilt: q(3 * Math.sin(f * 0.28), 1) }); break;
    case 'pergi': hero({ expr: 'neutral', L: 'belly', R: 'cheek', look: 0.2, headTilt: 8 }); break;
    case 'pulang': hero({ expr: 'shock', L: 'point', R: 'wave', bob: q(Math.abs(Math.sin(f * 0.3)) * 0.02, 3) }); break;
    case 'kirim': hero({ expr: 'smile', L: 'point', R: 'wave', look: 0.2 }); break;
    case 'loop': hero(f >= 890
      ? { expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }
      : { expr: 'neutral', L: 'point', R: 'cheek', look: 0.3 }); break;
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
// Panel canvas 600x1000, panel w=440 centered x=300 -> x 80..520, y 190..810.
const panel = (p, x, y, w, h, fill = '#bfe8ff') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
const sunClouds = (p, f, yy = 262) => {
  p.ell(455, yy, 38, 38, '#ffd93d', 10);
  for (let i = 0; i < 3; i++) {
    const cx = 140 + i * 130 + 10 * Math.sin(f * 0.03 + i * 2);
    p.ell(cx, yy + (i % 2) * 26, 42, 20, '#ffffff', 8);
    p.ell(cx + 30, yy - 10 + (i % 2) * 26, 30, 17, '#ffffff', 8);
  }
};
// Jalan perspektif + mobil bergerak mendekat (payoff proses frame 0).
const roadCar = (p, f, speed = 1) => {
  p.poly([[80,810],[520,810],[520,640],[80,640]], '#7ec850', 8);
  p.poly([[215,810],[385,810],[330,640],[270,640]], '#3d3d4d', 8);
  for (let i = 0; i < 5; i++) {
    const t = ((f * 0.012 * speed + i * 0.2) % 1);
    const y = 648 + t * 155, w = 4 + t * 14, h = 8 + t * 26;
    p.poly([[300-w/2,y],[300+w/2,y],[300+w/2,y+h],[300-w/2,y+h]], '#ffe98a', 6);
  }
  const bob = 3 * Math.sin(f * 0.5);
  const cy = 700 + bob;
  p.poly([[205,cy+55],[395,cy+55],[380,cy-5],[220,cy-5]], '#e83a4f', 12);
  p.poly([[238,cy-5],[362,cy-5],[340,cy-52],[260,cy-52]], '#ff8fa3', 12);
  p.poly([[252,cy-46],[292,cy-46],[292,cy-12],[240,cy-12]], '#bfe8ff', 8);
  p.poly([[308,cy-46],[348,cy-46],[360,cy-12],[308,cy-12]], '#bfe8ff', 8);
  p.ell(238, cy + 58, 26, 26, '#160f24', 10);
  p.ell(362, cy + 58, 26, 26, '#160f24', 10);
  p.ell(238, cy + 58, 11, 11, '#ffffff', 6);
  p.ell(362, cy + 58, 11, 11, '#ffffff', 6);
};
const clock = (p, cx, cy, r, f, fast) => {
  p.ell(cx, cy, r, r, '#ffffff', 12);
  p.ell(cx, cy, r - 12, r - 12, '#fff7d6', 8);
  const a = f * (fast ? 0.22 : 0.07);
  p.line([[cx, cy], [cx + Math.cos(a) * (r - 26), cy + Math.sin(a) * (r - 26)]], '#e83a4f', 9, false);
  p.line([[cx, cy], [cx + Math.cos(a / 6) * (r - 44), cy + Math.sin(a / 6) * (r - 44)]], '#160f24', 11, false);
  p.ell(cx, cy, 8, 8, '#160f24', 6);
};
const drawHook = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#bfe8ff');
  p.ell(462, 330, 34, 34, '#ffd93d', 10);
  p.ell(138, 330, 40, 19, '#ffffff', 8);
  roadCar(p, f, 1.6);
  clock(p, 300, 415, 78, f, true);
  txt(p, 'PULANG 22%', 300, 268, 50, '#ffe98a');
  const s = 1 + 0.04 * Math.sin(f * 0.3);
  txt(p, 'LEBIH CEPAT?!', 300, 575, 44 * s, '#ffffff');
};
const drawTes = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#fff3d6');
  txt(p, 'TES JUJUR', 300, 262, 54, '#e8641e');
  const bob1 = Math.sin(f * 0.16) * 8, bob2 = Math.sin(f * 0.16 + 2) * 8;
  panel(p, 205, 465 + bob1, 165, 230, '#ff8fa3');
  txt(p, '0', 205, 425 + bob1, 74, '#160f24');
  txt(p, 'MENIT', 205, 500 + bob1, 28, '#ffffff');
  panel(p, 395, 465 + bob2, 165, 230, '#39c98a');
  txt(p, '10+', 395, 425 + bob2, 66, '#160f24');
  txt(p, 'MENIT', 395, 500 + bob2, 28, '#ffffff');
  txt(p, 'TULIS ANGKA', 300, 680, 46, '#160f24');
  txt(p, 'LEBIH CEPAT?', 300, 748, 42, '#e83a4f');
};
const drawPeneliti = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#d6f2ff');
  sunClouds(p, f);
  txt(p, 'BUS + SEPEDA', 300, 352, 42, '#160f24');
  // bus kiri bergerak
  const bx = 205 + 12 * Math.sin(f * 0.06);
  p.poly([[bx-85,560],[bx+85,560],[bx+85,450],[bx-85,450]], '#ffd93d', 12);
  for (let i = 0; i < 3; i++) p.poly([[bx-68+i*48,505],[bx-32+i*48,505],[bx-32+i*48,465],[bx-68+i*48,465]], '#bfe8ff', 8);
  p.ell(bx - 48, 565, 20, 20, '#160f24', 8);
  p.ell(bx + 48, 565, 20, 20, '#160f24', 8);
  // sepeda kanan
  const sx = 415 + 10 * Math.sin(f * 0.09 + 2);
  p.ell(sx - 42, 560, 30, 30, '#160f24', 8);
  p.ell(sx + 42, 560, 30, 30, '#160f24', 8);
  p.line([[sx-42,560],[sx-5,505],[sx+42,560],[sx-42,560]], '#e83a4f', 10, false);
  p.line([[sx-5,505],[sx-12,478]], '#160f24', 9, false);
  txt(p, 'PULANG SINGKAT', 300, 668, 40, '#e8641e');
  txt(p, 'HASILNYA SAMA', 300, 735, 40, '#160f24');
};
const drawRute = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#e8ffd6');
  txt(p, 'BUKAN HAFAL', 300, 262, 46, '#160f24');
  txt(p, 'JALAN!', 300, 322, 54, '#e83a4f');
  // peta rute A -> B dua jalur
  p.ell(150, 470, 34, 34, '#e8641e', 10);
  txt(p, 'A', 150, 470, 40, '#ffffff');
  p.ell(450, 470, 34, 34, '#39c98a', 10);
  txt(p, 'B', 450, 470, 40, '#ffffff');
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, x = 184 + t * 232;
    p.ell(x, 420 - Math.sin(t * Math.PI) * 55, 7, 7, '#3a90d9', 6);
    p.ell(x, 520 + Math.sin(t * Math.PI) * 55, 7, 7, '#e83a4f', 6);
  }
  const t = (f % 90) / 90;
  p.ell(184 + t * 232, 520 + Math.sin(t * Math.PI) * 55, 16, 16, '#160f24', 8);
  txt(p, 'RUTE DIGANTI', 300, 680, 44, '#160f24');
  txt(p, 'EFEK TETAP ADA', 300, 748, 40, '#e8641e');
};
const bar = (p, x, y, w, label, col, f, grow) => {
  txt(p, label, 300, y - 38, 36, '#160f24');
  panel(p, 300, y + 12, 360, 44, '#ffffff');
  const ww = w * grow;
  if (ww > 8) p.poly([[124, y - 6], [124 + ww, y - 6], [124 + ww, y + 30], [124, y + 30]], col, 8);
};
const drawPergi = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#ffe3d6');
  txt(p, 'EKSPEKTASIMU', 300, 262, 44, '#e83a4f');
  txt(p, 'PERGI:', 300, 330, 42, '#160f24');
  const g = ramp(f, 520, 600);
  bar(p, 300, 430, 150, 'KIRA CEPAT', '#39c98a', f, 1);
  bar(p, 300, 580, 340 * g, 'TERNYATA LAMA', '#e83a4f', f, 1);
  txt(p, 'TERASA MENYIKSA', 300, 742, 36, '#e83a4f');
};
const drawPulang = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#d6ffe8');
  txt(p, 'PULANG:', 300, 262, 48, '#160f24');
  const g = ramp(f, 670, 740);
  bar(p, 300, 375, 340, 'SIAP LAMA', '#e83a4f', f, 1);
  bar(p, 300, 525, 210 * g, 'BIASA SAJA', '#39c98a', f, 1);
  clock(p, 300, 665, 52, f, true);
  txt(p, 'KOK SAMPAI?!', 300, 768, 42, '#e8641e');
};
const drawKirim = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#bfe8ff');
  sunClouds(p, f);
  txt(p, 'TEMANMU', 300, 352, 52, '#160f24');
  roadCar(p, f, 1.2);
  txt(p, 'TES DIA BESOK', 300, 575, 42, '#ffffff');
};
const drawLoop = (f) => (p) => {
  if (f >= 890) return drawHook(f - 890)(p);
  panel(p, 300, 500, 440, 620, '#fff3d6');
  txt(p, 'JADI?', 300, 292, 64, '#e8641e');
  clock(p, 300, 470, 92, f, true);
  txt(p, 'BERAPA MENIT', 300, 645, 44, '#160f24');
  txt(p, 'LEBIH CEPAT?', 300, 715, 44, '#e83a4f');
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, [-22.5, DECK + 0.08, 0.50], 1.22, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('road-hook', drawHook(f))];
    case 'tes': return [P('tes-angka', drawTes(f))];
    case 'peneliti': return [P('bus-sepeda', drawPeneliti(f))];
    case 'rute': return [P('rute-ab', drawRute(f))];
    case 'pergi': return [P('ekspektasi-pergi', drawPergi(f))];
    case 'pulang': return [P('ekspektasi-pulang', drawPulang(f))];
    case 'kirim': return [P('kirim-teman', drawKirim(f))];
    case 'loop': return [P('loop-tes', drawLoop(f))];
    default: return [];
  }
};
