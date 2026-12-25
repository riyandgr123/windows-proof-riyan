// TikTok Teori Gelap slot siang 25 Des 2026 — Chilbolton / balasan Arecibo
// REVISI 2 (terakhir; QC stills v1 62, revisi1 68, gerbang >=85).
// Naskah/VO/caption TIDAK diubah (57,08 dtk, 1371 frame, beat timing sama).
//
// KALIBRASI DARI STILLS ASLI REVISI 1 (1080x1920, s=1.18,
// plane[-22.55,6.12,0.30], cam[-17.7,7.46,0.30] look[-21.55,7.27,-0.08] fov41):
// bidang adegan terukur x[-116,714] y[126,1544] (kiri terpotong di luar frame,
// kanan 66% lebar, lantai kayu bawah ~18%, gunung kanan-atas). Chip terukur
// (TARGET 25.000 Pen214..521 -> frame184..594; BARU 27 Pen150..360 ->
// frame93..363) memberi pemetaan linear Pen->frame:
//   frameX = 1.34*PenX - 103,  frameY = 1.39*PenY + 140   (k0 = 1.36 px/unit)
// Anchor prop = bawah-tengah (Pen300 tetap di z plane, Pen1000 di y plane;
// terverifikasi silang Mary Celeste hook s1.0 slope1.16 vs 1.39/1.18).
// REVISI 2: k dinaikkan ke 2.00-2.20 px/unit per beat lewat s=1.69-1.89,
// plane z = look z (pusat Pen300 -> frame x540), plane y diturunkan agar
// bawah kanvas Pen1000 -> frame y1965. Hasil hitung bbox kanvas Pen0..600 x
// 0..1000: x[-120..-60, 1116..1200], y[-235..-35, 1965] = menutup 100%
// lebar+tinggi frame, lantai kayu & gunung template tertutup total.
//   s = 1.18*(k/1.36)*(dist/4.85)*tan(fov/2)/tan(20.5deg), dist=camX-planeX
//   planeY = 6.12 - ((1965-1544) - (lookY-7.27)*P)/P, P = 497*k/1.36
// Konten digambar hanya di kotak aman Pen x[105,495] y[70,850] ->
// frame x>=67, x<=980, y>=85 (margin keras >=60px semua chip/oval/objek).
// Hero MASUK adegan: x -21.7..-22.3 (di depan plane, di ladang/samping
// piringan/tengah debat), z dihitung dari pusat frame target
// (pusat = 540 + (lookZ-heroZ)*635*3.8/distHero, kalibrasi hero rev1
// z-0.60/dist3.8 -> pusat870, tinggi1220). Lapisan foreground gandum/rumput
// (FX kedua x-21.3, s1.30, order7) di depan kaki hero = hero di dalam ladang.
// Kamera beda tiap beat: hook close-up ladang push-in, arecibo low-angle,
// isi ikut berkas naik (pan up+roll), chilbolton close-up wajah, grid
// over-shoulder hero foreground kanan, fakta tarik jauh (hero kecil tengah),
// teori hero tengah debat. Ekspresi/pose beda tiap beat (shock/squint/
// neutral/stubborn + cheek/temple/point/reach/hip/wave/hang berganti,
// termasuk ganti pose di tengah beat isi/grid/teori-debat).
// Reveal 4-8 frame sebelum kata pemicu VO (caption-kata-final.json):
// 1.679 BIT f194 (kata f201), M13 label f258 (f265), 25.000 TAHUN CAHAYA
// satu chip f285 (f292) — still f200 membuktikan berkas+1.679 BIT, angka/
// M13 menyusul sesuai VO; +SILIKON f770 (f777), lingkaran KEPALA BESAR
// f751 (diubah) + label f800 (berkepala f807), PLANET BEDA f826
// (planetnya f833) — still f780 membuktikan silikon+lingkaran kepala,
// label kepala/planet menyusul sesuai VO. BARU 27 TAHUN CAHAYA satu chip
// utuh f919 (f926). Label SETI menunjuk ikon gelombang telinga, bukan piringan.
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
// Kamera per beat (beda nyata): lihat catatan kalibrasi di atas.
// k/s/plane: hook k2.10 s1.77 planeY5.45 | arecibo k2.00 s1.82 pY5.82 |
// isi k2.05 s1.74 pY5.64 | chilbolton k2.20 s1.70 pY5.43 |
// grid k2.05 s1.74 pY5.34 | fakta k2.00 s1.89 pY5.47 | teori k2.00 s1.69 pY5.47
const CAMS = {
  hook: [ { f: 0, pos: [-17.45, 7.35, 0.10], look: [-21.8, 7.15, -0.02], fov: 40 },
          { f: 61, pos: [-17.85, 7.30, 0.06], look: [-21.9, 7.10, -0.02], fov: 40, roll: 0.5 } ],
  arecibo: [ { f: 62, pos: [-17.6, 6.95, 0.05], look: [-22.0, 7.55, 0.00], fov: 42 },
             { f: 355, pos: [-17.85, 7.05, 0.02], look: [-22.1, 7.65, 0.00], fov: 41, roll: -0.5 } ],
  isi: [ { f: 356, pos: [-17.55, 7.15, 0.14], look: [-22.0, 7.05, 0.04], fov: 41 },
         { f: 533, pos: [-17.95, 7.65, 0.02], look: [-22.1, 7.60, 0.04], fov: 41, roll: 1.5 } ],
  chilbolton: [ { f: 534, pos: [-17.85, 7.50, 0.10], look: [-22.2, 7.10, 0.02], fov: 39 },
                { f: 689, pos: [-18.10, 7.45, 0.06], look: [-22.3, 7.05, 0.02], fov: 39, roll: -0.5 } ],
  grid: [ { f: 690, pos: [-17.8, 7.70, -0.25], look: [-22.2, 7.05, 0.10], fov: 41 },
          { f: 875, pos: [-18.0, 7.60, -0.20], look: [-22.3, 7.00, 0.10], fov: 40, roll: -1 } ],
  fakta: [ { f: 876, pos: [-17.25, 7.65, 0.05], look: [-22.0, 7.20, 0.00], fov: 42 },
           { f: 1153, pos: [-17.05, 7.75, 0.05], look: [-22.0, 7.25, 0.00], fov: 43, roll: 0.5 } ],
  teori: [ { f: 1154, pos: [-17.55, 7.45, 0.00], look: [-21.9, 7.20, 0.00], fov: 40 },
           { f: 1370, pos: [-17.85, 7.40, 0.00], look: [-22.0, 7.15, 0.00], fov: 40, roll: 0 } ],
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
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, [-22.1, 7.32, 0]), cinf: 7 }; };
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#c22e3a', skin: '#f5c9a0', hair: '#120e0c' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
// Posisi hero per beat: [x, DECK, z] -> pusat frame / tinggi hitung kalibrasi.
// hook 850/1008 (kanan wajah) | arecibo 210/1054 (kiri piringan) |
// isi 200/1054 (kiri berkas) | chilbolton 850/1104 (kanan wajah) |
// grid 860/1189 (foreground kanan over-shoulder) | fakta 540/966 (tengah) |
// teori 540/1030 (tengah debat)
const HERO_POS = {
  hook: [-22.30, DECK, -0.61], arecibo: [-22.00, DECK, 0.60],
  isi: [-22.20, DECK, 0.66], chilbolton: [-22.20, DECK, -0.52],
  grid: [-21.70, DECK, -0.42], fakta: [-21.85, DECK, 0.00],
  teori: [-22.20, DECK, 0.00],
};
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'night' ? '#d8e2ff' : '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, HERO_POS[S.id], { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', look: -0.4, headTilt: q(4 * Math.sin(f * 0.3), 1) }); break;
    case 'arecibo': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.5, headTilt: q(3 * Math.sin(f * 0.22), 1) }); break;
    case 'isi':
      if (f < 483) hero({ expr: 'neutral', L: 'hang', R: 'reach', look: 0.45, headTilt: q(3 * Math.sin(f * 0.25), 1) });
      else hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.3, headTilt: q(5 * Math.sin(f * 0.3), 1) });
      break;
    case 'chilbolton': hero({ expr: 'shock', L: 'reach', R: 'hip', look: -0.45, tilt: -2, headTilt: q(5 * Math.sin(f * 0.26), 1) }); break;
    case 'grid':
      if (f < 800) hero({ expr: 'stubborn', L: 'cheek', R: 'hip', look: -0.35, headTilt: 4 });
      else hero({ expr: 'shock', L: 'cheek', R: 'cheek', look: -0.3, headTilt: q(5 * Math.sin(f * 0.3), 1) });
      break;
    case 'fakta':
      if (f < 1008) hero({ expr: 'stubborn', L: 'hip', R: 'point', look: 0.35, headTilt: 3 });
      else hero({ expr: 'neutral', L: 'hang', R: 'hip', look: -0.2, headTilt: q(3 * Math.sin(f * 0.2), 1) });
      break;
    case 'teori':
      if (f < 1263) hero({ expr: 'squint', L: 'reach', R: 'hang', look: 0.2, headTilt: q(4 * Math.sin(f * 0.24), 1) });
      else if (f < 1315) hero({ expr: 'stubborn', L: 'point', R: 'hip', look: -0.4, headTilt: 3 });
      else hero({ expr: 'stubborn', L: 'hip', R: 'point', look: 0.4, headTilt: -3 });
      break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Pen space 600x1000, kotak aman konten x[105,495] y[70,850] (lihat atas).
const txt = (p, t, x, y, size, col = '#ffffff') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const rect = (p, x, y, w, h, fill) =>
  p.poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], fill, 6);
const chip = (p, t, x, y, size, col = '#ffffff', bg = '#101a38') => {
  const w = t.length * size * 0.70 + 34, h = size + 26;
  rect(p, x, y, w, h, bg); txt(p, t, x, y + 1, size, col);
};
const leader = (p, x1, y1, x2, y2, col = '#ffe98a') => {
  p.line([[x1, y1], [x2, y2]], col, 5, false); p.dot(x2, y2, 7, col);
};
// Latar full-canvas: langit + horizon + tanah menutup seluruh Pen 0..600/0..1000.
const bg = (p, top, hor, horizon, ground) => {
  rect(p, 300, horizon / 2, 604, horizon + 4, top);
  rect(p, 300, horizon - 40, 604, 84, hor);
  rect(p, 300, (horizon + 1000) / 2, 604, 1000 - horizon + 4, ground);
};
const stars = (p, f, yMax = 300) => { for (let i = 0; i < 16; i++) {
  const x = 120 + ((i * 83) % 360), y = 85 + ((i * 53) % Math.max(40, yMax - 85));
  p.dot(x, y, 3 + (i % 3), i % 3 ? '#ffffff' : '#ffe98a'); } };
const hills = (p, y, col) => {
  p.poly([[0, y], [130, y - 70], [300, y - 20], [455, y - 78], [600, y - 24], [600, y + 26], [0, y + 26]], col, 6);
};
const field = (p, horizon, dark = '#4a3a14', light = '#8a6a1e') => {
  rect(p, 300, (horizon + 1000) / 2, 604, 1000 - horizon + 4, dark);
  for (let i = -4; i <= 4; i++)
    p.line([[300 + i * 40, horizon + 8], [300 + i * 145, 1000]], light, 7, false);
  for (let i = 0; i < 4; i++) {
    const y = horizon + 80 + i * ((960 - horizon) / 4);
    p.line([[0, y], [600, y]], light, 5, false);
  }
};
const wheat = (p, x, y, h, sway = 0) => {
  p.line([[x, y], [x + sway, y - h]], '#c9a227', 6, false);
  for (let i = 0; i < 4; i++) {
    p.dot(x + sway - 9, y - h + 12 + i * 16, 7, '#e8c85a');
    p.dot(x + sway + 9, y - h + 12 + i * 16, 7, '#e8c85a');
  }
};
// Foreground (plane terpisah di depan hero): gandum/rumput tepi bawah saja,
// transparan di tengah/atas, tidak menutup chip (chip Pen y<=850 di plane utama).
const drawForeWheat = (f) => (p) => {
  [70, 115, 490, 535].forEach((x, i) => wheat(p, x, 1000, 210 + (i % 2) * 50, Math.sin(f * 0.12 + i) * 8));
  [175, 430].forEach((x, i) => wheat(p, x, 1000, 120 + i * 25, Math.sin(f * 0.12 + i + 4) * 6));
};
const drawForeGrass = (f) => (p) => {
  [65, 110, 495, 540].forEach((x, i) => {
    for (let j = -2; j <= 2; j++)
      p.line([[x + j * 12, 1000], [x + j * 22 + Math.sin(f * 0.1 + i) * 6, 830 - Math.abs(j) * 18]], '#2e4a26', 8, false);
  });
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
  p.dot(ex, ey, Math.min(16, Math.max(10, w2 * 0.34)), '#bdf3ff');
};
const cluster = (p, cx, cy, sc = 1) => {
  [[0, 0, 15], [-34, 14, 9], [32, 18, 10], [-18, -26, 8], [24, -22, 9], [2, 34, 8]]
    .forEach(([dx, dy, r]) => p.dot(cx + dx * sc, cy + dy * sc, r * sc, '#fff3c4'));
  p.arc(cx, cy, 58 * sc, 44 * sc, 0, 360, 5, '#7df9ff');
};
const GRID_HUMAN = [
  '0010001000', '0010001000', '0111111110', '0010001000', '0011111100',
  '0101001010', '1001001001', '0010001000', '0010001000', '0100000010',
];
const GRID_ALIEN = [
  '0111111110', '1111111111', '1101001011', '1111111111', '0011111100',
  '0001001000', '0011111100', '0101001010', '0010001000', '0100000010',
];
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
  if (rowsShown >= 4) {
    p.ell(cx - cell * 1.15, cy - ch * 0.9, cell * 0.52, ch * 0.62, '#2a1e08', 4);
    p.ell(cx + cell * 1.15, cy - ch * 0.9, cell * 0.52, ch * 0.62, '#2a1e08', 4);
    p.ell(cx, cy + ch * 1.25, cell * 0.85, ch * 0.5, '#2a1e08', 4);
  }
};

// HOOK: satu gag dominan — wajah piksel utuh Pen x82..382 (frame x82..712,
// 58% lebar) di ladang, berkas jatuh ke wajah, hero kaget di kanan wajah.
const drawHook = (f) => (p) => {
  bg(p, '#101a38', '#2c3a66', 430, '#3d2f10'); stars(p, f, 150);
  hills(p, 430, '#1d2c1e'); field(p, 430, '#3d2f10', '#7a5c18');
  p.dot(150, 300, 12, '#ffe98a'); beam(p, f, 150, 300, 232, 468, 12, 38, 1);
  p.ell(232, 572, 152, 98, '#a8842c', 6); facePix(p, 232, 565, 43);
  txt(p, 'PESAN KE BINTANG...', 300, 145, 30, '#ff5c3a');
  txt(p, 'DIBALAS DI GANDUM?', 300, 212, 32, '#ffe98a');
};
// ARECIBO low-angle: piringan besar kanan-tengah, hero kiri menunjuk berkas
// ke M13. Reveal: berkas f172, 1.679 BIT f194, M13 f258, 25.000... f285.
const drawArecibo = (f) => (p) => {
  bg(p, '#2c2c5e', '#b06a5e', 640, '#2e2418'); stars(p, f, 260);
  hills(p, 640, '#3a2c3e');
  [[125, 845], [488, 855]].forEach(([x, y]) => {
    p.line([[x, y], [x + 14, y - 205]], '#4a3420', 12, false);
    for (let i = 0; i < 5; i++) p.arc(x + 14, y - 205, 58, 34, 180 + i * 36, 225 + i * 36, 8, '#2e6e3a');
  });
  dish(p, 330, 610, 1.25);
  if (f >= 172) beam(p, f, 330, 528, 430, 205, 30, 80, ramp(f, 172, 215));
  signal(p, f, 330, 528);
  if (f >= 238) cluster(p, 430, 192, 0.95);
  chip(p, '16 NOV 1974', 212, 118, 30, '#ffe98a');
  chip(p, 'ARECIBO', 330, 798, 28, '#7df9ff');
  if (f >= 194 && f < 285) chip(p, '1.679 BIT', 248, 362, 30, '#ffe98a', '#14324a');
  if (f >= 258) chip(p, 'M13', 428, 108, 28, '#ff8fa3');
  if (f >= 285) chip(p, '25.000 TAHUN CAHAYA', 295, 468, 25, '#7df9ff', '#14324a');
};
// ISI: kamera ikut berkas naik; ikon di berkas, label kolom kiri margin aman
// dengan leader ke ikon. Reveal unsur f364, DNA f395, manusia f428,
// tata surya f452, teleskop f483.
const drawIsi = (f) => (p) => {
  bg(p, '#33182e', '#7a3a34', 700, '#241a14'); stars(p, f, 240);
  hills(p, 700, '#2c1e26');
  beam(p, f, 175, 795, 452, 175, 52, 92, 1);
  cluster(p, 455, 162, 0.8);
  dish(p, 172, 828, 0.55);
  p.dot(208, 692, 19, '#39d5ff'); p.dot(246, 664, 13, '#ff8fa3'); p.dot(240, 716, 11, '#e8c85a');
  if (f >= 364 && f < 395) p.arc(226, 692, 50, 42, 0, 360, 7, '#ffe98a');
  if (f >= 364) { chip(p, 'UNSUR', 168, 700, 26, '#7df9ff', '#14324a'); leader(p, 205, 700, 220, 694, '#7df9ff'); }
  for (let i = 0; i < 7; i++) {
    const y = 500 + i * 22, dx = Math.sin(i * 1.1 + f * 0.1) * 26;
    p.dot(282 + dx, y, 10, '#ff5c3a'); p.dot(282 - dx, y, 10, '#39d5ff');
    p.line([[282 - dx, y], [282 + dx, y]], '#ffffff', 4, false);
  }
  if (f >= 395 && f < 428) p.arc(282, 566, 52, 82, 0, 360, 7, '#ffe98a');
  if (f >= 395) { chip(p, 'DNA', 168, 566, 26, '#ff8fa3', '#14324a'); leader(p, 200, 566, 238, 566, '#ff8fa3'); }
  person(p, 340, 432, 0.92, '#2e4a8a');
  if (f >= 428 && f < 452) p.arc(340, 432, 54, 82, 0, 360, 7, '#ffe98a');
  if (f >= 428) { chip(p, 'MANUSIA', 182, 432, 26, '#7df9ff', '#14324a'); leader(p, 248, 432, 300, 432, '#7df9ff'); }
  p.dot(398, 302, 18, '#ffd23a');
  [38, 58].forEach((r, i) => { p.arc(398, 302, r, r * 0.42, 0, 360, 5, '#9fd8e8');
    p.dot(398 + Math.cos(f * 0.05 + i * 2.1) * r, 302 + Math.sin(f * 0.05 + i * 2.1) * r * 0.42, 9 - i * 2, ['#39d5ff', '#ff8fa3'][i]); });
  if (f >= 452 && f < 483) p.arc(398, 302, 72, 46, 0, 360, 7, '#ffe98a');
  if (f >= 452) { chip(p, 'TATA SURYA', 198, 302, 26, '#ffe98a', '#14324a'); leader(p, 292, 302, 330, 302, '#ffe98a'); }
  if (f >= 483) chip(p, 'TELESKOP', 338, 792, 26, '#7df9ff');
};
// CHILBOLTON close-up ladang: wajah terungkap baris demi baris (f640/656/664),
// observatorium latar kanan-atas, hero kanan wajah.
const drawChilbolton = (f) => (p) => {
  bg(p, '#101a38', '#2c3a66', 400, '#3d2f10'); stars(p, f, 190);
  hills(p, 400, '#1d2c1e');
  dish(p, 428, 332, 0.6); signal(p, f, 428, 292);
  field(p, 425, '#3d2f10', '#7a5c18');
  const rows = f < 640 ? 2 : f < 656 ? 4 : f < 664 ? 6 : 7;
  p.ell(240, 608, 155, 102, '#a8842c', 6); facePix(p, 240, 600, 42, rows);
  if (f >= 682) { p.ell(442, 728, 56, 36, '#8a6a1e', 6); gridMsg(p, 442, 726, 10, true, '#39d5ff', 7); }
  chip(p, 'AGU 2001', 202, 168, 30, '#ffe98a');
  chip(p, 'CHILBOLTON', 300, 234, 28, '#7df9ff');
  if (f >= 657) chip(p, 'WAJAH PIKSEL!', 240, 452, 30, '#ff5c3a', '#2a1408');
};
// GRID over-shoulder: formasi besar kiri-tengah, hero foreground kanan.
// Reveal lingkaran kepala f751, +SILIKON f770, KEPALA BESAR f800,
// PLANET BEDA f826 (planet + label).
const drawGrid = (f) => (p) => {
  bg(p, '#2c2c5e', '#8a5a52', 280, '#453410'); stars(p, f, 165);
  hills(p, 280, '#3a2c3e'); field(p, 280, '#453410', '#8a6a1e');
  for (let i = 0; i < 6; i++) p.dot(172 + i * 42, 362, 13, i === 0 ? '#ff8c2e' : '#39d5ff');
  p.ell(255, 592, 162, 118, '#a8842c', 6);
  gridMsg(p, 255, 592, 36, true, '#39d5ff', 26);
  if (f >= 751) p.arc(255, 508, 152, 58, 0, 360, 8, '#ff5c3a');
  if (f >= 770) { p.arc(172, 362, 29, 29, 0, 360, 8, '#ff5c3a');
    chip(p, '+ SILIKON', 182, 268, 26, '#ffb46c', '#2a1408');
    leader(p, 180, 300, 174, 332, '#ffb46c'); }
  if (f >= 800) { chip(p, 'KEPALA BESAR', 388, 268, 26, '#7df9ff', '#14324a');
    leader(p, 372, 300, 352, 452, '#7df9ff'); }
  if (f >= 826) { p.dot(438, 706, 19, '#b48ce8'); p.arc(438, 706, 36, 14, 0, 360, 6, '#e8c85a');
    chip(p, 'PLANET BEDA', 388, 792, 26, '#e8c8ff', '#241432');
    leader(p, 424, 762, 436, 736, '#e8c8ff'); }
  chip(p, 'MIRIP, TAPI DIUBAH', 300, 112, 28, '#ffe98a');
};
// FAKTA tarik jauh: hero kecil tengah, berkas baru seujung jalur ke M13.
// BARU 27 TAHUN CAHAYA satu chip f919; SETI f985 menunjuk gelombang
// telinga (bukan piringan); TAK ADA BUKTI f1001; TAK ADA YANG NGAKU f1091.
const drawFakta = (f) => (p) => {
  bg(p, '#241428', '#5e2e34', 680, '#241a14'); stars(p, f, 320);
  hills(p, 680, '#2c1e26');
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    p.dot(lerp(182, 435, t), lerp(588, 205, t), 4, '#5a7a9a');
  }
  cluster(p, 438, 192, 0.9);
  dish(p, 178, 648, 0.85); signal(p, f, 178, 592);
  beam(p, f, 182, 588, 435, 205, 32, 42, 0.16);
  chip(p, 'FAKTA', 172, 112, 30, '#ffe98a', '#2a1408');
  chip(p, 'TARGET 25.000', 335, 318, 26, '#ff8fa3', '#14324a');
  chip(p, 'TAHUN CAHAYA', 335, 374, 24, '#ffffff', '#14324a');
  if (f >= 919) { chip(p, 'BARU 27 TAHUN CAHAYA', 302, 598, 25, '#7df9ff', '#14324a');
    leader(p, 262, 568, 226, 530, '#7df9ff'); }
  if (f >= 985) { chip(p, 'SETI', 152, 428, 28, '#ffe98a');
    p.arc(152, 512, 34, 26, 200, 340, 7, '#ffe98a');
    p.arc(152, 512, 20, 15, 200, 340, 7, '#ffe98a');
    p.dot(152, 512, 8, '#ff5c3a');
    leader(p, 152, 462, 152, 482, '#ffe98a'); }
  if (f >= 1001 && f < 1091) chip(p, 'TAK ADA BUKTI', 252, 152, 28, '#7df9ff', '#14324a');
  if (f >= 1091) chip(p, 'TAK ADA YANG NGAKU', 300, 152, 26, '#ff8fa3', '#14324a');
};
// TEORI + DEBAT: dua kejadian berhadapan, hero TENGAH menunjuk kubu yang
// disebut VO (kiri f1263-1314, kanan f1315+). Chip sisi margin aman.
const drawTeori = (f) => (p) => {
  const debat = f >= 1263;
  const leftOn = debat || f < 1223, rightOn = debat || f >= 1223;
  bg(p, '#101a38', '#2c3a66', 430, '#3d2f10'); stars(p, f, 210);
  hills(p, 430, '#1d2c1e'); field(p, 430, '#3d2f10', '#7a5c18');
  p.line([[300, 230], [300, 850]], '#8a9ab8', 5, false);
  p.dot(185, 312, 32, leftOn ? '#ffe98a' : '#8a7a4a');
  p.arc(185, 312, 54, 54, 0, 360, 7, leftOn ? '#7df9ff' : '#4a5a6a');
  beam(p, f, 185, 350, 188, 618, 28, 54, 1);
  p.ell(188, 652, 86, 50, '#a8842c', 6);
  gridMsg(p, 188, 650, 15, true, leftOn ? '#39d5ff' : '#2a6a8a', 10);
  const press = rightOn ? Math.abs(Math.sin(f * 0.14)) * 20 : 0;
  p.ell(415, 672, 86, 46, '#a8842c', 6);
  person(p, 398, 548, 1.15, rightOn ? '#3a6e4a' : '#2c4a34');
  p.line([[348, 682 - press], [482, 606 - press]], '#8a5a2e', 19, false);
  p.line([[398, 538], [458, 624 - press]], '#e8d8b0', 6, false);
  chip(p, 'TEORI', 300, 108, 32, '#ffe98a', '#2a1408');
  if (!debat) {
    chip(p, 'DIBALAS', 188, 762, 26, '#7df9ff', '#14324a');
    chip(p, 'DEKAT?', 188, 818, 26, '#7df9ff', '#14324a');
    chip(p, 'BUATAN', 415, 762, 26, '#ffb46c', '#2a1408');
    chip(p, 'MANUSIA?', 415, 818, 26, '#ffb46c', '#2a1408');
  } else {
    chip(p, 'KAMU TIM MANA?', 300, 178, 30, '#ffffff', '#2a1408');
    chip(p, 'VS', 300, 428, 28, '#ffe98a');
    chip(p, 'TIM', 188, 762, 26, '#7df9ff', '#14324a');
    chip(p, 'BALASAN?', 188, 818, 26, '#7df9ff', '#14324a');
    chip(p, 'TIM', 415, 762, 26, '#ffb46c', '#2a1408');
    chip(p, 'MANUSIA?', 415, 818, 26, '#ffb46c', '#2a1408');
  }
};
// Plane utama per beat: [pos, s] hasil kalibrasi di kepala berkas.
const PLANE = {
  hook: [[-22.55, 5.45, -0.02], 1.77], arecibo: [[-22.55, 5.82, 0.00], 1.82],
  isi: [[-22.55, 5.64, 0.04], 1.74], chilbolton: [[-22.55, 5.43, 0.02], 1.70],
  grid: [[-22.55, 5.34, 0.10], 1.74], fakta: [[-22.55, 5.47, 0.00], 1.89],
  teori: [[-22.55, 5.47, 0.00], 1.69],
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const [pos, s] = PLANE[S.id];
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  const fore = (draw) => FX(`ch-fore-${bucket}`, draw, [-21.30, 5.56, pos[2]], 1.30, { order: 7 });
  switch (S.id) {
    case 'hook': return [P('ch-hook', drawHook(f)), fore(drawForeWheat(f))];
    case 'arecibo': return [P('ch-arecibo', drawArecibo(f)), fore(drawForeGrass(f))];
    case 'isi': return [P('ch-isi', drawIsi(f)), fore(drawForeGrass(f))];
    case 'chilbolton': return [P('ch-chilbolton', drawChilbolton(f)), fore(drawForeWheat(f))];
    case 'grid': return [P('ch-grid', drawGrid(f)), fore(drawForeWheat(f))];
    case 'fakta': return [P('ch-fakta', drawFakta(f)), fore(drawForeGrass(f))];
    case 'teori': return [P('ch-teori', drawTeori(f)), fore(drawForeWheat(f))];
    default: return [];
  }
};
