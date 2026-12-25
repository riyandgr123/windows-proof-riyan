// FYI pagi 25 Des 2026 — Setengah otak berjaga di kasur baru (first-night effect).
// Engine asli riyenz30 stickman via Windows GitHub Actions; story custom saja,
// repo TIDAK dijalankan lokal, bukan tiruan engine.
// Geometri basis TERBUKTI rev6 napas: plane scene x-23,6 anchor DECK-0,55
// (REVISI 1 stills run 51713702716: anchor diturunkan 0,82 unit dari
// DECK+0,27 = isi scene turun ±12-14% frame; horizon lantai 71-80% ->
// ±83-92%, lantai kayu kosong tinggal ±8-17% frame; tepi atas plane
// tetap di atas frame (margin ±7-28%) jadi langit tidak bocor, prop
// bawah penting cy<=~910 tetap di atas horizon),
// pose-nyata di dalam scene canvas 600x1000, aktor 3D 0 beat (maks 1).
// Skala plane s2,16 SEMUA beat (rev6 beat lampu/kipas/pintu: tepi kanan
// ±101% menutup bocor awan/strip hijau, tepi kiri ±-4%) — isi scene dijaga
// cx70-530 agar prop utuh tidak terpotong tepi. Teks diegetik txtClean
// (sans 700 TANPA stroke gelap; akar blob/smeared rev4-rev5). Hero kaos
// kuning kontras lawan kamar malam biru tua; otak kiri kuning menyala +
// topi satpam + senter, otak kanan biru Zzz — konsisten semua beat.
// Metode 2.5D: gag mulai 4-8 frame sebelum kata pemicu VO, 3 lapisan
// kedalaman tiap beat (foreground/mid/background dalam canvas + paralaks
// kamera), angka dilukis di objek (kalender 2016, MALAM 2, jam, keset
// IBU/KOS/HOTEL), 1 transisi foreground daun pisang beat kirim, veto
// papan tulis (cerita diperankan, scene beda tiap beat), hero berdiri
// hanya beat pintu dan offset kiri menunjuk, bukan tengah panggung.
// VO final 36,90 dtk, 24fps, TOTAL 888 frame. Loop f852 = frame 0 persis.
export const FPS = 24, TOTAL = 888, DECK = 6;
export const SHOTS = [
  { id: 'hook',    a: 0,   b: 72,  light: 'night' }, // ECU terbaring kasur ibu, otak satpam di atas kepala
  { id: 'pintu',   a: 73,  b: 203, light: 'night' }, // tiga pintu IBU/KOS/HOTEL, hero peluk bantal menunjuk
  { id: 'ab',      a: 204, b: 316, light: 'night' }, // kasur empuk trampolin, silang merah, ketuk kepala
  { id: 'lab',     a: 317, b: 464, light: 'night' }, // lab tidur kabel sensor, monitor gelombang, kalender 2016
  { id: 'timpang', a: 465, b: 603, light: 'night' }, // jam melompat + bunyi asing; cut f533 pagi meja makan
  { id: 'malam2',  a: 604, b: 701, light: 'night' }, // MALAM 2, topi satpam lepas, dua belahan Zzz
  { id: 'kirim',   a: 702, b: 803, light: 'pagi'  }, // teras kampung, ECU HP, daun pisang foreground
  { id: 'loop',    a: 804, b: 887, light: 'night' }, // komposisi hook persis, f852 = frame 0
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  night: { az: 8, el: 9, sky: '#1c2450', ground: '#2a2140', hemi: 0.55, sun: '#cdd8ff', sunI: 0.9, fog: '#232a55', fogNear: 60, fogFar: 760,
    skyTop: '#141a3d', skyHor: '#3a3f7a', sunDisc: '#e8ecff', sunSize: 0.0035, sat: 1.05, gain: '#e8ecff', waterDeep: '#1c2450', waterShal: '#3a3f7a',
    glint: '#ffffff', vig: 0.38, shadowExt: 18 },
  pagi: { az: 40, el: 28, sky: '#8ec9e8', ground: '#6a8a4a', hemi: 0.85, sun: '#ffe9b8', sunI: 1.15, fog: '#b8d8e8', fogNear: 80, fogFar: 900,
    skyTop: '#5ea8d8', skyHor: '#ffe9b8', sunDisc: '#fff3d6', sunSize: 0.006, sat: 1.1, gain: '#fff3d6', waterDeep: '#3a7aa8', waterShal: '#8ec9e8',
    glint: '#ffffff', vig: 0.25, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
// Kamera basis rev6 per tipe shot (pos x±-17,4 look x-21,2..-21,9 fov35-44),
// digeser z untuk pan/tracking antar beat agar paralaks terasa.
const CAMS = {
  hook:    [{ f: 0,   pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 36 },
            { f: 72,  pos: [-17.6, 6.72, 0.00], look: [-21.9, 7.00, 0.00], fov: 35 }],
  pintu:   [{ f: 73,  pos: [-17.6, 6.70, 0.35], look: [-21.2, 7.10, 0.28], fov: 42 },
            { f: 203, pos: [-17.4, 6.72, -0.30], look: [-21.2, 7.10, -0.22], fov: 41 }],
  ab:      [{ f: 204, pos: [-17.4, 6.62, 0.10], look: [-21.3, 7.12, 0.00], fov: 43 },
            { f: 316, pos: [-17.6, 6.72, 0.08], look: [-21.3, 7.08, 0.00], fov: 42 }],
  lab:     [{ f: 317, pos: [-18.0, 6.85, 0.30], look: [-21.2, 7.25, 0.22], fov: 38 },
            { f: 464, pos: [-18.3, 6.83, -0.25], look: [-21.2, 7.25, -0.18], fov: 37 }],
  timpang: [{ f: 465, pos: [-17.3, 6.70, 0.10], look: [-21.3, 7.05, 0.00], fov: 43 },
            { f: 532, pos: [-17.5, 6.72, -0.12], look: [-21.3, 7.05, -0.08], fov: 42 },
            { f: 603, pos: [-17.6, 6.70, 0.15], look: [-21.2, 7.10, 0.10], fov: 41 }],
  malam2:  [{ f: 604, pos: [-16.9, 6.80, -0.10], look: [-21.4, 7.05, -0.10], fov: 41 },
            { f: 701, pos: [-17.3, 6.78, -0.05], look: [-21.4, 7.05, -0.05], fov: 44 }],
  kirim:   [{ f: 702, pos: [-17.7, 6.70, 0.15], look: [-21.2, 7.05, 0.10], fov: 42 },
            { f: 803, pos: [-17.9, 6.72, -0.10], look: [-21.2, 7.05, -0.06], fov: 41 }],
  loop:    [{ f: 804, pos: [-17.1, 6.78, 0.05], look: [-21.3, 7.05, 0.05], fov: 38 },
            { f: 851, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 36 },
            { f: 887, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 36 }],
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
// Semua hero di dalam scene canvas (aktor 3D 0 beat, di bawah maks 1).
export const actorsAt = (f, T) => [];
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Primitif canvas 600x1000 pola rev6 persis signature-nya. Zona aman
// isi cx70-530 (s2,16), penting cy<=850, bawah diisi foreground objek.
// Kulit #f5c9a0, rambut #241a12, kaos hero KUNING #ffd93d kontras.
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
// Teks diegetik BERSIH: weight 700, TANPA stroke (stroke gelap txt()
// di atas fill gelap = huruf blob smeared, veto QC rev4+rev5).
const txtClean = (p, t, x, y, size, col = '#06351f', maxW = 180) => {
  const g = p.g; g.save();
  let s = size; g.font = `700 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `700 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const moonWindow = (p, x, y, w, h, lit = false) => {
  rect(p, x, y, w, h, '#11173a', 10);
  p.ell(x + w * 0.66, y + h * 0.3, w * 0.17, w * 0.17, '#ffe98a', 6);
  p.ell(x + w * 0.58, y + h * 0.25, w * 0.14, w * 0.14, '#11173a', 5);
  for (let i = 0; i < 7; i++) p.ell(x + 18 + (i * 37) % (w - 36), y + 24 + (i * 53) % (h - 48), 4, 4, '#ffffff', 4);
  p.line([[x + w / 2, y], [x + w / 2, y + h]], '#0c1130', 9, false);
  p.line([[x, y + h / 2], [x + w, y + h / 2]], '#0c1130', 9, false);
  p.poly([[x - 14, y - 14], [x + 34, y - 14], [x + 22, y + h + 10], [x - 18, y + h + 10]], lit ? '#9e3d5e' : '#5e2440', 7);
  p.poly([[x + w - 34, y - 14], [x + w + 14, y - 14], [x + w + 18, y + h + 10], [x + w - 22, y + h + 10]], lit ? '#9e3d5e' : '#5e2440', 7);
};
// Jam dinding: angka 12/3/6/9 dilukis di muka jam (txtClean), jarum menit
// bisa melompat cepat (spin) untuk gag timpang.
const clockFace = (p, cx, cy, r, f, spin = 0) => {
  p.ell(cx, cy, r, r, '#fff3d6', 11);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    p.ell(cx + (r - 14) * Math.cos(a), cy + (r - 14) * Math.sin(a), 5, 5, '#160f24', 4); }
  txtClean(p, '12', cx, cy - r + 34, 30, '#160f24', 52);
  txtClean(p, '3', cx + r - 32, cy, 30, '#160f24', 36);
  txtClean(p, '6', cx, cy + r - 34, 30, '#160f24', 36);
  txtClean(p, '9', cx - r + 32, cy, 30, '#160f24', 36);
  const ha = -Math.PI / 2 + (11.4 / 12) * Math.PI * 2 + spin * 0.12;
  const ma = -Math.PI / 2 + (25 / 60) * Math.PI * 2 + spin;
  p.line([[cx, cy], [cx + r * 0.48 * Math.cos(ha), cy + r * 0.48 * Math.sin(ha)]], '#160f24', 12, false);
  p.line([[cx, cy], [cx + r * 0.76 * Math.cos(ma), cy + r * 0.76 * Math.sin(ma)]], '#e83a4f', 9, false);
  p.ell(cx, cy, 10, 10, '#160f24', 5);
};
// Kepala hero menghadap kamera. mouth: o|flat|smile|yawn; eyes: open|closed.
const headFront = (p, cx, cy, r, f, lookX = 0, mouth = 'o', eyes = 'open') => {
  const br = 3 * Math.sin(f * 0.12), blink = eyes === 'closed' ? 1 : blinkAt(f, 7);
  p.ell(cx, cy + br, r, r * 0.92, '#f5c9a0', 11);
  p.poly([[cx - r, cy - r * 0.18 + br], [cx - r * 0.92, cy - r * 0.78 + br], [cx - r * 0.4, cy - r * 1.02 + br],
          [cx + r * 0.4, cy - r * 1.02 + br], [cx + r * 0.92, cy - r * 0.78 + br], [cx + r, cy - r * 0.18 + br],
          [cx + r * 0.55, cy - r * 0.42 + br], [cx, cy - r * 0.3 + br], [cx - r * 0.55, cy - r * 0.42 + br]], '#241a12', 9);
  const ey = cy + r * 0.08 + br, ex = r * 0.38, dart = lookX * r * 0.16 + 4 * Math.sin(f * 0.3);
  if (blink > 0.4) {
    p.line([[cx - ex - r * 0.14, ey], [cx - ex + r * 0.14, ey]], '#160f24', 9, false);
    p.line([[cx + ex - r * 0.14, ey], [cx + ex + r * 0.14, ey]], '#160f24', 9, false);
  } else {
    p.ell(cx - ex, ey, r * 0.17, r * 0.2, '#ffffff', 7);
    p.ell(cx + ex, ey, r * 0.17, r * 0.2, '#ffffff', 7);
    p.ell(cx - ex + dart, ey + 2, r * 0.075, r * 0.1, '#160f24', 5);
    p.ell(cx + ex + dart, ey + 2, r * 0.075, r * 0.1, '#160f24', 5);
  }
  p.line([[cx - ex - r * 0.16, ey - r * 0.34], [cx - ex + r * 0.12, ey - r * 0.26]], '#241a12', 9, false);
  p.line([[cx + ex + r * 0.16, ey - r * 0.34], [cx + ex - r * 0.12, ey - r * 0.26]], '#241a12', 9, false);
  if (mouth === 'o') p.ell(cx + lookX * 8, cy + r * 0.52 + br, r * 0.15, r * 0.19, '#8a3b2e', 7);
  else if (mouth === 'yawn') { p.ell(cx, cy + r * 0.54 + br, r * 0.26, r * 0.3, '#8a3b2e', 8);
    p.ell(cx, cy + r * 0.68 + br, r * 0.16, r * 0.12, '#e87a9a', 5); }
  else if (mouth === 'smile') p.line([[cx - r * 0.22, cy + r * 0.48 + br], [cx, cy + r * 0.62 + br], [cx + r * 0.22, cy + r * 0.48 + br]], '#8a3b2e', 9, false);
  else p.line([[cx - r * 0.2, cy + r * 0.55 + br], [cx + r * 0.2, cy + r * 0.5 + br]], '#8a3b2e', 9, false);
  p.ell(cx - r * 0.68, cy + r * 0.38 + br, r * 0.14, r * 0.09, '#f0a868', 5);
  p.ell(cx + r * 0.68, cy + r * 0.38 + br, r * 0.14, r * 0.09, '#f0a868', 5);
};
// Kepala hero PROFIL (dir=1 kanan, -1 kiri): hidung, satu mata, telinga.
const headProfile = (p, cx, cy, r, f, dir = 1, earBig = false, eyes = 'open') => {
  const br = 3 * Math.sin(f * 0.12), blink = eyes === 'closed' ? 1 : blinkAt(f, 7);
  p.ell(cx, cy + br, r * 0.94, r, '#f5c9a0', 11);
  p.poly([[cx - dir * r * 0.98, cy + r * 0.3 + br], [cx - dir * r * 0.9, cy - r * 0.7 + br],
          [cx - dir * r * 0.3, cy - r * 1.02 + br], [cx + dir * r * 0.55, cy - r * 0.92 + br],
          [cx + dir * r * 0.92, cy - r * 0.4 + br], [cx + dir * r * 0.6, cy - r * 0.34 + br],
          [cx, cy - r * 0.44 + br], [cx - dir * r * 0.55, cy - r * 0.2 + br]], '#241a12', 9);
  p.poly([[cx + dir * r * 0.86, cy + r * 0.02 + br], [cx + dir * r * 1.14, cy + r * 0.22 + br],
          [cx + dir * r * 0.84, cy + r * 0.34 + br]], '#f5c9a0', 8);
  const ey = cy - r * 0.02 + br;
  if (blink > 0.4) p.line([[cx + dir * r * 0.3, ey], [cx + dir * r * 0.62, ey]], '#160f24', 9, false);
  else {
    p.ell(cx + dir * r * 0.46, ey, r * 0.15, r * 0.19, '#ffffff', 7);
    p.ell(cx + dir * r * 0.54, ey + 2, r * 0.07, r * 0.1, '#160f24', 5);
  }
  p.line([[cx + dir * r * 0.26, ey - r * 0.36], [cx + dir * r * 0.66, ey - r * 0.28]], '#241a12', 9, false);
  p.ell(cx - dir * r * 0.08, cy + r * 0.14 + br, r * (earBig ? 0.24 : 0.16), r * (earBig ? 0.3 : 0.21), '#f0b888', 8);
  p.ell(cx + dir * r * 0.62, cy + r * 0.58 + br, r * 0.13, r * 0.17, '#8a3b2e', 7);
};
// OTAK dua belahan: kiri kuning menyala + topi satpam + senter menyapu,
// kanan biru Zzz. awake=false: dua belahan biru, topi lepas (capOff 0..1
// melayang ke gantungan), senter mati/digantung. s = skala (1 = lebar ±250).
const brain = (p, cx, cy, s, f, o = {}) => {
  const awake = o.awake !== false, torchOn = !!o.torch, capOff = o.capOff || 0;
  const bob = 4 * Math.sin(f * 0.16), y = cy + bob;
  const L = awake ? '#ffd93d' : '#5e8ae8', R = '#5e8ae8';
  // kerucut senter di belakang otak, menyapu kiri-kanan
  if (torchOn) {
    const sw = Math.sin(f * 0.14) * 0.55, tx = cx - 108 * s, ty = y + 34 * s;
    const cl = Math.min(300 * s, 340); // REVISI 1: kerucut senter dibatasi, otak besar tidak mencuci wajah
    const ex = tx + Math.cos(Math.PI + sw) * cl, ey = ty + Math.sin(Math.PI + sw) * cl;
    const px = Math.cos(Math.PI / 2 + sw) * Math.min(74 * s, 90), py = Math.sin(Math.PI / 2 + sw) * Math.min(74 * s, 90);
    const g = p.g; g.save(); g.globalAlpha = 0.32;
    p.poly([[tx, ty], [ex + px, ey + py], [ex - px, ey - py]], '#ffe98a', 2);
    g.restore();
  }
  // belahan kanan (biru tidur) lalu kiri (kuning berjaga): gumpalan berlapis
  const hemi = (hx, col) => {
    p.ell(hx, y, 62 * s, 56 * s, col, 9);
    p.ell(hx - 34 * s, y - 30 * s, 40 * s, 36 * s, col, 8);
    p.ell(hx + 34 * s, y - 30 * s, 40 * s, 36 * s, col, 8);
    p.ell(hx, y - 48 * s, 42 * s, 34 * s, col, 8);
    p.ell(hx - 40 * s, y + 26 * s, 36 * s, 30 * s, col, 8);
    p.ell(hx + 40 * s, y + 26 * s, 36 * s, 30 * s, col, 8);
  };
  hemi(cx + 58 * s, R); hemi(cx - 58 * s, L);
  p.line([[cx, y - 72 * s], [cx, y + 52 * s]], '#160f24', 8, false); // belahan tengah
  // lekuk otak (gyri) dua sisi
  p.line([[cx - 88 * s, y - 18 * s], [cx - 58 * s, y - 34 * s], [cx - 30 * s, y - 14 * s]], '#b8860b', 6, false);
  p.line([[cx - 82 * s, y + 26 * s], [cx - 52 * s, y + 10 * s], [cx - 26 * s, y + 30 * s]], '#b8860b', 6, false);
  p.line([[cx + 30 * s, y - 14 * s], [cx + 58 * s, y - 34 * s], [cx + 88 * s, y - 18 * s]], '#2a4a8a', 6, false);
  p.line([[cx + 26 * s, y + 30 * s], [cx + 52 * s, y + 10 * s], [cx + 82 * s, y + 26 * s]], '#2a4a8a', 6, false);
  // mata: kiri terbuka waspada (atau tertutup bila pensiun), kanan tertutup
  if (awake) { p.ell(cx - 58 * s, y + 2 * s, 15 * s, 18 * s, '#ffffff', 6);
    p.ell(cx - 62 * s, y + 4 * s, 7 * s, 9 * s, '#160f24', 4); }
  else p.line([[cx - 74 * s, y + 2 * s], [cx - 42 * s, y + 2 * s]], '#160f24', 7, false);
  p.line([[cx + 42 * s, y + 2 * s], [cx + 74 * s, y + 2 * s]], '#160f24', 7, false);
  // topi satpam di belahan kiri; capOff melayangkannya ke kanan-atas
  // REVISI 1: topi melayang KIRI ke gantungan, bukan menutup kalender MALAM 2
  const capX = cx - 58 * s - capOff * 95 * s, capY = y - 78 * s - capOff * 46 * s + capOff * 10 * Math.sin(f * 0.2);
  p.poly([[capX - 52 * s, capY + 16 * s], [capX - 44 * s, capY - 26 * s], [capX + 44 * s, capY - 26 * s], [capX + 52 * s, capY + 16 * s]], '#1d2a5e', 8);
  p.poly([[capX - 66 * s, capY + 16 * s], [capX + 66 * s, capY + 16 * s], [capX + 58 * s, capY + 30 * s], [capX - 58 * s, capY + 30 * s]], '#141f45', 7); // lidah topi
  p.ell(capX, capY - 4 * s, 13 * s, 13 * s, '#ffd93d', 6);              // lencana
  txtClean(p, '★', capX, capY - 3 * s, Math.round(20 * s), '#7a5a00', 26);
  // senter di tangan belahan kiri (atau tergantung bila pensiun)
  const sx = awake ? cx - 112 * s : cx + 128 * s, sy = awake ? y + 34 * s : y - 30 * s;
  if (!awake) p.line([[sx, sy - 44 * s], [sx, sy - 12 * s]], '#9aa6c8', 6, false); // tali gantungan
  p.poly([[sx - 12 * s, sy - 14 * s], [sx + 16 * s, sy - 20 * s], [sx + 20 * s, sy + 16 * s], [sx - 8 * s, sy + 20 * s]], '#e83a4f', 7);
  p.ell(sx - 12 * s, sy + 2 * s, 9 * s, 16 * s, torchOn ? '#ffe98a' : '#cfd6ff', 6);
  // Zzz belahan kanan (+ kiri bila pensiun), melayang naik
  const zz = (zx, zy, ph) => txt(p, 'Zzz', zx + 6 * Math.sin(f * 0.12 + ph), zy - ((f * 0.7 + ph * 9) % 26), Math.round(Math.min(38 * s, 48)), '#9fd8ff', 110);
  zz(cx + 104 * s, y - 52 * s, 1);
  if (!awake) zz(cx - 104 * s, y - 52 * s, 4);
};
// Koper: terbuka (tutup miring + baju) atau rapi tertutup bergagang.
const suitcase = (p, x, y, w, open) => {
  if (open) {
    p.poly([[x, y], [x - 26, y - 118], [x + w - 60, y - 148], [x + w - 30, y - 30]], '#8a5a34', 9); // tutup terbuka miring
    rect(p, x, y, w, 86, '#a86a3e', 9);
    p.ell(x + w * 0.3, y + 8, 44, 26, '#e87a9a', 7);                    // baju menyembul
    p.ell(x + w * 0.62, y + 2, 48, 30, '#39c98a', 7);
    p.ell(x + w * 0.85, y + 14, 34, 22, '#ffd93d', 7);
    p.line([[x + 14, y + 44], [x + w - 14, y + 44]], '#7a4a26', 7, false);
  } else {
    rect(p, x, y, w, 96, '#a86a3e', 9);
    p.line([[x + w * 0.34, y], [x + w * 0.34, y - 34], [x + w * 0.66, y - 34], [x + w * 0.66, y]], '#5e3a1e', 10, false);
    p.line([[x + 16, y], [x + 16, y + 96]], '#7a4a26', 8, false);
    p.line([[x + w - 16, y], [x + w - 16, y + 96]], '#7a4a26', 8, false);
    rect(p, x + w * 0.42, y + 34, w * 0.16, 26, '#ffd93d', 6);          // kunci koper
  }
};
// 1. HOOK ECU terbaring kasur rumah ibu: wajah besar mata terbuka, otak
// satpam di atas kepala (senter menyala f12, sebelum "berjaga" f18),
// koper terbuka foreground kanan bawah, foto keluarga dinding kanan atas.
// t = frame lokal beat; torchAt = frame lokal senter mulai menyala.
const sceneHook = (t, torchAt = 12) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  moonWindow(p, 72, 292, 138, 188);
  // foto keluarga berbingkai kanan atas (ibu + hero + saudara)
  rect(p, 404, 292, 132, 104, '#8a5a34', 9);
  rect(p, 416, 304, 108, 80, '#ffe9b8', 6);
  p.ell(448, 342, 17, 20, '#f5c9a0', 6); p.ell(448, 324, 19, 12, '#3a3a3a', 5); // ibu sanggul
  p.poly([[430, 384], [466, 384], [458, 360], [438, 360]], '#9e3d5e', 6);
  p.ell(488, 348, 15, 18, '#f5c9a0', 6);
  p.poly([[472, 384], [504, 384], [498, 364], [478, 364]], '#ffd93d', 6); // hero kaos kuning di foto
  rect(p, -40, 470, 680, 190, '#4a2e6e', 10);                            // sandaran kasur
  for (let i = 0; i < 6; i++) p.line([[60 + i * 100, 486], [60 + i * 100, 644]], '#3a2358', 8, false);
  rect(p, 42, 540, 320, 200, '#ffffff', 11);                             // bantal motif bunga kasur ibu
  for (let i = 0; i < 5; i++) { const fx = 84 + i * 62, fy = 584 + (i % 2) * 92;
    for (let k = 0; k < 5; k++) { const a = k * 1.257;
      p.ell(fx + 13 * Math.cos(a), fy + 13 * Math.sin(a), 10, 10, '#ff8fa3', 5); }
    p.ell(fx, fy, 8, 8, '#ffd93d', 5); }
  headFront(p, 185, 650, 100, t, -1, 'o');                               // wajah besar turun sedikit, mata terbuka lebar
  p.poly([[-40, 730], [290, 700], [640, 756], [640, 1040], [-40, 1040]], '#2a6ea8', 10); // selimut diagonal foreground
  p.poly([[-40, 730], [290, 700], [640, 756], [640, 826], [290, 774], [-40, 806]], '#3580bd', 6);
  for (let i = 0; i < 4; i++) p.line([[60 + i * 150, 816], [116 + i * 150, 990]], '#1f5585', 7, false);
  const grip = 4 * Math.sin(t * 0.3);
  p.line([[300, 756], [352, 706 + grip]], '#ffd93d', 40, false);         // lengan kaos kuning cengkeram selimut
  p.ell(360, 702 + grip, 30, 26, '#f5c9a0', 9);
  suitcase(p, 368, 820, 168, true);                                      // koper terbuka utuh di atas selimut kaki kasur
  // REVISI 1: otak satpam 1,63x (s0,92->1,50; 1,70x persis terpotong
  // tepi kanan) di atas/samping kepala, utuh di frame: tepi canvas
  // x129-531, cap atas cy424 = ±18% frame, di bawah teks hook caption
  // (margin atas 260/3840 + 2 baris fs170 berakhir ±16-17% frame).
  // Belahan kiri kuning+topi+senter dan kanan biru Zzz di atas mata hero.
  brain(p, 330, 580, 1.5, t, { torch: t >= torchAt });
};
// 2. PINTU: tiga pintu IBU/KOS/HOTEL label di keset, hero offset kiri
// peluk bantal menunjuk bergantian (ibu f~104, kos f~126, hotel f~143)
// lalu ke kamera ("Komentar" f171). Pintu ibu membuka sejak f77
// (sebelum "kasur siapa" f~83). Pilar foreground tepi = lapisan dekat.
const scenePintu = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#2a2f5e', 2);
  const doors = [
    { cx: 138, label: 'IBU', col: '#8a5a34', bed: '#ff8fa3', openAt: 77 },
    { cx: 302, label: 'KOS', col: '#3a6a8a', bed: '#7ec8f7', openAt: 122 },
    { cx: 466, label: 'HOTEL', col: '#6a3a8a', bed: '#ffd93d', openAt: 139 },
  ];
  doors.forEach((d) => {
    const open = smooth(ramp(f, d.openAt, d.openAt + 18));
    rect(p, d.cx - 74, 238, 148, 452, '#141a3d', 10);                    // lubang pintu gelap
    if (open > 0.15) {                                                   // kasur mini di balik pintu
      rect(p, d.cx - 58, 556, 116, 62, d.bed, 8);
      rect(p, d.cx - 52, 522, 52, 40, '#ffffff', 7);
      p.ell(d.cx + 34, 470, 26, 30, '#ffe98a', 6);                       // lampu kamar menyala
    }
    const wDoor = 148 * (1 - open * 0.78);                               // daun pintu menyempit = membuka
    rect(p, d.cx - 74, 238, wDoor, 452, d.col, 9);
    rect(p, d.cx - 58, 272, Math.max(18, wDoor - 32), 150, d.col, 6);
    rect(p, d.cx - 58, 452, Math.max(18, wDoor - 32), 190, d.col, 6);
    p.ell(d.cx - 74 + wDoor - 18, 472, 11, 11, '#ffd93d', 6);            // gagang ikut daun pintu
    p.poly([[d.cx - 82, 716], [d.cx + 82, 716], [d.cx + 96, 786], [d.cx - 96, 786]], '#7a2e4a', 8); // keset
    txtClean(p, d.label, d.cx, 752, 40, '#ffe9b8', 150);                 // label dilukis di keset
  });
  // lantai + karpet foreground (bukan lantai kosong)
  p.poly([[-40, 792], [640, 792], [640, 1040], [-40, 1040]], '#5e4630', 8);
  for (let i = 0; i < 6; i++) p.line([[40 + i * 110, 802], [10 + i * 110, 1030]], '#463322', 6, false);
  p.poly([[110, 824], [490, 824], [548, 1040], [52, 1040]], '#4a2e6e', 8);
  p.ell(300, 932, 150, 50, '#5e3d8a', 6);
  // hero offset kiri peluk bantal, kaki menapak karpet
  const point = f < 118 ? 0 : f < 136 ? 1 : f < 164 ? 2 : 3;            // 3 = tunjuk kamera
  const tx = [138, 302, 466, 300][point], ty = [430, 430, 430, 560][point];
  const sway = 4 * Math.sin(f * 0.14);
  p.line([[196, 690], [178, 856]], '#2a4a8a', 40, false);                // kaki kiri celana
  p.line([[238, 690], [258, 856]], '#2a4a8a', 40, false);                // kaki kanan
  p.ell(168, 872, 42, 16, '#160f24', 8); p.ell(268, 872, 42, 16, '#160f24', 8); // telapak menapak
  p.poly([[168, 470], [268, 470], [282, 700], [154, 700]], '#ffd93d', 10); // torso kaos kuning
  p.ell(218, 488, 56, 32, '#ffd93d', 8);
  rect(p, 118, 540, 118, 132, '#ffffff', 10);                            // bantal dipeluk lengan kiri
  for (let i = 0; i < 3; i++) p.ell(146 + i * 32, 584 + (i % 2) * 44, 11, 11, '#ff8fa3', 5);
  p.line([[176, 520], [150, 640]], '#ffd93d', 36, false);                // lengan kiri memeluk bantal
  p.ell(152, 652, 26, 22, '#f5c9a0', 9);
  if (point < 3) {                                                       // lengan kanan menunjuk pintu
    p.line([[262, 520], [tx - 30, ty + 40]], '#ffd93d', 36, false);
    p.ell(tx - 22, ty + 36, 27, 23, '#f5c9a0', 9);
    p.line([[tx - 6, ty + 28], [tx + 26, ty + 18]], '#f5c9a0', 13, false); // jari telunjuk
  } else {                                                               // tunjuk kamera: tangan besar foreground
    p.line([[262, 540], [322, 606]], '#ffd93d', 40, false);
    p.ell(352, 632, 52, 46, '#f5c9a0', 10);
    p.line([[352, 632], [352, 548]], '#f5c9a0', 24, false);             // jari ke penonton
    p.ell(352, 540, 17, 17, '#f5c9a0', 7);
  }
  headFront(p, 218 + sway, 392, 82, f, point === 3 ? 0 : 1, point === 3 ? 'smile' : 'o');
  // pilar kusen foreground tepi kiri-kanan (lapisan dekat paralaks)
  rect(p, -40, -40, 72, 1080, '#1a2148', 4);
  rect(p, 568, -40, 72, 1080, '#1a2148', 4);
};
// 3. AB: low angle ujung kasur. Kasur empuk memantul trampolin sejak
// f206 (sebelum "keras" f212), hero tekan kasur menggeleng, ketuk kepala
// f258-292, otak satpam kecil mengangguk. Silang merah di sprei.
const sceneAB = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  moonWindow(p, 76, 240, 140, 192);
  rect(p, 392, 250, 128, 100, '#8a5a34', 9);                             // foto keluarga sama (kamar ibu)
  rect(p, 404, 262, 104, 76, '#ffe9b8', 6);
  p.ell(440, 300, 16, 19, '#f5c9a0', 6); p.ell(478, 306, 14, 17, '#f5c9a0', 6);
  p.poly([[462, 338], [494, 338], [488, 320], [468, 320]], '#ffd93d', 6);
  rect(p, -40, 430, 680, 170, '#4a2e6e', 10);                            // sandaran kasur
  const bounce = f >= 206 && f < 252 ? Math.abs(Math.sin((f - 206) * 0.42)) * 26 : 0;
  const dent = f >= 232 && f < 258 ? 20 : 0;                             // lekukan ditekan tangan
  // matras foreground besar memantul (permukaan bergelombang)
  p.poly([[-40, 660 - bounce], [150, 622 - bounce * 1.4], [330, 656 - bounce], [500, 624 - bounce * 1.3],
          [640, 658 - bounce], [640, 1040], [-40, 1040]], '#ff8fa3', 10); // sprei bunga pink kasur ibu
  p.poly([[-40, 660 - bounce], [150, 622 - bounce * 1.4], [330, 656 - bounce], [500, 624 - bounce * 1.3],
          [640, 658 - bounce], [640, 724], [-40, 724]], '#ffa8bc', 6);
  for (let i = 0; i < 6; i++) { const fx = 70 + i * 92, fy = 776 + (i % 2) * 96;
    for (let k = 0; k < 5; k++) { const a = k * 1.257;
      p.ell(fx + 14 * Math.cos(a), fy + 14 * Math.sin(a), 11, 11, '#ffffff', 5); }
    p.ell(fx, fy, 8, 8, '#ffd93d', 5); }
  // silang merah besar di sprei (bukan kasurnya yang salah)
  p.line([[118, 700 - bounce], [252, 820]], '#e83a4f', 26, false);
  p.line([[252, 700 - bounce], [118, 820]], '#e83a4f', 26, false);
  p.ell(185, 650 - bounce - dent, 66, 20, '#e87a9a', 6);                // lekukan kontak tangan
  // hero duduk di kasur kanan, badan ikut memantul
  const hy = -bounce * 0.7;
  p.poly([[356, 470 + hy], [478, 470 + hy], [496, 700 + hy], [340, 700 + hy]], '#ffd93d', 10);
  p.ell(417, 488 + hy, 64, 34, '#ffd93d', 8);
  p.line([[372, 540 + hy], [212, 636 - bounce - dent]], '#ffd93d', 38, false); // lengan tekan kasur
  p.ell(196, 642 - bounce - dent, 34, 24, '#f5c9a0', 9);                // telapak menekan sprei
  const knock = f >= 258 && f < 294 ? Math.abs(Math.sin((f - 258) * 0.55)) : 0;
  if (knock > 0) {                                                       // ketuk kepala sendiri
    p.line([[472, 540 + hy], [492, 430 + hy - knock * 16]], '#ffd93d', 36, false);
    p.ell(490, 414 + hy - knock * 18, 30, 28, '#f5c9a0', 9);            // kepalan di dahi samping
    for (let i = 0; i < 3; i++) p.line([[512, 372 + hy - i * 22], [540, 360 + hy - i * 22]], '#ffe98a', 8, false);
  } else {
    p.line([[472, 540 + hy], [516, 650 + hy]], '#ffd93d', 36, false);
    p.ell(522, 662 + hy, 28, 24, '#f5c9a0', 9);
  }
  const shake = f >= 238 && f < 258 ? 10 * Math.sin(f * 0.9) : 0;        // menggeleng: bukan kasurnya
  headFront(p, 417 + shake, 392 + hy, 92, f, -1, f >= 258 ? 'smile' : 'flat');
  brain(p, 350, 300 + hy + (f >= 258 ? 8 * Math.sin((f - 258) * 0.55) : 0), 1.0, f, { torch: f >= 258 }); // REVISI 1: otak 1,61x turun, utuh x216-484, di atas mata hero
};
// 4. LAB tidur: hero terbaring kabel sensor warna-warni, monitor gelombang
// objek scene kanan (gelombang kiri dangkal sejak f331, sebelum
// "jaringan" f339), kalender 2016, otak patroli senter di atas bantal.
// Kabel foreground tebal bawah = lapisan dekat.
const sceneLab = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1d2a4a', 2);
  for (let i = 0; i < 5; i++) p.line([[-40, 300 + i * 110], [640, 300 + i * 110]], '#24365e', 6, false); // ubin lab
  // kalender 2016 dinding kiri atas (angka di objek)
  rect(p, 76, 238, 118, 132, '#fff3d6', 8);
  rect(p, 76, 238, 118, 34, '#e83a4f', 6);
  txtClean(p, '2016', 135, 322, 46, '#160f24', 104);
  for (let i = 0; i < 4; i++) p.ell(96 + i * 26, 352, 5, 5, '#9aa6c8', 4);
  // monitor gelombang kanan: badan, layar, kenop, kaki beroda (objek, bukan panel)
  rect(p, 352, 300, 196, 238, '#2a3350', 10);
  rect(p, 368, 316, 164, 168, '#0d1f1a', 8);
  const shallow = smooth(ramp(f, 331, 345));                             // kiri jadi dangkal sebelum "jaringan"
  const wave = (y0, amp, col, ph) => {
    const pts = [];
    for (let i = 0; i <= 20; i++) pts.push([376 + i * 7.4, y0 + Math.sin(i * 1.15 + f * 0.3 + ph) * amp]);
    p.line(pts, col, 7, false);
  };
  wave(362, lerp(30, 8, shallow), '#ffd93d', 0);                         // belahan kiri dangkal kuning
  wave(438, 30, '#5e8ae8', 2);                                          // belahan kanan dalam biru
  p.ell(396, 512, 14, 14, '#e83a4f', 6); p.ell(440, 512, 14, 14, '#39c98a', 6);
  rect(p, 464, 500, 66, 24, '#39c98a', 6);
  p.line([[450, 538], [450, 612]], '#2a3350', 16, false);
  p.line([[392, 612], [508, 612]], '#2a3350', 14, false);
  p.ell(404, 632, 17, 17, '#160f24', 7); p.ell(496, 632, 17, 17, '#160f24', 7); // roda monitor menapak
  // kasur lab + bantal + hero terbaring kontak jelas
  rect(p, -40, 612, 680, 120, '#3a4a6e', 10);
  rect(p, -40, 612, 680, 40, '#4a5e8a', 8);
  rect(p, 62, 500, 300, 128, '#ffffff', 11);                             // bantal lab
  p.ell(212, 624, 130, 20, '#2c3a58', 5);                                // lekukan matras bawah kepala/badan
  headFront(p, 212, 566, 104, f, 1, 'flat', f > 380 ? 'closed' : 'open');
  p.poly([[-40, 700], [330, 668], [640, 716], [640, 1040], [-40, 1040]], '#2a6ea8', 10); // selimut lab foreground
  p.poly([[-40, 700], [330, 668], [640, 716], [640, 784], [330, 740], [-40, 772]], '#3580bd', 6);
  p.line([[300, 724], [356, 684]], '#ffd93d', 38, false);                // lengan kaos kuning di atas selimut
  p.ell(364, 680, 29, 25, '#f5c9a0', 9);
  // kabel sensor warna-warni kepala -> monitor
  const cables = ['#e83a4f', '#ffd93d', '#39c98a', '#7ec8f7'];
  cables.forEach((col, i) => {
    const sx = 160 + i * 36, sy = 478 + (i % 2) * 22;
    p.line([[sx, sy], [sx + 90, sy - 64 - i * 14], [368, 400 + i * 34]], col, 8, false);
    p.ell(sx, sy, 12, 12, col, 6);                                      // elektroda di kepala
  });
  // otak patroli di atas bantal: geser kiri-kanan, senter menyapu
  const patrol = 295 + 24 * Math.sin(f * 0.045);
  brain(p, patrol, 405, 0.9, f, { torch: true }); // REVISI 1: otak 1,36x, satpam terbaca, di atas kepala, tidak menutup monitor/jam
  p.line([[patrol - 60, 478], [patrol + 60, 478]], '#cfd6ff', 7, false); // jejak patroli di bantal
  // kabel foreground tebal melintang bawah (lapisan dekat)
  p.line([[-40, 912], [180, 862], [420, 922], [640, 872]], '#e83a4f', 15, false);
  p.line([[-40, 966], [220, 916], [460, 972], [640, 926]], '#39c98a', 15, false);
};
// 5A TIMPANG: jam dinding besar jarum melompat sejak f465 (sebelum
// "timpang" f471), gelombang bunyi jangkrik/kucing masuk jendela ke
// telinga, hero bolak-balik badan. 5B cut f533 pagi meja makan menguap,
// ibu sodorkan teh cahaya hangat.
const sceneTimpang = (f) => (p) => {
  if (f >= 533) return scenePagi(f)(p);
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  const spin = f >= 465 ? (f - 465) * 0.34 : 0;                         // jarum menit melompat berputar
  clockFace(p, 196, 392, 128, f, spin);
  // jendela kanan: kucing lewat + jangkrik, gelombang bunyi masuk
  moonWindow(p, 398, 286, 150, 204);
  const catX = 430 + ((f - 465) % 68) * 1.5;
  p.ell(catX, 448, 34, 20, '#160f24', 7);                                // badan kucing siluet di kusen
  p.ell(catX + 36, 432, 17, 16, '#160f24', 6);
  p.poly([[catX + 24, 420], [catX + 30, 402], [catX + 40, 418]], '#160f24', 5);
  p.poly([[catX + 42, 418], [catX + 52, 402], [catX + 54, 422]], '#160f24', 5);
  p.line([[catX - 32, 442], [catX - 56, 414 + 8 * Math.sin(f * 0.3)]], '#160f24', 9, false); // ekor
  for (let i = 0; i < 3; i++) {                                         // gelombang bunyi ke telinga hero
    const rr = 44 + i * 42 + 8 * Math.sin(f * 0.35 - i);
    p.line([[398 - rr * 0.3, 400 - rr * 0.62], [398 - rr * 0.72, 400], [398 - rr * 0.3, 400 + rr * 0.62]], '#9fd8ff', 9, false);
  }
  txt(p, '♪', 368, 316 + 6 * Math.sin(f * 0.3), 46, '#9fd8ff', 60);
  // kasur + hero bolak-balik (profil berganti arah tiap ±17 frame)
  rect(p, -40, 560, 680, 150, '#4a2e6e', 10);
  rect(p, 84, 540, 300, 130, '#ffffff', 11);
  const flip = Math.floor((f - 465) / 17) % 2 === 0 ? 1 : -1;
  const rollX = flip * 14 * Math.sin((f - 465) * 0.18);
  p.ell(234 + rollX, 668, 140, 20, '#3a2358', 5);                        // lekukan kasur
  headProfile(p, 234 + rollX, 604, 96, f, flip, true);                   // telinga besar ke jendela
  brain(p, 425, 580, 0.92, f, { torch: true });                         // REVISI 1: otak 1,53x satpam siaga samping kepala, utuh x302-548
  p.poly([[-40, 716], [320, 680], [640, 730], [640, 1040], [-40, 1040]], '#2a6ea8', 10); // selimut foreground
  p.poly([[-40, 716], [320, 680], [640, 730], [640, 798], [320, 756], [-40, 788]], '#3580bd', 6);
  for (let i = 0; i < 4; i++) p.line([[60 + i * 150, 806], [116 + i * 150, 990]], '#1f5585', 7, false);
};
const scenePagi = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#f7d9a8', 2);                            // dapur pagi cahaya hangat
  rect(p, 72, 240, 170, 220, '#ffe9b8', 10);                             // jendela pagi
  p.ell(186, 306, 34, 34, '#ffd93d', 7);
  for (let i = 0; i < 8; i++) { const a = i * 0.785;
    p.line([[186 + 46 * Math.cos(a), 306 + 46 * Math.sin(a)], [186 + 62 * Math.cos(a), 306 + 62 * Math.sin(a)]], '#f0a868', 8, false); }
  p.line([[157, 240], [157, 460]], '#c89a5e', 9, false);
  p.poly([[58, 226], [104, 226], [92, 470], [52, 470]], '#e87a9a', 7);   // gorden
  rect(p, 392, 258, 130, 96, '#8a5a34', 9);                              // foto keluarga sama
  rect(p, 404, 270, 106, 72, '#fff3d6', 6);
  p.ell(438, 308, 15, 18, '#f5c9a0', 6); p.ell(476, 314, 13, 16, '#f5c9a0', 6);
  p.poly([[458, 342], [490, 342], [484, 326], [464, 326]], '#ffd93d', 6);
  // ibu kanan menyodorkan teh (sanggul, daster)
  const serve = smooth(ramp(f, 545, 575));
  p.poly([[414, 520], [512, 520], [532, 760], [394, 760]], '#9e3d5e', 10);
  p.ell(463, 540, 54, 30, '#9e3d5e', 8);
  p.line([[428, 580], [lerp(392, 330, serve), lerp(660, 640, serve)]], '#9e3d5e', 34, false); // lengan sodorkan
  p.ell(lerp(388, 324, serve), lerp(664, 642, serve), 26, 22, '#f5c9a0', 9);
  const gx = lerp(372, 308, serve), gy = lerp(622, 600, serve);          // gelas teh di tangan ibu
  rect(p, gx - 24, gy, 48, 58, '#d6f2ff', 7);
  rect(p, gx - 24, gy + 18, 48, 40, '#b86a2e', 6);
  for (let i = 0; i < 2; i++) p.line([[gx - 10 + i * 20, gy - 8], [gx - 16 + i * 20 + 6 * Math.sin(f * 0.25 + i), gy - 40]], '#ffffff', 7, false); // uap teh
  headFront(p, 463, 442, 76, f, -1, 'smile');
  p.ell(463, 356, 30, 24, '#3a3a3a', 8);                                 // sanggul ibu
  // hero duduk kiri menguap lebar, kepala terkantuk
  const nod = 8 * Math.sin(f * 0.1);
  p.poly([[150, 540], [272, 540], [288, 760], [134, 760]], '#ffd93d', 10);
  p.ell(211, 558, 62, 32, '#ffd93d', 8);
  p.line([[168, 620], [150, 730]], '#ffd93d', 36, false);                // lengan lemas ke meja
  p.ell(148, 742, 28, 22, '#f5c9a0', 9);
  p.line([[258, 620], [292, 712]], '#ffd93d', 36, false);
  p.ell(296, 724, 28, 22, '#f5c9a0', 9);
  headFront(p, 211, 452 + nod, 94, f, 1, 'yawn', 'closed');              // menguap lebar mata terpejam
  p.ell(120, 402 + nod, 30, 36, '#f5c9a0', 9);                           // tangan menutup muluap samping
  // meja makan foreground + piring sarapan
  p.poly([[-40, 768], [640, 768], [640, 1040], [-40, 1040]], '#8a5a34', 10);
  p.poly([[-40, 768], [640, 768], [640, 826], [-40, 826]], '#a86a3e', 7);
  p.ell(211, 856, 86, 30, '#ffffff', 8);                                 // piring hero
  p.ell(211, 850, 52, 20, '#fff3d6', 6);
  p.ell(211, 848, 22, 14, '#f0a868', 6);                                 // telur mata sapi
  p.ell(430, 856, 76, 28, '#ffffff', 8);
  p.ell(430, 850, 44, 18, '#f7d9a8', 6);
  rect(p, 96, 892, 52, 62, '#d6f2ff', 7); rect(p, 96, 914, 52, 40, '#b86a2e', 6); // teh hero di meja
};
// 6. MALAM 2 wide kamar: kalender MALAM 2, topi satpam terlepas sejak
// f604 (sebelum "kedua" f610) melayang ke gantungan, senter digantung,
// dua belahan Zzz, hero tidur senyum, koper rapi.
const sceneMalam2 = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#2c2a52', 2);                            // kamar lebih hangat dikenal
  moonWindow(p, 72, 252, 136, 184, true);
  rect(p, 372, 268, 128, 150, '#fff3d6', 8);                             // REVISI 1: kalender turun+kiri, utuh terbaca
  rect(p, 372, 268, 128, 36, '#39c98a', 6);
  txtClean(p, 'MALAM', 436, 342, 38, '#160f24', 116);
  txtClean(p, '2', 436, 388, 52, '#e83a4f', 60);
  p.line([[300, 252], [300, 330]], '#9aa6c8', 7, false);                 // gantungan baju
  p.poly([[262, 330], [338, 330], [326, 452], [274, 452]], '#39c98a', 8); // baju tergantung rapi
  p.line([[262, 330], [300, 306], [338, 330]], '#9aa6c8', 8, false);
  rect(p, -40, 500, 680, 160, '#5e3d6e', 10);                            // sandaran kasur
  rect(p, 76, 512, 320, 150, '#ffffff', 11);                             // bantal
  for (let i = 0; i < 4; i++) { const fx = 122 + i * 70, fy = 556 + (i % 2) * 62;
    for (let k = 0; k < 5; k++) { const a = k * 1.257;
      p.ell(fx + 12 * Math.cos(a), fy + 12 * Math.sin(a), 9, 9, '#ff8fa3', 5); }
    p.ell(fx, fy, 7, 7, '#ffd93d', 5); }
  p.ell(236, 660, 140, 20, '#4a2e5e', 5);                                // lekukan kasur kontak badan
  headFront(p, 236, 592, 104, f, 0, 'smile', 'closed');                  // tidur nyenyak senyum
  const capOff = smooth(ramp(f, 604, 648));                              // topi lepas sebelum "kedua"
  brain(p, 425, 478, 0.82, f, { awake: capOff < 0.5, torch: false, capOff }); // REVISI 1: turun di bawah kalender, topi lepas ke gantungan kiri
  p.poly([[-40, 716], [320, 680], [640, 730], [640, 1040], [-40, 1040]], '#2a6ea8', 10); // selimut foreground
  p.poly([[-40, 716], [320, 680], [640, 730], [640, 798], [320, 756], [-40, 788]], '#3580bd', 6);
  for (let i = 0; i < 4; i++) p.line([[60 + i * 150, 806], [116 + i * 150, 990]], '#1f5585', 7, false);
  p.line([[300, 724], [356, 690]], '#ffd93d', 38, false);                // lengan santai di selimut
  p.ell(364, 686, 29, 25, '#f5c9a0', 9);
  suitcase(p, 408, 812, 156, false);                                     // koper rapi tertutup
};
// 7. KIRIM teras kampung pagi: ECU HP dua tangan chat "kasur ibu nih" +
// ikon kirim, saudara latar menguap pijat punggung (notifikasi bergetar
// sejak f706, sebelum "saudara" f713), daun pisang foreground menutupi
// kamera f756-796 (transisi foreground wajib).
const sceneKirim = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#a8d8f0', 2);                            // langit pagi kampung
  p.ell(500, 286, 40, 40, '#ffd93d', 8);
  p.poly([[-40, 420], [180, 300], [420, 420]], '#8a5a34', 9);            // atap rumah kampung
  p.poly([[-40, 420], [420, 420], [420, 720], [-40, 720]], '#f7e3c0', 8); // dinding rumah
  rect(p, 96, 470, 104, 190, '#8a5a34', 9);                               // pintu rumah
  rect(p, 252, 470, 118, 130, '#ffe9b8', 9);                              // jendela teras
  p.line([[311, 470], [311, 600]], '#c89a5e', 8, false);
  rect(p, 452, 420, 34, 340, '#8a5a34', 8);                               // tiang teras
  p.poly([[-40, 720], [640, 720], [640, 1040], [-40, 1040]], '#7ab85e', 8); // halaman rumput
  for (let i = 0; i < 8; i++) p.line([[40 + i * 76, 980], [52 + i * 76, 920 - (i % 3) * 26]], '#5e9a44', 8, false);
  p.poly([[120, 800], [480, 800], [540, 1040], [60, 1040]], '#c8b088', 8); // jalan tanah teras
  // saudara latar kanan menguap + pijat punggung, HP bergetar notifikasi
  const vib = f >= 706 ? 5 * Math.sin(f * 2.4) : 0;
  p.poly([[428, 560], [524, 560], [540, 790], [412, 790]], '#2a6ea8', 10);
  p.ell(476, 578, 50, 28, '#2a6ea8', 8);
  p.line([[512, 610], [556, 700]], '#2a6ea8', 34, false);                // lengan ke punggung (pijat)
  p.ell(548, 716, 27, 23, '#f5c9a0', 9);
  p.line([[440, 610], [404 + vib, 692]], '#2a6ea8', 34, false);          // lengan pegang HP
  rect(p, 378 + vib, 668, 52, 92, '#160f24', 8);                         // HP saudara bergetar
  rect(p, 386 + vib, 678, 36, 66, '#d6f2ff', 6);
  if (f >= 706) { p.ell(436 + vib, 664, 17, 17, '#e83a4f', 6);
    txtClean(p, '1', 436 + vib, 665, 22, '#ffffff', 24); }               // badge notifikasi
  headFront(p, 476, 484, 72, f, -1, 'yawn', 'closed');                   // saudara menguap
  // HP hero ECU dua tangan foreground kiri-tengah
  const bob = 5 * Math.sin(f * 0.18), tap = f > 730 ? Math.abs(Math.sin(f * 0.6)) * 10 : 0;
  rect(p, 108, 356 + bob, 248, 470, '#160f24', 14);
  rect(p, 125, 378 + bob, 214, 404, '#d6f2ff', 8);
  rect(p, 138, 398 + bob, 188, 138, '#39c98a', 8);                       // gelembung chat besar
  txtClean(p, 'kasur ibu', 232, 444 + bob, 44, '#06351f', 172);          // sans 700 tanpa stroke
  txtClean(p, 'nih 😴', 232, 498 + bob, 44, '#06351f', 172);
  for (let i = 0; i < 3; i++)
    p.ell(188 + i * 44, 592 + bob - (Math.floor(f / 8) % 3 === i ? 10 : 0), 13, 13, '#9aa6c8', 5);
  rect(p, 144, 662 + bob, 128, 52, '#ffffff', 7);                         // kolom ketik
  p.ell(308, 688 + bob, 29, 29, '#39c98a', 7);                           // tombol kirim
  p.poly([[298, 688 + bob], [320, 676 + bob], [316, 700 + bob]], '#ffffff', 5); // ikon kirim
  p.ell(100, 716 + bob, 50, 82, '#f5c9a0', 10);                          // tangan kiri
  p.ell(364, 716 + bob - tap, 50, 82, '#f5c9a0', 10);                    // tangan kanan menekan kirim
  for (let i = 0; i < 3; i++) {
    p.ell(128, 664 + i * 50 + bob, 19, 14, '#f5c9a0', 7);
    p.ell(336, 664 + i * 50 + bob - tap, 19, 14, '#f5c9a0', 7);
  }
  p.poly([[8, 1040], [52, 800], [128, 780], [146, 1040]], '#ffd93d', 9); // lengan kaos kuning kiri
  p.poly([[456, 1040], [412, 800], [336, 780], [318, 1040]], '#ffd93d', 9); // lengan kanan
  // daun pisang foreground menyapu menutupi kamera (transisi)
  const leaf = smooth(ramp(f, 756, 776)) - smooth(ramp(f, 782, 802));
  if (leaf > 0.02) {
    const lx = lerp(-340, 300, leaf);
    p.poly([[lx, 1040], [lx + 90, 420], [lx + 210, 180], [lx + 330, 420], [lx + 420, 1040]], '#2e8a3e', 10);
    p.line([[lx + 210, 200], [lx + 210, 1030]], '#1f6a2c', 12, false);   // tulang daun
    for (let i = 0; i < 6; i++) {
      p.line([[lx + 210, 320 + i * 110], [lx + 96, 260 + i * 110]], '#1f6a2c', 8, false);
      p.line([[lx + 210, 320 + i * 110], [lx + 324, 260 + i * 110]], '#1f6a2c', 8, false);
    }
  }
};
// Susunan lapis: SATU plane scene basis rev6 (x-23,6, anchor DECK-0,55 revisi 1)
// skala s2,16 SEMUA beat menutup bocor tepi kanan; foreground menyatu
// di plane yang sama sesudah scene (selimut/kabel/daun pisang/HP).
export const fxAt = (f, T) => {
  const S = shotAt(f), b = Math.floor(f / 6);
  const SCENE = (draw) => FX(`scene-${b}`, draw, [-23.6, DECK - 0.55, 0], 2.16, { order: 4 }); // REVISI 1 anchor turun 0,82: lantai kosong <=~17%
  switch (S.id) {
    case 'hook': return [SCENE(sceneHook(f, 12))];                       // senter f12 < "berjaga" f18
    case 'pintu': return [SCENE(scenePintu(f))];
    case 'ab': return [SCENE(sceneAB(f))];
    case 'lab': return [SCENE(sceneLab(f))];
    case 'timpang': return [SCENE(sceneTimpang(f))];
    case 'malam2': return [SCENE(sceneMalam2(f))];
    case 'kirim': return [SCENE(sceneKirim(f))];
    // senter menyala f824 (sebelum "berjaga" f830); f852 = frame 0 persis
    // lalu gag hook berulang agar loop menyambung mulus ke awal.
    case 'loop': return [SCENE(f >= 852 ? sceneHook(f - 852, 12) : sceneHook(f - 804, 20))];
    default: return [];
  }
};
