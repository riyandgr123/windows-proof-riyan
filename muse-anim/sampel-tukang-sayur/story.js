// Sampel tukang sayur 25 Des 2026 — cerita lucu Indonesia, narator datar
// tokoh berakting. Gag: beli sayur 5 ribu, pulang bawa segerobak.
// Engine ASLI riyenz30 muse-ai-animation-skill (stickman kit) via
// Windows GitHub Actions riyandgr123/windows-proof-riyan. BUKAN kode
// lokal PIL (stills v1/v2 ditolak Riyan 12.37 WIB, jangan ulangi).
// REVISI stills pertama run 51733754773 (dilihat Muse): scene plane
// berhenti horizon lantai kayu kit frame 70,8-77,1% (ukur piksel
// f0036 72,8/f0096 77,1/f0150 70,8/f0246 73,5/f0285 71,4), kayu
// kosong mendominasi bawah, tokoh kecil, papan bonus tertutup
// kantong, motor cuma roda. Perbaikan pola rev7 terukur:
// (1) skala plane 1,95 -> 2,28 (skala maks rev7 beat lampu, +16,9%);
// (2) anchor DECK+0,27 -> DECK-0,45 (anchor dinding rev2, turun
// 0,72 unit: isi canvas turun, genteng peak kembali masuk frame,
// kaki tokoh frame +-50% -> +-63%, jalan scene 66-74%);
// (3) lapis foreground JALAN terpisah pola SIDE rev7 (x-20,7,
// anchor DECK-0,60, s1,15, order 8): aspal canvas cy620-1040
// menutup lantai kayu dari horizon +-74% sampai bawah frame,
// caption ASS (MarginV520/3840, +-80-86% frame) di atas aspal;
// (4) tokoh/gerobak diperbesar di canvas + posisi x dikompres ke
// tengah mengompensasi crop skala 2,28; papan bonus jadi papan
// gantung atas kiri gerobak, kantong digeser kiri + ks maks 1,30;
// (5) motor kosong berbadan penuh. Kamera persis basis rev7,
// naskah/VO/gag timing TIDAK berubah.
// Metode 2.5D treyscalez: gag mulai 4-8 frame SEBELUM kata pemicu
// (frame kata dari WordBoundary VO final, skala 11,70/11,28):
//   "ribu" f30 -> uang terangkat f22; "kangkung" f90 -> ikat naik f82;
//   "nambah" f143 -> kantong bonus pop f135; "nambah" ke-2 f166 ->
//   kantong membesar f158; "segerobak" f238 -> gerobak terseret f230.
// 1 ide/adegan, kedalaman foreground daun/pagar + tengah tokoh/gerobak
// + latar rumah genteng, transisi kantong foreground menutupi kamera
// awal adegan bonus, angka Rp5.000 dilukis di papan gerobak + uang.
// VO Ardi cadangan terolah pitch+3% tempo-3% 11,70 dtk, 24 fps,
// TOTAL 312 frame (13,0 dtk; punchline visual ekstra setelah kata
// terakhir f257: tukang bengong, motor kosong, ibu menyeret gerobak).
export const FPS = 24, TOTAL = 312, DECK = 6;
export const SHOTS = [
  { id: 'hook',      a: 0,   b: 62,  light: 'day' }, // wide: ibu pegang uang Rp5.000 di depan gerobak
  { id: 'nawar',     a: 63,  b: 124, light: 'day' }, // close: nawar satu ikat kangkung
  { id: 'bonus',     a: 125, b: 200, light: 'day' }, // kantong bonus membesar absurd
  { id: 'punchline', a: 201, b: 311, light: 'day' }, // ibu menyeret gerobak penuh, tukang bengong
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
// Kamera basis rev2/rev7 terukur, digeser halus per adegan (paralaks).
const CAMS = {
  hook:      [{ f: 0,   pos: [-17.3, 6.75, 0.10], look: [-21.9, 7.00, 0.05], fov: 40 },
              { f: 62,  pos: [-17.6, 6.72, 0.00], look: [-21.9, 7.00, 0.00], fov: 38 }],
  nawar:     [{ f: 63,  pos: [-17.6, 6.70, 0.15], look: [-21.2, 7.10, 0.10], fov: 42 },
              { f: 124, pos: [-17.4, 6.72, 0.05], look: [-21.2, 7.10, 0.05], fov: 40 }],
  bonus:     [{ f: 125, pos: [-16.9, 6.80, -0.10], look: [-21.4, 7.05, -0.05], fov: 42 },
              { f: 200, pos: [-17.2, 6.78, 0.00], look: [-21.4, 7.05, 0.00], fov: 40 }],
  punchline: [{ f: 201, pos: [-17.7, 6.70, 0.15], look: [-21.2, 7.05, 0.10], fov: 43 },
              { f: 311, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 40 }],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: 0 };
  }
  c.roll = 0; c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => ({ focus: dist(camAt(f).pos, [-23.6, 7.2, 0]), cinf: 7 });
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
// Tokoh digambar di dalam scene canvas (pola rev7: hero di dalam scene,
// bukan aktor berdiri di panggung). actorsAt kosong.
export const actorsAt = (f, T) => [];
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Primitif canvas 600x1000, scene full-bleed. Zona aman cx60-540
// cy70-930. Ibu: hijab teal #0e7c86, gamis magenta #c2185b (kontras
// latar). Tukang: topi jerami, kaos garis biru-putih, handuk oranye.
const rect = (p, x, y, w, h, fill, lw = 6) => p.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, lw);
const txt = (p, t, x, y, size, col = '#ffffff', maxW = 300) => {
  const g = p.g; g.save();
  let s = size; g.font = `900 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `900 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.min(9, Math.max(5, s / 10));
  g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
// Teks diegetik BERSIH 700 tanpa stroke (pelajaran veto rev4/rev5).
const txtClean = (p, t, x, y, size, col = '#06351f', maxW = 180) => {
  const g = p.g; g.save();
  let s = size; g.font = `700 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `700 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
// Latar rumah Indonesia: langit, genteng oranye, dinding, jendela,
// pintu, pagar, jalan. Foreground daun di tepi atas (lapis dekat).
const rumah = (p, f, geser = 0) => {
  rect(p, -40, -40, 680, 300, '#8fd0f7', 2);                              // langit
  p.ell(500, 110, 44, 44, '#fff3b0', 6);                                  // matahari
  p.ell(120 + 6 * Math.sin(f * 0.03), 120, 62, 24, '#ffffff', 5);        // awan
  p.ell(168 + 6 * Math.sin(f * 0.03), 104, 44, 20, '#ffffff', 5);
  p.poly([[-40, 300], [300 + geser, 168], [640, 300]], '#e8641e', 10);    // genteng oranye
  for (let i = 0; i < 7; i++) p.line([[30 + i * 86, 292 - Math.abs(i - 3) * 6], [300 + geser, 176]], '#c24e14', 5, false);
  rect(p, -40, 300, 680, 34, '#b84a12', 6);                               // lisplang
  rect(p, -40, 334, 680, 486, '#f7e3c3', 2);                              // dinding krem
  rect(p, 66, 396, 120, 170, '#7a4a2e', 9);                               // pintu cokelat
  p.ell(168, 486, 9, 9, '#ffd93d', 5);
  rect(p, 238, 396, 130, 130, '#bfe8ff', 9);                              // jendela kiri
  rect(p, 420, 396, 130, 130, '#bfe8ff', 9);                              // jendela kanan
  p.line([[303, 396], [303, 526]], '#7a4a2e', 7, false);
  p.line([[485, 396], [485, 526]], '#7a4a2e', 7, false);
  for (let i = 0; i < 12; i++) rect(p, -20 + i * 56, 640, 26, 120, '#c98d5a', 5); // pagar kayu
  rect(p, -40, 676, 680, 18, '#a9713f', 5);
  rect(p, -40, 756, 680, 30, '#cbb59a', 6);                               // trotoar depan rumah
  p.poly([[-40, 786], [640, 786], [640, 1040], [-40, 1040]], '#9aa0a8', 8); // jalan aspal scene
  for (let i = 0; i < 5; i++) p.line([[40 + i * 140, 900], [120 + i * 140, 900]], '#ffffff', 8, false);
  for (let i = 0; i < 6; i++) p.ell(-10 + i * 34, 26 + (i % 2) * 22, 30, 20, '#2e8b57', 5); // daun foreground kiri atas
  for (let i = 0; i < 6; i++) p.ell(610 - i * 34, 22 + (i % 2) * 22, 30, 20, '#2e8b57', 5); // daun foreground kanan atas
};
// Sayur di rak gerobak: tomat, kol, wortel, cabai, kangkung.
const sayurRak = (p, x, y, n = 5) => {
  for (let i = 0; i < n; i++) {
    const sx = x + i * 52, sy = y + (i % 2) * 6;
    if (i % 4 === 0) { p.ell(sx, sy, 20, 18, '#e83a4f', 6); p.ell(sx, sy - 18, 8, 6, '#2e8b57', 4); }
    else if (i % 4 === 1) { p.ell(sx, sy, 22, 18, '#7ec850', 6); p.ell(sx, sy, 12, 9, '#a8e063', 4); }
    else if (i % 4 === 2) { p.poly([[sx - 12, sy - 16], [sx + 12, sy - 16], [sx, sy + 24]], '#f28c28', 6); p.ell(sx, sy - 24, 10, 8, '#2e8b57', 4); }
    else { p.line([[sx - 14, sy + 14], [sx + 4, sy - 20]], '#2e8b57', 7, false); p.ell(sx + 10, sy - 26, 12, 16, '#39c98a', 5); }
  }
};
// Gerobak sayur: bak biru rak bertingkat, roda, papan harga diegetik.
const gerobak = (p, cx, cy, s = 1, penuh = 0, papanAtas = false) => {
  const w = 300 * s, h = 190 * s;
  p.ell(cx, cy + h * 0.62, w * 0.52, 20 * s, '#6e7278', 4);               // bayangan kontak
  rect(p, cx - w / 2, cy - h / 2, w, h, '#1e88c7', 10);                   // bak gerobak
  rect(p, cx - w / 2, cy - h / 2, w, 34 * s, '#1565a0', 7);               // rak atas
  rect(p, cx - w / 2, cy - h / 6, w, 14 * s, '#1565a0', 5);               // rak tengah
  sayurRak(p, cx - w / 2 + 42 * s, cy - h / 2 - 6 * s, 5);
  sayurRak(p, cx - w / 2 + 66 * s, cy - h / 6 - 22 * s, 4);
  if (penuh > 0) {                                                        // tumpukan absurd punchline
    sayurRak(p, cx - w / 2 + 60 * s, cy - h / 2 - 58 * s, 4);
    p.ell(cx + 30 * s, cy - h / 2 - 96 * s, 34 * s, 28 * s, '#7ec850', 7);
    p.ell(cx - 60 * s, cy - h / 2 - 88 * s, 26 * s, 24 * s, '#e83a4f', 7);
  }
  if (papanAtas) {                                                        // papan gantung atas (bonus: tidak tertutup kantong)
    const px = cx - 58 * s, py = cy - h / 2 - 104 * s;
    p.line([[px - 60 * s, py + 62 * s], [px - 60 * s, cy - h / 2]], '#7a4a2e', 8 * s, false);
    p.line([[px + 60 * s, py + 62 * s], [px + 60 * s, cy - h / 2]], '#7a4a2e', 8 * s, false);
    rect(p, px - 92 * s, py, 184 * s, 62 * s, '#fff3d6', 7);
    txtClean(p, 'KANGKUNG', px, py + 18 * s, 30 * s, '#06351f', 168 * s);
    txtClean(p, 'Rp5.000', px, py + 46 * s, 32 * s, '#c21807', 168 * s);
  } else {
    rect(p, cx - 92 * s, cy + h / 6, 184 * s, 62 * s, '#fff3d6', 7);      // papan harga
    txtClean(p, 'KANGKUNG', cx, cy + h / 6 + 18 * s, 30 * s, '#06351f', 168 * s);
    txtClean(p, 'Rp5.000', cx, cy + h / 6 + 46 * s, 32 * s, '#c21807', 168 * s);
  }
  p.ell(cx - w / 2 + 44 * s, cy + h / 2 + 26 * s, 34 * s, 34 * s, '#22262b', 8); // roda kiri
  p.ell(cx - w / 2 + 44 * s, cy + h / 2 + 26 * s, 14 * s, 14 * s, '#cfd6dd', 5);
  p.ell(cx + w / 2 - 44 * s, cy + h / 2 + 26 * s, 34 * s, 34 * s, '#22262b', 8); // roda kanan
  p.ell(cx + w / 2 - 44 * s, cy + h / 2 + 26 * s, 14 * s, 14 * s, '#cfd6dd', 5);
};
// Ibu hijab: wajah utuh, ekspresi berubah, lengan bisa menunjuk/seret.
const ibu = (p, cx, cy, s, f, expr = 'smile', arm = 'down') => {
  const bob = 3 * Math.sin(f * 0.14), blink = blinkAt(f, 3);
  p.ell(cx, cy + 238 * s, 74 * s, 16 * s, '#6e7278', 4);                  // bayangan kontak
  p.poly([[cx - 62 * s, cy + 230 * s], [cx - 46 * s, cy + 30 * s], [cx + 46 * s, cy + 30 * s], [cx + 62 * s, cy + 230 * s]], '#c2185b', 9); // gamis
  if (arm === 'point') { p.line([[cx + 40 * s, cy + 70 * s], [cx + 118 * s, cy - 6 * s]], '#c2185b', 30 * s, false); p.ell(cx + 124 * s, cy - 10 * s, 17 * s, 15 * s, '#f5c9a0', 6); }
  else if (arm === 'seret') { p.line([[cx + 40 * s, cy + 80 * s], [cx + 128 * s, cy + 128 * s]], '#c2185b', 30 * s, false); p.ell(cx + 134 * s, cy + 130 * s, 17 * s, 15 * s, '#f5c9a0', 6); }
  else { p.line([[cx - 44 * s, cy + 70 * s], [cx - 76 * s, cy + 160 * s]], '#c2185b', 28 * s, false); p.ell(cx - 78 * s, cy + 166 * s, 16 * s, 14 * s, '#f5c9a0', 6); }
  p.ell(cx - 30 * s, cy + 238 * s, 24 * s, 10 * s, '#5e1040', 5);         // sandal menapak
  p.ell(cx + 30 * s, cy + 238 * s, 24 * s, 10 * s, '#5e1040', 5);
  p.ell(cx, cy - 44 * s + bob, 66 * s, 78 * s, '#0e7c86', 9);             // hijab
  p.ell(cx, cy - 40 * s + bob, 48 * s, 56 * s, '#f5c9a0', 7);             // wajah utuh
  const ey = cy - 52 * s + bob;
  if (blink > 0.4 || expr === 'usaha') {
    p.line([[cx - 30 * s, ey], [cx - 10 * s, ey]], '#160f24', 6 * s, false);
    p.line([[cx + 10 * s, ey], [cx + 30 * s, ey]], '#160f24', 6 * s, false);
  } else {
    p.ell(cx - 20 * s, ey, 7 * s, 10 * s, '#160f24', 4);
    p.ell(cx + 20 * s, ey, 7 * s, 10 * s, '#160f24', 4);
  }
  if (expr === 'shock') p.ell(cx, cy - 8 * s + bob, 12 * s, 15 * s, '#8a3b2e', 5);
  else if (expr === 'usaha') p.line([[cx - 16 * s, cy - 6 * s + bob], [cx + 16 * s, cy - 10 * s + bob]], '#8a3b2e', 6 * s, false);
  else p.line([[cx - 16 * s, cy - 14 * s + bob], [cx, cy - 4 * s + bob], [cx + 16 * s, cy - 14 * s + bob]], '#8a3b2e', 6 * s, false);
  p.ell(cx - 34 * s, cy - 26 * s + bob, 11 * s, 7 * s, '#f0a868', 4);
  p.ell(cx + 34 * s, cy - 26 * s + bob, 11 * s, 7 * s, '#f0a868', 4);
};
// Tukang sayur: topi jerami, kaos garis, handuk oranye di bahu.
const tukang = (p, cx, cy, s, f, expr = 'smile', arm = 'down') => {
  const bob = 3 * Math.sin(f * 0.12 + 2), blink = blinkAt(f, 11);
  p.ell(cx, cy + 238 * s, 66 * s, 15 * s, '#6e7278', 4);
  p.line([[cx - 24 * s, cy + 120 * s], [cx - 28 * s, cy + 226 * s]], '#2a3a6e', 34 * s, false); // celana kiri
  p.line([[cx + 24 * s, cy + 120 * s], [cx + 28 * s, cy + 226 * s]], '#2a3a6e', 34 * s, false); // celana kanan
  p.ell(cx - 30 * s, cy + 236 * s, 26 * s, 10 * s, '#22262b', 5);
  p.ell(cx + 30 * s, cy + 236 * s, 26 * s, 10 * s, '#22262b', 5);
  rect(p, cx - 52 * s, cy + 6 * s, 104 * s, 124 * s, '#ffffff', 8);       // kaos
  for (let i = 0; i < 4; i++) rect(p, cx - 52 * s, cy + (24 + i * 30) * s, 104 * s, 15 * s, '#1e88c7', 3);
  rect(p, cx + 30 * s, cy + 10 * s, 26 * s, 92 * s, '#f28c28', 6);        // handuk oranye
  if (arm === 'tambah') { p.line([[cx - 46 * s, cy + 40 * s], [cx - 122 * s, cy - 34 * s]], '#f5c9a0', 26 * s, false); p.ell(cx - 132 * s, cy - 44 * s, 30 * s, 25 * s, '#7ec850', 7); }
  else if (arm === 'kangkung') { p.line([[cx - 46 * s, cy + 40 * s], [cx - 118 * s, cy - 20 * s]], '#f5c9a0', 26 * s, false); }
  else { p.line([[cx + 46 * s, cy + 40 * s], [cx + 78 * s, cy + 140 * s]], '#f5c9a0', 26 * s, false); p.ell(cx + 80 * s, cy + 146 * s, 16 * s, 14 * s, '#f5c9a0', 6); }
  p.ell(cx, cy - 46 * s + bob, 52 * s, 56 * s, '#f5c9a0', 8);             // wajah
  const ey = cy - 52 * s + bob;
  if (blink > 0.4) {
    p.line([[cx - 28 * s, ey], [cx - 10 * s, ey]], '#160f24', 6 * s, false);
    p.line([[cx + 10 * s, ey], [cx + 28 * s, ey]], '#160f24', 6 * s, false);
  } else {
    p.ell(cx - 19 * s, ey, 7 * s, 10 * s, '#160f24', 4);
    p.ell(cx + 19 * s, ey, 7 * s, 10 * s, '#160f24', 4);
  }
  if (expr === 'bengong') { p.ell(cx, cy - 12 * s + bob, 13 * s, 16 * s, '#8a3b2e', 5); txt(p, '?', cx + 66 * s, cy - 96 * s + bob, 64 * s, '#e83a4f', 60 * s); }
  else p.line([[cx - 15 * s, cy - 18 * s + bob], [cx, cy - 8 * s + bob], [cx + 15 * s, cy - 18 * s + bob]], '#8a3b2e', 6 * s, false);
  p.poly([[cx - 72 * s, cy - 86 * s + bob], [cx + 72 * s, cy - 86 * s + bob], [cx + 44 * s, cy - 122 * s + bob], [cx - 44 * s, cy - 122 * s + bob]], '#e8c96a', 8); // topi jerami
};
// Ikat kangkung besar di titik gag.
const kangkung = (p, cx, cy, s, f) => {
  const sway = 5 * Math.sin(f * 0.2);
  for (let i = -2; i <= 2; i++) {
    p.line([[cx, cy + 44 * s], [cx + i * 22 * s + sway, cy - 52 * s]], '#2e8b57', 8 * s, false);
    p.ell(cx + i * 24 * s + sway, cy - 66 * s, 15 * s, 24 * s, '#39c98a', 6);
  }
  rect(p, cx - 18 * s, cy + 30 * s, 36 * s, 16 * s, '#c98d5a', 5);        // ikatan
};
// 1. HOOK wide: ibu kiri pegang uang, gerobak tengah, tukang kanan.
// Gag uang terangkat f22, 8 frame sebelum kata "ribu" f30.
const sceneHook = (f) => (p) => {
  rumah(p, f);
  gerobak(p, 322, 665, 0.98);
  ibu(p, 138, 575, 1.03, f, 'smile', 'point');
  const naik = smooth(ramp(f, 22, 34));
  const ux = 258, uy = lerp(575, 500, naik);
  rect(p, ux - 62, uy - 30, 124, 60, '#a8d8a8', 7);                       // uang kertas
  txtClean(p, 'Rp5.000', ux, uy, 34, '#06351f', 112);
  tukang(p, 478, 575, 0.98, f, 'smile', 'down');
};
// 2. NAWAR close: dua wajah besar, ikat kangkung di antara mereka naik
// f82, 8 frame sebelum kata "kangkung" f90. Tangan ibu memegang ikat.
const sceneNawar = (f) => (p) => {
  rumah(p, f, 18);
  gerobak(p, 335, 705, 0.86);
  ibu(p, 152, 525, 1.24, f, 'smile', 'point');
  const naik = smooth(ramp(f, 82, 94));
  kangkung(p, 312, lerp(520, 452, naik), 1.15, f);
  tukang(p, 466, 525, 1.18, f, 'smile', 'kangkung');
  txt(p, 'SATU IKAT AJA!', 300, 300, 44, '#ffffff', 360);
};
// 3. BONUS: kantong foreground menutupi kamera di awal (transisi),
// lalu kantong BONUS membesar dua tahap: pop f135 sebelum "nambah"
// f143, membesar lagi f158 sebelum "nambah" ke-2 f166.
const sceneBonus = (f) => (p) => {
  rumah(p, f, -14);
  gerobak(p, 425, 665, 0.84, 0, true);
  ibu(p, 132, 575, 1.03, f, f > 150 ? 'shock' : 'smile', 'down');
  tukang(p, 492, 575, 0.98, f, 'smile', 'tambah');
  const pop = smooth(ramp(f, 135, 147)), besar = smooth(ramp(f, 158, 172));
  const ks = lerp(0.35, 0.92, pop) + 0.38 * besar;
  const kx = 252, ky = 812 - 120 * ks;
  p.poly([[kx - 105 * ks, 900], [kx - 82 * ks, ky], [kx + 82 * ks, ky], [kx + 105 * ks, 900]], '#f7c948', 10); // kantong bonus
  sayurRak(p, kx - 62 * ks, ky - 16 * ks, 3);
  txt(p, 'BONUS!', kx, 828, 52 * ks + 12, '#c21807', 190 * ks + 40);
  if (f < 140) {                                                          // transisi foreground menutupi kamera
    const tutup = 1 - smooth(ramp(f, 125, 140));
    p.poly([[-40, 1040], [-40, lerp(1040, 240, tutup)], [640, lerp(1040, 240, tutup)], [640, 1040]], '#f7c948', 2);
  }
};
// 4. PUNCHLINE: gerobak penuh terseret masuk f230 sebelum kata
// "segerobak" f238; setelah kata terakhir tukang bengong + motor
// kosong (gag ekstra tak terucapkan), ibu usaha menyeret.
const scenePunchline = (f) => (p) => {
  rumah(p, f, 10);
  const masuk = smooth(ramp(f, 230, 252));
  const gx = lerp(420, 345, masuk);
  ibu(p, 132, 575, 1.03, f, 'usaha', 'seret');
  p.line([[270, 705], [gx - 152, 685]], '#7a4a2e', 10, false);            // tali tarik ke tangan ibu
  gerobak(p, gx, 665, 0.98, 1);
  tukang(p, 492, 575, 0.96, f, f > 250 ? 'bengong' : 'smile', 'down');
  // motor kosong BERBADAN penuh di kanan gerobak, tanah sama cy820
  p.ell(512, 824, 78, 13, '#6e7278', 4);                                  // bayangan kontak motor
  p.ell(458, 782, 40, 40, '#22262b', 8);                                  // roda belakang
  p.ell(458, 782, 16, 16, '#cfd6dd', 5);
  p.ell(566, 782, 40, 40, '#22262b', 8);                                  // roda depan
  p.ell(566, 782, 16, 16, '#cfd6dd', 5);
  p.poly([[458, 782], [486, 716], [540, 716], [566, 782], [528, 782], [512, 748], [492, 782]], '#c21807', 8); // badan motor
  rect(p, 472, 700, 62, 20, '#22262b', 6);                                // jok
  p.line([[540, 716], [558, 672]], '#22262b', 11, false);                 // stang depan
  p.line([[558, 672], [536, 664]], '#22262b', 9, false);
  p.ell(562, 690, 13, 15, '#fff3b0', 5);                                  // lampu depan
  p.line([[486, 796], [536, 796]], '#9aa6c8', 13, false);                 // knalpot
  rect(p, 486, 728, 58, 28, '#ffffff', 5);                                // plat di badan
  txtClean(p, 'KOSONG', 515, 742, 19, '#c21807', 54);
  for (let i = 0; i < 3; i++) p.line([[196, 760 + i * 34], [150, 760 + i * 34]], '#5a6a7a', 7, false); // garis gerak seret
};
// Lapis foreground jalan: aspal lokasi menutup lantai kayu kit
// dari horizon sampai bawah frame (pola lapis SIDE rev7 x-20,7).
// Canvas cy620 = tepi atas aspal di horizon, marka membesar ke
// bawah (perspektif), trotoar strip di tepi atas.
const fgJalan = (f) => (p) => {
  rect(p, -40, 620, 680, 26, '#cbb59a', 6);                               // trotoar foreground
  p.poly([[-40, 646], [640, 646], [640, 1040], [-40, 1040]], '#8f959d', 6); // aspal sampai bawah frame
  for (let i = 0; i < 4; i++) p.line([[30 + i * 160, 742], [118 + i * 160, 742]], '#ffffff', 10, false);
  for (let i = 0; i < 3; i++) p.line([[60 + i * 210, 862], [176 + i * 210, 862]], '#ffffff', 14, false);
  for (let i = 0; i < 8; i++) p.ell(40 + i * 76, 700 + (i % 3) * 64, 16, 6, '#7d838c', 3); // tekstur aspal
};
// Susunan lapis pola rev7: plane scene x-23,6 anchor DECK-0,45
// s2,28 + lapis jalan foreground x-20,7 anchor DECK-0,60 s1,15.
export const fxAt = (f, T) => {
  const S = shotAt(f), b = Math.floor(f / 6);
  const SCENE = (draw) => FX(`scene-${b}`, draw, [-23.6, DECK - 0.45, 0], 2.28, { order: 4 });
  const JALAN = FX(`jalan-${b}`, fgJalan(f), [-20.7, DECK - 0.60, 0], 1.15, { order: 8 });
  switch (S.id) {
    case 'hook': return [SCENE(sceneHook(f)), JALAN];
    case 'nawar': return [SCENE(sceneNawar(f)), JALAN];
    case 'bonus': return [SCENE(sceneBonus(f)), JALAN];
    case 'punchline': return [SCENE(scenePunchline(f)), JALAN];
    default: return [];
  }
};
