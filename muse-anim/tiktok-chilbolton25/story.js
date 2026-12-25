// TikTok Teori Gelap slot siang 25 Des 2026 — Chilbolton / balasan Arecibo
// REVISI 1 (QC stills 62/100 ditolak): TANPA panel papan tulis. Setiap beat
// kejadian diperankan di dunia adegan (piringan radio besar di lanskap, berkas
// sinyal ke M13, ladang gandum dengan wajah/grid terungkap di tanaman, dua
// kejadian teori berhadapan). Panel kecil hanya label FAKTA/TEORI; angka/label
// lain chip kecil menempel objek/berkas, margin aman, tak tumpang tindih.
// Kamera dekat/rendah seragam semua beat (hero skala hook, lantai kayu hanya
// strip bawah), hero bereaksi (kaget) bukan menunjuk panel.
// VO Ardi cadangan terolah 57,08 dtk, 24fps, 1371 frame. Beat timing sama.
// Hero tajam, DOF latar saja. 2.5D: langit/lanskap jauh, kejadian tengah,
// gandum foreground. Reveal 4-8 frame sebelum kata pemicu VO.
export const FPS = 24, TOTAL = 1371, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 61,   light: 'night' },
  { id: 'arecibo',a: 62,   b: 355,  light: 'dusk' },
  { id: 'isi',    a: 356,  b: 533,  light: 'ember' },
  { id: 'chilbolton',a: 534,b: 689, light: 'night' },
  { id: 'grid',   a: 690,  b: 875,  light: 'dusk' },
  { id: 'fakta',  a: 876,  b: 1153, light: 'ember' },
  { id: 'teori',  a: 1154, b: 1370, light: 'night' },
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
const HERO = [-21.5, DECK, -0.60];
// Kamera dekat + rendah SERAGAM: fakta/teori/debat tidak lagi mundur jauh.
// Hero tetap skala hook, kaki menapak dekat strip bawah, lantai kayu menyusut.
const CAM = (a, b, dx = 0, roll = 0) => [
  { f: a, pos: [-17.7 + dx, 7.46, 0.30], look: [-21.55, 7.27, -0.08], fov: 41 },
  { f: b, pos: [-18.0 + dx, 7.43, 0.26], look: [-21.55, 7.25, -0.08], fov: 40, roll },
];
const CAMS = {
  hook: CAM(0, 61), arecibo: CAM(62, 355, 0.08), isi: CAM(356, 533, -0.06, 0.7),
  chilbolton: CAM(534, 689, 0.05), grid: CAM(690, 875, -0.04, -0.7),
  fakta: CAM(876, 1153, 0.06), teori: CAM(1154, 1370, -0.02),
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
const HERO_OUTFIT = { tunic: '#c22e3a', skin: '#f5c9a0', hair: '#120e0c' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'night' ? '#d8e2ff' : '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  // Ekspresi terbaca kaget di semua beat (bukan squint/stubborn datar);
  // tangan bereaksi/meraih kejadian, TIDAK menunjuk panel.
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); break;
    case 'arecibo': hero({ expr: 'shock', L: 'temple', R: 'reach', look: 0.4, headTilt: q(5 * Math.sin(f * 0.22), 1) }); break;
    case 'isi': hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, headTilt: q(6 * Math.sin(f * 0.3), 1) }); break;
    case 'chilbolton': hero({ expr: 'shock', L: 'reach', R: 'cheek', look: 0.4, headTilt: q(5 * Math.sin(f * 0.26), 1) }); break;
    case 'grid': hero({ expr: 'shock', L: 'cheek', R: 'hip', look: -0.2, headTilt: q(4 * Math.sin(f * 0.24), 1) }); break;
    case 'fakta': hero({ expr: 'shock', L: 'reach', R: 'cheek', look: -0.3, headTilt: q(5 * Math.sin(f * 0.2), 1) }); break;
    case 'teori': hero({ expr: 'shock', L: 'wave', R: 'cheek', look: 0.2, headTilt: q(4 * Math.sin(f * 0.28), 1) }); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Pen space 600x1000. Zona kunci x 110-530, teks y 90-880: margin aman
// dari tepi frame dan dari hero di kanan. Scene full-bleed menutup lantai.
const txt = (p, t, x, y, size, col = '#ffffff') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const rect = (p, x, y, w, h, fill) =>
  p.poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], fill, 6);
// Chip label kecil menempel objek/berkas (bukan panel): latar gelap menutup
// bintang/gandum di belakang huruf, lebar dihitung dari panjang teks.
const chip = (p, t, x, y, size, col = '#ffffff', bg = '#101a38') => {
  const w = t.length * size * 0.70 + 34, h = size + 26;
  rect(p, x, y, w, h, bg); txt(p, t, x, y + 1, size, col);
};
const leader = (p, x1, y1, x2, y2, col = '#ffe98a') => {
  p.line([[x1, y1], [x2, y2]], col, 5, false); p.dot(x2, y2, 7, col);
};
const sky = (p, top, hor, horizon) => {
  rect(p, 300, horizon / 2, 620, horizon + 20, top);
  rect(p, 300, horizon - 45, 620, 90, hor);
};
const stars = (p, f, yMax = 300) => { for (let i = 0; i < 16; i++) {
  const x = 95 + ((i * 97) % 425), y = 65 + ((i * 61) % Math.max(40, yMax - 65));
  p.dot(x, y, 3 + (i % 3), i % 3 ? '#ffffff' : '#ffe98a'); } };
const hills = (p, y, col) => {
  p.poly([[0, y], [130, y - 85], [300, y - 25], [455, y - 95], [620, y - 30], [620, y + 30], [0, y + 30]], col, 6);
};
// Ladang gandum perspektif: tanah, baris tanaman menyempit ke horizon,
// petak terinjak terang tempat formasi muncul.
const field = (p, horizon, dark = '#4a3a14', light = '#8a6a1e') => {
  rect(p, 300, (horizon + 1010) / 2, 620, 1010 - horizon, dark);
  for (let i = -4; i <= 4; i++)
    p.line([[300 + i * 42, horizon + 8], [300 + i * 150, 1005]], light, 7, false);
  for (let i = 0; i < 4; i++) {
    const y = horizon + 70 + i * ((950 - horizon) / 4);
    p.line([[0, y], [620, y]], light, 5, false);
  }
};
const wheat = (p, x, y, h, sway = 0) => {
  p.line([[x, y], [x + sway, y - h]], '#c9a227', 6, false);
  for (let i = 0; i < 4; i++) {
    p.dot(x + sway - 9, y - h + 12 + i * 16, 7, '#e8c85a');
    p.dot(x + sway + 9, y - h + 12 + i * 16, 7, '#e8c85a');
  }
};
// Gandum foreground tepi bawah/samping saja: tidak menutup formasi/teks tengah.
const wheatFore = (p, f) => {
  [55, 105, 520, 565].forEach((x, i) => wheat(p, x, 995, 190 + (i % 2) * 45, Math.sin(f * 0.12 + i) * 8));
  [160, 250, 350, 450].forEach((x, i) => wheat(p, x, 1000, 95 + (i % 2) * 25, Math.sin(f * 0.12 + i + 4) * 6));
};
const person = (p, cx, cy, sc, col) => {
  p.dot(cx, cy - 52 * sc, 24 * sc, '#f5c9a0');
  p.poly([[cx - 26 * sc, cy + 58 * sc], [cx - 18 * sc, cy - 24 * sc], [cx + 18 * sc, cy - 24 * sc], [cx + 26 * sc, cy + 58 * sc]], col, 7);
};
const dish = (p, cx, cy, sc = 1, col = '#dfe8f2') => {
  p.arc(cx, cy, 120 * sc, 62 * sc, 15, 165, 16, col);
  p.line([[cx - 116 * sc, cy + 16 * sc], [cx, cy - 66 * sc]], '#9fb4c8', 7, false);
  p.line([[cx + 116 * sc, cy + 16 * sc], [cx, cy - 66 * sc]], '#9fb4c8', 7, false);
  p.line([[cx, cy + 40 * sc], [cx, cy - 66 * sc]], '#9fb4c8', 7, false);
  p.dot(cx, cy - 66 * sc, 11 * sc, '#ff5c3a');
  p.poly([[cx - 16 * sc, cy + 118 * sc], [cx + 16 * sc, cy + 118 * sc], [cx + 7 * sc, cy + 44 * sc], [cx - 7 * sc, cy + 44 * sc]], '#5a6a7a', 7);
};
const signal = (p, f, cx, cy) => {
  for (let i = 0; i < 3; i++) {
    const r = 34 + ((f * 3 + i * 34) % 102);
    p.arc(cx, cy, r, r * 0.62, 205, 335, 8, '#7df9ff');
  }
};
// Berkas sinyal dunia adegan + bit persegi berjalan di dalamnya.
const beam = (p, f, x1, y1, x2, y2, w1 = 26, w2 = 74, grow = 1) => {
  const ex = lerp(x1, x2, grow), ey = lerp(y1, y2, grow);
  const dx = ex - x1, dy = ey - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  p.poly([[x1 + nx * w1 / 2, y1 + ny * w1 / 2], [ex + nx * w2 / 2, ey + ny * w2 / 2],
          [ex - nx * w2 / 2, ey - ny * w2 / 2], [x1 - nx * w1 / 2, y1 - ny * w1 / 2]], '#1d5a74', 4);
  p.line([[x1, y1], [ex, ey]], '#bdf3ff', 9, false);
  for (let i = 0; i < 6; i++) {
    const t = ((f * 0.008) + i / 6) % 1;
    if (t > grow) continue;
    const bx = lerp(x1, x2, t), by = lerp(y1, y2, t), s = 7 + t * 8;
    rect(p, bx, by, s, s, i % 2 ? '#7df9ff' : '#ffe98a');
  }
  p.dot(ex, ey, Math.min(16, Math.max(10, w2 * 0.34)), '#bdf3ff'); // kepala berkas berjalan
};
const cluster = (p, cx, cy) => { // gugus bintang M13
  [[0, 0, 15], [-34, 14, 9], [32, 18, 10], [-18, -26, 8], [24, -22, 9], [2, 34, 8]]
    .forEach(([dx, dy, r]) => p.dot(cx + dx, cy + dy, r, '#fff3c4'));
  p.arc(cx, cy, 58, 44, 0, 360, 5, '#7df9ff');
};
const GRID_HUMAN = [
  '0010001000', '0010001000', '0111111110', '0010001000', '0011111100',
  '0101001010', '1001001001', '0010001000', '0010001000', '0100000010',
];
const GRID_ALIEN = [
  '0111111110', '1111111111', '1101001011', '1111111111', '0011111100',
  '0001001000', '0011111100', '0101001010', '0010001000', '0100000010',
];
// Grid terinjak di tanaman: sel gepeng perspektif ladang (cellH < cell).
const gridMsg = (p, cx, cy, cell, alien = false, glow = '#39d5ff', cellH = null) => {
  const rows = alien ? GRID_ALIEN : GRID_HUMAN, ch = cellH || cell;
  rows.forEach((row, r) => {
    [...row].forEach((c, i) => {
      const x = cx + (i - 4.5) * cell, y = cy + (r - 4.5) * ch;
      if (c === '1') rect(p, x, y, cell - 4, ch - 3, glow);
      else p.dot(x, y, 3, '#5a4a22');
    });
  });
};
const facePix = (p, cx, cy, cell, rowsShown = 7) => {
  const rows = ['0111110', '1111111', '1101011', '1111111', '1011101', '1111111', '0111110'];
  const ch = cell * 0.58;
  rows.slice(0, rowsShown).forEach((row, r) => [...row].forEach((c, i) => {
    if (c === '1') rect(p, cx + (i - 3) * cell, cy + (r - 3) * ch, cell - 4, ch - 3, '#f2d06b');
  }));
  if (rowsShown >= 4) { // mata + mulut gelap terbaca di wajah terinjak
    p.ell(cx - cell * 1.15, cy - ch * 0.9, cell * 0.52, ch * 0.62, '#2a1e08', 4);
    p.ell(cx + cell * 1.15, cy - ch * 0.9, cell * 0.52, ch * 0.62, '#2a1e08', 4);
    p.ell(cx, cy + ch * 1.25, cell * 0.85, ch * 0.5, '#2a1e08', 4);
  }
};

// HOOK: wajah piksel + grid terbaca di ladang gandum sungguhan, teks hook tetap.
const drawHook = (f) => (p) => {
  sky(p, '#101a38', '#2c3a66', 470); stars(p, f, 140);
  hills(p, 470, '#1d2c1e'); field(p, 470, '#3d2f10', '#7a5c18');
  p.dot(150, 322, 12, '#ffe98a'); beam(p, f, 150, 322, 440, 645, 12, 40, 1); // berkas jauh jatuh ke formasi
  p.ell(195, 705, 145, 82, '#a8842c', 6); facePix(p, 195, 700, 28);
  p.ell(440, 718, 100, 62, '#8a6a1e', 6); gridMsg(p, 440, 715, 17, true, '#39d5ff', 10);
  wheatFore(p, f);
  txt(p, 'PESAN KE BINTANG...', 320, 185, 30, '#ff5c3a');
  txt(p, 'DIBALAS DI GANDUM?', 320, 252, 32, '#ffe98a');
};
// ARECIBO: piringan radio BESAR di lanskap Puerto Rico memancarkan berkas
// ke M13; tanggal di langit, angka menempel berkas saat diucapkan.
const drawArecibo = (f) => (p) => {
  sky(p, '#2c2c5e', '#b06a5e', 640); stars(p, f, 260);
  hills(p, 640, '#3a2c3e');
  rect(p, 300, 835, 620, 380, '#2e2418'); // tanah lanskap
  // palem Puerto Rico tepi scene
  [[105, 845], [505, 855]].forEach(([x, y]) => {
    p.line([[x, y], [x + 16, y - 225]], '#4a3420', 12, false);
    for (let i = 0; i < 5; i++) p.arc(x + 16, y - 225, 68, 38, 180 + i * 36, 225 + i * 36, 8, '#2e6e3a');
  });
  dish(p, 285, 705, 1.72); // piringan memenuhi frame
  if (f >= 172) beam(p, f, 285, 592, 468, 205, 30, 86, ramp(f, 172, 215));
  signal(p, f, 285, 592);
  if (f >= 250) cluster(p, 468, 190);
  chip(p, '16 NOV 1974', 265, 125, 36, '#ffe98a');
  chip(p, 'ARECIBO', 285, 845, 34, '#7df9ff');
  if (f >= 194 && f < 285) chip(p, '1.679 BIT', 372, 432, 36, '#ffe98a', '#14324a');
  if (f >= 258) chip(p, 'M13', 452, 105, 34, '#ff8fa3');
  if (f >= 285) { chip(p, '25.000', 368, 318, 40, '#7df9ff', '#14324a');
                  chip(p, 'TAHUN CAHAYA', 368, 388, 28, '#ffffff', '#14324a'); }
};
// ISI PESAN: ikon unsur/DNA/manusia/tata surya berjalan di dalam berkas,
// yang disebut VO menyala + label chip di samping ikonnya.
const drawIsi = (f) => (p) => {
  sky(p, '#33182e', '#7a3a34', 700); stars(p, f, 240);
  hills(p, 700, '#2c1e26'); rect(p, 300, 870, 620, 300, '#241a14');
  beam(p, f, 170, 845, 492, 165, 54, 96, 1);
  cluster(p, 492, 150);
  dish(p, 165, 885, 0.82);
  // unsur kehidupan di berkas
  p.dot(188, 712, 20, '#39d5ff'); p.dot(228, 682, 14, '#ff8fa3'); p.dot(222, 738, 12, '#e8c85a');
  if (f >= 364 && f < 402) p.arc(208, 712, 52, 44, 0, 360, 7, '#ffe98a');
  if (f >= 364) chip(p, 'UNSUR', 185, 792, 30, '#7df9ff', '#14324a');
  // DNA di berkas
  for (let i = 0; i < 7; i++) {
    const y = 545 + i * 24, dx = Math.sin(i * 1.1 + f * 0.1) * 28;
    p.dot(272 + dx, y, 10, '#ff5c3a'); p.dot(272 - dx, y, 10, '#39d5ff');
    p.line([[272 - dx, y], [272 + dx, y]], '#ffffff', 4, false);
  }
  if (f >= 394 && f < 428) p.arc(272, 617, 54, 86, 0, 360, 7, '#ffe98a');
  if (f >= 394) chip(p, 'DNA', 168, 618, 32, '#ff8fa3', '#14324a');
  // manusia di berkas
  person(p, 338, 468, 0.95, '#2e4a8a');
  if (f >= 420 && f < 459) p.arc(338, 468, 56, 84, 0, 360, 7, '#ffe98a');
  if (f >= 420) chip(p, 'MANUSIA', 205, 468, 30, '#7df9ff', '#14324a');
  // tata surya di berkas, orbit utuh di dalam frame
  p.dot(408, 332, 19, '#ffd23a');
  [40, 62].forEach((r, i) => { p.arc(408, 332, r, r * 0.42, 0, 360, 5, '#9fd8e8');
    p.dot(408 + Math.cos(f * 0.05 + i * 2.1) * r, 332 + Math.sin(f * 0.05 + i * 2.1) * r * 0.42, 9 - i * 2, ['#39d5ff', '#ff8fa3'][i]); });
  if (f >= 451 && f < 490) p.arc(408, 332, 76, 48, 0, 360, 7, '#ffe98a');
  if (f >= 451) chip(p, 'TATA SURYA', 300, 238, 28, '#ffe98a', '#14324a');
  if (f >= 482) chip(p, 'TELESKOP', 322, 845, 30, '#7df9ff');
};
// CHILBOLTON: ladang gandum samping observatorium, wajah piksel terungkap
// baris demi baris di tanaman saat VO menyebutnya.
const drawChilbolton = (f) => (p) => {
  sky(p, '#101a38', '#2c3a66', 430); stars(p, f, 200);
  hills(p, 430, '#1d2c1e');
  dish(p, 448, 352, 0.88); signal(p, f, 448, 294); // observatorium latar
  field(p, 455, '#3d2f10', '#7a5c18');
  const rows = f < 600 ? 2 : f < 632 ? 4 : f < 656 ? 6 : 7;
  p.ell(225, 725, 180, 105, '#a8842c', 6); facePix(p, 225, 718, 34, rows);
  if (f >= 656) { p.ell(462, 782, 78, 46, '#8a6a1e', 6); gridMsg(p, 462, 780, 13, true, '#39d5ff', 8); }
  wheatFore(p, f);
  chip(p, 'AGU 2001', 225, 118, 36, '#ffe98a');
  chip(p, 'CHILBOLTON', 330, 198, 30, '#7df9ff');
  if (f >= 648) chip(p, 'WAJAH PIKSEL!', 290, 562, 34, '#ff5c3a', '#2a1408');
};
// GRID: formasi persegi terinjak di ladang dari atas; silikon (titik unsur
// oranye), kepala besar (lingkar), planet beda ditandai label terpisah
// kiri-atas / kanan-atas / kanan-bawah, reveal ikut kata VO.
const drawGrid = (f) => (p) => {
  sky(p, '#2c2c5e', '#8a5a52', 300); stars(p, f, 170); hills(p, 300, '#3a2c3e');
  field(p, 300, '#453410', '#8a6a1e');
  // baris unsur di atas formasi, satu titik oranye = silikon
  for (let i = 0; i < 6; i++) p.dot(195 + i * 42, 392, 13, i === 0 ? '#ff8c2e' : '#39d5ff');
  p.ell(315, 585, 215, 150, '#a8842c', 6);
  gridMsg(p, 315, 585, 34, true, '#39d5ff', 25);
  if (f >= 769) { p.arc(195, 392, 30, 30, 0, 360, 8, '#ff5c3a');
    chip(p, '+ SILIKON', 228, 252, 30, '#ffb46c', '#2a1408');
    leader(p, 205, 285, 195, 360, '#ffb46c'); }
  if (f >= 799) { p.arc(315, 500, 158, 62, 0, 360, 8, '#ff5c3a');
    chip(p, 'KEPALA', 440, 228, 30, '#7df9ff', '#14324a');
    chip(p, 'BESAR', 440, 286, 30, '#7df9ff', '#14324a');
    leader(p, 420, 320, 400, 455, '#7df9ff'); }
  if (f >= 826) { p.dot(478, 712, 20, '#b48ce8'); p.arc(478, 712, 38, 14, 0, 360, 6, '#e8c85a');
    chip(p, 'PLANET BEDA', 405, 842, 26, '#e8c8ff', '#241432');
    leader(p, 455, 800, 475, 745, '#e8c8ff'); }
  wheatFore(p, f);
  chip(p, 'MIRIP, TAPI DIUBAH', 320, 118, 30, '#ffe98a');
};
// FAKTA: berkas asli baru seujung jalan (segmen terang pendek) menuju bintang
// jauh di ujung jalur titik-titik; skala 27 vs 25.000 terbaca visual.
const drawFakta = (f) => (p) => {
  sky(p, '#241428', '#5e2e34', 720); stars(p, f, 330);
  hills(p, 720, '#2c1e26'); rect(p, 300, 880, 620, 280, '#241a14');
  // jalur total ke M13: titik-titik redup sepanjang jalan
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    p.dot(lerp(197, 468, t), lerp(742, 198, t), 4, '#5a7a9a');
  }
  cluster(p, 468, 185);
  dish(p, 190, 812, 1.02); signal(p, f, 190, 745);
  beam(p, f, 197, 742, 468, 198, 34, 44, 0.16); // baru seujung jalan
  chip(p, 'FAKTA', 190, 112, 34, '#ffe98a', '#2a1408');
  chip(p, 'TARGET 25.000', 368, 300, 30, '#ff8fa3', '#14324a');
  chip(p, 'TAHUN CAHAYA', 368, 368, 28, '#ffffff', '#14324a');
  if (f >= 928) { chip(p, 'BARU 27', 255, 612, 36, '#7df9ff', '#14324a');
    leader(p, 238, 645, 225, 680, '#7df9ff'); }
  if (f >= 984) { chip(p, 'SETI', 368, 812, 30, '#ffe98a'); leader(p, 315, 812, 285, 800, '#ffe98a'); }
  if (f >= 1008 && f < 1090) chip(p, 'TAK ADA BUKTI', 320, 478, 34, '#7df9ff', '#14324a');
  if (f >= 1090) chip(p, 'TAK ADA YANG NGAKU', 320, 478, 30, '#ff8fa3', '#14324a');
};
// TEORI + DEBAT: dua kejadian kecil berhadapan di ladang yang sama — berkas
// dibalas dari dekat (kiri) vs manusia meratakan gandum papan+tali (kanan).
const drawTeori = (f) => (p) => {
  const debat = f >= 1263;
  const leftOn = debat || f < 1223, rightOn = debat || f >= 1223;
  sky(p, '#101a38', '#2c3a66', 470); stars(p, f, 220);
  hills(p, 470, '#1d2c1e'); field(p, 470, '#3d2f10', '#7a5c18');
  p.line([[322, 200], [322, 920]], '#8a9ab8', 5, false); // pemisah dua kubu
  // kiri: bola cahaya dekat membalas berkas ke grid di gandum
  p.dot(205, 305, 34, leftOn ? '#ffe98a' : '#8a7a4a');
  p.arc(205, 305, 58, 58, 0, 360, 7, leftOn ? '#7df9ff' : '#4a5a6a');
  beam(p, f, 205, 345, 215, 672, 30, 58, 1);
  p.ell(215, 712, 105, 58, '#a8842c', 6);
  gridMsg(p, 215, 710, 14, true, leftOn ? '#39d5ff' : '#2a6a8a', 9);
  // kanan: manusia meratakan gandum dengan papan + tali (papan menekan bob)
  const press = rightOn ? Math.abs(Math.sin(f * 0.14)) * 22 : 0;
  p.ell(432, 735, 105, 52, '#a8842c', 6);
  person(p, 402, 612, 1.25, rightOn ? '#3a6e4a' : '#2c4a34');
  p.line([[352, 742 - press], [508, 660 - press]], '#8a5a2e', 20, false); // papan
  p.line([[402, 600], [470, 682 - press]], '#e8d8b0', 6, false); // tali
  wheat(p, 512, 800, 120, -6); wheat(p, 352, 815, 105, 6);
  wheatFore(p, f);
  chip(p, 'TEORI', 320, 112, 38, '#ffe98a', '#2a1408');
  if (!debat) {
    chip(p, 'DIBALAS', 220, 805, 30, '#7df9ff', '#14324a');
    chip(p, 'DEKAT?', 220, 862, 30, '#7df9ff', '#14324a');
    chip(p, 'BUATAN', 420, 805, 30, '#ffb46c', '#2a1408');
    chip(p, 'MANUSIA?', 420, 862, 30, '#ffb46c', '#2a1408');
  } else {
    chip(p, 'TIM', 220, 805, 30, '#7df9ff', '#14324a');
    chip(p, 'BALASAN?', 220, 862, 30, '#7df9ff', '#14324a');
    chip(p, 'TIM', 420, 805, 30, '#ffb46c', '#2a1408');
    chip(p, 'MANUSIA?', 420, 862, 30, '#ffb46c', '#2a1408');
    chip(p, 'VS', 322, 470, 32, '#ffe98a');
    chip(p, 'KAMU TIM MANA?', 320, 192, 36, '#ffffff', '#2a1408');
  }
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, [-22.55, DECK + 0.12, 0.30], 1.18, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('ch-hook', drawHook(f))];
    case 'arecibo': return [P('ch-arecibo', drawArecibo(f))];
    case 'isi': return [P('ch-isi', drawIsi(f))];
    case 'chilbolton': return [P('ch-chilbolton', drawChilbolton(f))];
    case 'grid': return [P('ch-grid', drawGrid(f))];
    case 'fakta': return [P('ch-fakta', drawFakta(f))];
    case 'teori': return [P('ch-teori', drawTeori(f))];
    default: return [];
  }
};
