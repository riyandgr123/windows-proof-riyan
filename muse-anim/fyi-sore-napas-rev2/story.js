// FYI sore 24 Des 2026 — Horor Tubuh #5: napas di sebelahmu, kamar kosong.
// REVISI 2 (stills rev1 run 51597064792 GAGAL: hero berdiri tengah panggung
// yang sama tiap beat, dinding atas kosong ±30%, lantai kayu ±30%, kasur
// kotak ungu di belakang hero, kipas/HP terpotong tepi kanan, duduk tidak
// terbaca). Perombakan komposisi, bukan tweak: (1) kamera RENDAH mendongak
// (pos y6,65-6,9, look y7,0-7,25) -> horizon lantai turun ke strip bawah
// ±15%; (2) semua detail dinding NAIK ke zona atas canvas (cy60-380 =
// frame 0-25%): jendela bulan, poster, jam, lampu gantung, lampu string,
// rak — tidak ada lagi dinding kosong; (3) hero BERPINDAH SISI tiap beat
// (kiri/kanan/ECU tengah) dan jarak kamera bervariasi nyata (ECU transisi
// d3,2 vs wide lampu d4,5); (4) kasur mengisi bawah frame (matras sampai
// cy1000), sisi kasur foreground hanya strip matras bawah; (5) kipas/pintu/
// HP digeser masuk frame penuh (z-0,42..-0,48, s lebih kecil).
// Staging dirombak mengikuti pola kit yang terbukti (Roanoke QC86: sprite FX
// anchor bawah-tengah, lebar dunia ~2*s, tinggi ~10*s/3; prop s 1,0-1,5 di
// x≈-22,5, hero berlawanan sisi, kamera fov 41-44) lalu diperdalam jadi RUANG:
// 4 lapis kedalaman tiap beat — dinding belakang (x-23,6, tanpa bingkai,
// memenuhi frame), kasur/pintu/kipas tengah (x-22,1..-22,9), hero DI DALAM
// ruang (x-21,2: terbaring di kasur ECU hook, duduk tepi kasur, berdiri
// samping kasur menjangkau saklar, dekat kipas), foreground (x-20,3..-20,7:
// sisi kasur menutupi kaki saat duduk + kaki menjuntai, HP, kabut, karpet).
// Kamera rendah (y≈7,0) dekat (jarak hero ±3,5-3,9) look mengikuti hero:
// hero besar ±55% tinggi frame, utuh margin aman, lantai kayu kit hanya
// strip bawah ±17-23% dan diisi karpet/sisi kasur. TANPA teks dinding
// (hook sudah overlay caption.ass 0-3 dtk); teks diegetik hanya "hhh…",
// sticky kalender 0/1/3+, chat HP. Sains lewat kejadian, bukan panel.
// Engine riyenz30 stickman asli via Windows GitHub Actions, tanpa fallback.
// VO Ardi terolah 40,80 dtk + caption.ass DIPERTAHANKAN persis.
// 24 fps, TOTAL 984 frame, loop visual ke hook sejak frame 948.
export const FPS = 24, TOTAL = 984, DECK = 6;
export const SHOTS = [
  { id: 'hook',      a: 0,   b: 74,  light: 'night' }, // ECU kasur: hero TERBARING, bantal sebelah kosong berdenyut
  { id: 'bangun',    a: 75,  b: 180, light: 'night' }, // duduk tepi kasur + jam 02.51, menoleh bantal kosong
  { id: 'lampu',     a: 181, b: 295, light: 'night' }, // berdiri samping kasur, jangkau saklar, lampu menyala, kamar kosong
  { id: 'transisi',  a: 296, b: 477, light: 'night' }, // POV kabut hipnagogik, kucek mata, napas di dinding
  { id: 'kipas',     a: 478, b: 573, light: 'night' }, // insert kipas + keran, hero di samping menunjuk
  { id: 'waspada',   a: 574, b: 722, light: 'night' }, // pintu gelap menganga, hero mundur selangkah
  { id: 'kirim',     a: 723, b: 789, light: 'night' }, // duduk tepi kasur, HP foreground mengetik ke teman kos
  { id: 'loop',      a: 790, b: 983, light: 'night' }, // kembali ke kasur, gigi mimpi sekilas, loop ECU hook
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
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
// Kamera RENDAH + DEKAT + look mengikuti hero (anti lantai kosong & anti
// hero terpotong): hero selalu di tengah ±0,22 lebar frame, kepala di
// ±20-32% tinggi frame, kaki ±77-83% (lantai strip bawah saja).
const CAMS = {
  hook:     [{ f: 0,   pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 40 },
             { f: 74,  pos: [-17.6, 6.72, 0.00], look: [-21.9, 7.00, 0.00], fov: 39 }],
  bangun:   [{ f: 75,  pos: [-17.6, 6.70, 0.15], look: [-21.2, 7.10, 0.10], fov: 42 },
             { f: 180, pos: [-17.4, 6.72, 0.12], look: [-21.2, 7.10, 0.08], fov: 41 }],
  lampu:    [{ f: 181, pos: [-16.9, 6.80, -0.10], look: [-21.4, 7.05, -0.10], fov: 45 },
             { f: 295, pos: [-17.1, 6.78, -0.08], look: [-21.4, 7.05, -0.08], fov: 44 }],
  transisi: [{ f: 296, pos: [-18.0, 6.85, 0.00], look: [-21.2, 7.25, 0.10], fov: 38 },
             { f: 477, pos: [-18.3, 6.83, 0.00], look: [-21.2, 7.25, 0.10], fov: 37 }],
  kipas:    [{ f: 478, pos: [-17.4, 6.70, 0.10], look: [-21.3, 7.05, 0.00], fov: 43 },
             { f: 573, pos: [-17.6, 6.72, 0.08], look: [-21.3, 7.05, 0.00], fov: 42 }],
  waspada:  [{ f: 574, pos: [-17.3, 6.70, 0.10], look: [-21.3, 7.05, 0.00], fov: 43 },
             { f: 722, pos: [-17.5, 6.72, 0.08], look: [-21.3, 7.05, 0.00], fov: 42 }],
  kirim:    [{ f: 723, pos: [-17.7, 6.70, 0.15], look: [-21.2, 7.05, 0.10], fov: 42 },
             { f: 789, pos: [-17.9, 6.72, 0.12], look: [-21.2, 7.05, 0.08], fov: 41 }],
  loop:     [{ f: 790, pos: [-17.1, 6.78, 0.05], look: [-21.3, 7.05, 0.05], fov: 44 },
             { f: 947, pos: [-17.6, 6.70, 0.15], look: [-21.2, 7.10, 0.10], fov: 42 },
             { f: 983, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 40 }],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: 0 };
  }
  c.roll = S.id === 'transisi' ? 2.0 * Math.sin(f * 0.045) : 0;
  c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => ({ focus: dist(camAt(f).pos, [-21.2, 7.2, 0]), cinf: 7 });
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#e8641e', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
// Hero DI DALAM ruang, kontak fisik jelas tiap beat. Duduk tepi kasur:
// anchor diturunkan ke DECK-0,28, pantat di permukaan kasur (±DECK+0,45),
// kaki aktor tertutup sisi kasur foreground, kaki menjuntai digambar di
// lapis foreground persis di bawah torso. Hook/loop akhir: hero terbaring
// digambar di lapis kasur ECU (kepala di bantal, badan di bawah selimut),
// TIDAK ada aktor berdiri.
const SIT_Y = DECK - 0.28;
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = '#e8ecff';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  const walk = (a, b, t) => [lerp(a[0], b[0], t), DECK + Math.abs(Math.sin(f * 0.55)) * 0.05 * (t > 0 && t < 1 ? 1 : 0), lerp(a[2], b[2], t)];
  switch (S.id) {
    case 'hook': break; // terbaring di kasur (lapis kasur ECU)
    case 'bangun': { // duduk tepi kasur menoleh bantal kosong, lalu berdiri samping kasur
      const t = smooth(ramp(f, 150, 180));
      hero({ expr: 'shock', L: 'point', R: 'cheek', look: 0.6, headTilt: 6 },
           [-21.2, lerp(SIT_Y, DECK, t), lerp(0.38, 0.30, t)]); break; }
    case 'lampu': { // berdiri samping kasur, tangan menjangkau saklar di dinding kanan
      const t = smooth(ramp(f, 190, 238));
      hero({ expr: f > 245 ? 'neutral' : 'shock', L: 'cheek', R: 'point', look: -0.55, headTilt: -4 },
           walk([-21.2, DECK, 0.30], [-21.2, DECK, -0.30], t)); break; }
    case 'transisi': // berdiri di tengah kamar berkabut, mengucek mata
      hero({ expr: 'neutral', L: 'cheek', R: 'cheek', look: 0.15, headTilt: q(7 * Math.sin(f * 0.09), 1),
             bob: q(Math.sin(f * 0.07) * 0.02, 3) }, [-21.2, DECK, 0.10]); break;
    case 'kipas': // berdiri di samping kipas, menunjuk dengung jadi napas
      hero({ expr: 'shock', L: 'cheek', R: 'point', look: -0.6, headTilt: -6 }, [-21.2, DECK, 0.40]); break;
    case 'waspada': { // menoleh ke pintu, mundur selangkah menjauhi pintu
      const t = smooth(ramp(f, 600, 645));
      hero({ expr: 'shock', L: 'wave', R: 'cheek', look: -0.65, headTilt: q(-5 * Math.sin(f * 0.35), 1) },
           walk([-21.2, DECK, 0.22], [-21.2, DECK, 0.44], t)); break; }
    case 'kirim': // duduk tepi kasur mengetik HP (HP foreground kanan)
      hero({ expr: 'smile', L: 'point', R: 'point', look: -0.35, headTilt: 9,
             bob: q(Math.abs(Math.sin(f * 0.5)) * 0.012, 3) }, [-21.2, SIT_Y, 0.34]); break;
    case 'loop': { // jalan kembali, duduk di tepi kasur, lalu terbaring (ECU hook)
      if (f >= 948) break;
      const t = smooth(ramp(f, 800, 895)), sit = smooth(ramp(f, 880, 928));
      hero({ expr: 'neutral', L: 'cheek', R: 'cheek', look: 0.4, headTilt: 5 },
           [-21.2, lerp(DECK, SIT_Y, sit) + Math.abs(Math.sin(f * 0.55)) * 0.05 * (t > 0 && t < 1 ? 1 : 0),
            lerp(0.34, 0.38, t)]); break; }
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Primitif canvas 600x1000. Zona terlihat per lapis dihitung dari
// proyeksi kamera: dinding cx110-490 cy380-920; kasur tengah cx90-510
// cy520-960; foreground cx60-540 cy430-1000. Properti penting di zona itu.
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
const breath = (p, cx, cy, f, col = '#9fd8ff', amp = 1) => {
  for (let i = 0; i < 3; i++) {
    const r = (24 + i * 28 + 8 * Math.sin(f * 0.22 - i * 1.1)) * amp;
    p.line([[cx - r, cy + 16], [cx - r * 0.4, cy - r * 0.55], [cx + r * 0.4, cy - r * 0.55], [cx + r, cy + 16]], col, 9, false);
  }
};
const clock = (p, cx, cy, r, f) => {
  p.ell(cx, cy, r, r, '#fff3d6', 9);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    p.ell(cx + (r - 11) * Math.cos(a), cy + (r - 11) * Math.sin(a), 4, 4, '#160f24', 4); }
  const ha = -Math.PI / 2 + (2.85 / 12) * Math.PI * 2;
  const ma = -Math.PI / 2 + (51 / 60) * Math.PI * 2 + f * 0.002;
  p.line([[cx, cy], [cx + r * 0.5 * Math.cos(ha), cy + r * 0.5 * Math.sin(ha)]], '#160f24', 10, false);
  p.line([[cx, cy], [cx + r * 0.78 * Math.cos(ma), cy + r * 0.78 * Math.sin(ma)]], '#e83a4f', 7, false);
  p.ell(cx, cy, 8, 8, '#160f24', 5);
};
// LAPIS 1 — dinding belakang kamar kos: TANPA bingkai/papan, warna memenuhi
// seluruh canvas (tepi di luar frame), sudut ruangan + skirting di bawah,
// jendela bulan, poster, gantungan. Varian per beat: jam/kalender/saklar/
// wastafel/jendela tetangga/lampu menyala.
const wall = (f, o = {}) => (p) => {
  const lit = !!o.lit;
  rect(p, -40, -40, 680, 1080, lit ? '#5a5484' : '#262e5e', 2);
  rect(p, 505, -40, 135, 1080, lit ? '#4a4470' : '#1d2449', 2);       // dinding samping (sudut ruang)
  // plafon + lampu gantung + lampu string: zona atas frame terisi
  rect(p, -40, -40, 680, 64, lit ? '#6a6396' : '#1a2148', 2);
  p.line([[300, 24], [300, 92]], '#0c1130', 8, false);
  p.poly([[252, 140], [348, 140], [322, 92], [278, 92]], lit ? '#ffd93d' : '#4a4470', 8);
  if (lit) p.ell(300, 168, 92, 34, '#ffe98a', 6);
  for (let i = 0; i < 9; i++) {
    const lx = 40 + i * 65, ly = 58 + 26 * Math.sin(i * 1.1);
    p.ell(lx, ly, 10, 13, i % 2 ? '#ffd93d' : '#ff8fa3', 5);
  }
  // jendela + bulan + bintang + tirai (kiri atas)
  rect(p, 84, 96, 176, 252, '#11173a', 10);
  p.ell(196, 168, 30, 30, '#ffe98a', 6); p.ell(180, 158, 25, 25, '#11173a', 5);
  for (let i = 0; i < 7; i++) p.ell(104 + (i * 37) % 138, 122 + (i * 53) % 200, 4, 4, '#ffffff', 4);
  p.line([[172, 96], [172, 348]], '#0c1130', 9, false);
  p.line([[84, 222], [260, 222]], '#0c1130', 9, false);
  p.poly([[70, 82], [118, 82], [106, 362], [66, 362]], lit ? '#9e3d5e' : '#5e2440', 7);
  p.poly([[238, 82], [282, 82], [288, 362], [250, 362]], lit ? '#9e3d5e' : '#5e2440', 7);
  // poster + rak buku (kanan atas)
  p.poly([[330, 104], [452, 90], [460, 252], [338, 266]], lit ? '#ffd93d' : '#7a6c34', 7);
  p.ell(396, 176, 40, 36, lit ? '#e8641e' : '#5e4028', 6);
  rect(p, 322, 300, 168, 16, '#4a2e1a', 6);
  ['#e83a4f', '#39c98a', '#39a8e8', '#ffd93d'].forEach((c, i) =>
    rect(p, 338 + i * 34, 238 - (i % 2) * 14, 26, 62 + (i % 2) * 14, c, 5));
  // gantungan kaos tengah
  p.line([[128, 392], [252, 392]], '#0c1130', 8, false);
  p.poly([[160, 392], [220, 392], [232, 494], [148, 494]], lit ? '#39c98a' : '#1f5a44', 6);
  if (o.clock) clock(p, o.clock[0], o.clock[1], o.clock[2], f);
  if (o.calendar) { // kalender dinding kiri + sticky angka tes
    rect(p, 92, 412, 196, 168, '#fff3d6', 8);
    [['0', '#39c98a'], ['1', '#ffd93d'], ['3+', '#ff8fa3']].forEach(([n, col], i) => {
      const x = 132 + i * 62, bob = Math.sin(f * 0.16 + i * 2) * 4;
      rect(p, x - 26, 442 + bob, 52, 66, col, 6); txt(p, n, x, 476 + bob, 36, '#160f24', 48);
    });
    txt(p, 'MALAM INI?', 190, 548, 27, '#160f24', 176);
  }
  if (o.switchPlate) { // saklar kanan setinggi tangan hero
    rect(p, 452, 400, 50, 76, lit ? '#fff3d6' : '#cfd6ff', 7);
    rect(p, 468, lit ? 414 : 430, 18, 30, '#e83a4f', 5);
  }
  if (o.sink) { // wastafel + keran menetes kiri bawah
    rect(p, 78, 640, 168, 52, '#cfd6ff', 8);
    p.line([[206, 640], [206, 548], [158, 548]], '#9aa6c8', 16, false);
    const drop = (f % 36) / 36;
    p.ell(158, 564 + drop * 58, 8, 12, '#9fd8ff', 6);
    p.ell(158, 652, 22 + 5 * Math.sin(f * 0.3), 7, '#9fd8ff', 5);
  }
  if (o.neighbor) { // jendela kamar sebelah menyala + siluet teman kos
    rect(p, 336, 330, 156, 204, '#ffe9b8', 9);
    p.ell(414, 414, 32, 36, '#8a5a34', 7);
    p.poly([[372, 534], [456, 534], [440, 456], [388, 456]], '#2a6ea8', 7);
    p.line([[414, 330], [414, 534]], '#8a6a34', 8, false);
  }
  if (o.fogBreath) { // bayangan napas merah di dinding kanan (hipnagogik)
    breath(p, 428, 470, f, '#ff8fa3', 1.2);
    txt(p, 'hhh…', 428, 372 + 5 * Math.sin(f * 0.2), 44, '#ff8fa3', 170);
    for (let i = 0; i < 4; i++)
      p.line([[120 + i * 120, 420], [136 + i * 120 + 14 * Math.sin(f * 0.08 + i), 580], [116 + i * 120, 740]], '#3a3f7a', 12, false);
  }
};
// LAPIS 2 — kasur horizontal dengan permukaan atas trapesium (bukan panel):
// sandaran, dua bantal, permukaan kasur miring ke foreground, selimut.
const bedMid = (f, o = {}) => (p) => {
  rect(p, 30, 452, 540, 168, '#4a2e6e', 10);                            // sandaran kasur
  for (let i = 0; i < 5; i++) p.line([[92 + i * 104, 466], [92 + i * 104, 606]], '#3a2358', 7, false);
  p.poly([[30, 648], [570, 648], [630, 1010], [-30, 1010]], '#6a4a9e', 9); // matras sampai bawah frame
  p.poly([[-30, 806], [630, 806], [630, 1010], [-30, 1010]], '#2a6ea8', 8); // selimut foreground
  for (let i = 0; i < 4; i++) p.line([[70 + i * 150, 820], [118 + i * 150, 990]], '#1f5585', 6, false);
  rect(p, 76, 552, 196, 104, '#ffffff', 10);                            // bantal hero
  rect(p, 328, 552, 196, 104, '#cfd6ff', 10);                           // bantal KOSONG
  if (o.breath !== false) {
    breath(p, 426, 596, f);
    txt(p, 'hhh…', 426, 508 + 4 * Math.sin(f * 0.22), 40, '#9fd8ff', 160);
  }
};
// LAPIS 2 ECU — kasur memenuhi frame bawah, hero TERBARING: kepala besar di
// bantal kiri mata terbuka, badan horizontal di bawah selimut, bantal kanan
// kosong berdenyut napas. Tanpa teks dinding (hook = overlay caption).
const bedECU = (f) => (p) => {
  rect(p, -30, 318, 660, 200, '#4a2e6e', 10);
  for (let i = 0; i < 6; i++) p.line([[60 + i * 100, 334], [60 + i * 100, 500]], '#3a2358', 8, false);
  p.poly([[-30, 566], [630, 566], [660, 1010], [-60, 1010]], '#6a4a9e', 9);
  rect(p, 108, 442, 212, 128, '#ffffff', 11);                            // bantal hero
  rect(p, 368, 442, 212, 128, '#cfd6ff', 11);                           // bantal KOSONG
  const br = 3 * Math.sin(f * 0.12);
  p.ell(214, 512 + br, 68, 58, '#f5c9a0', 11);                         // kepala hero di bantal
  p.poly([[146, 490 + br], [282, 490 + br], [266, 430 + br], [162, 430 + br]], '#241a12', 9);
  p.ell(188, 508 + br, 10, 13, '#160f24', 6);
  p.ell(240, 508 + br, 10, 13, '#160f24', 6);
  p.ell(214, 548 + br, 20, 14, '#8a3b2e', 7);
  p.poly([[-30, 636], [630, 636], [660, 1010], [-60, 1010]], '#2a6ea8', 9); // selimut menutup badan
  for (let i = 0; i < 4; i++) p.line([[70 + i * 150, 712], [120 + i * 150, 990]], '#1f5585', 7, false);
  breath(p, 474, 500, f, '#9fd8ff', 1.15);
  txt(p, 'hhh…', 474, 402 + 4 * Math.sin(f * 0.22), 46, '#9fd8ff', 180);
};
// LAPIS 4 — sisi kasur foreground: menutupi kaki aktor saat duduk, permukaan
// kasur di pantat hero, kaki menjuntai + sepatu persis di bawah torso
// (cx300 = sumbu hero), selimut menjuntai. Mengisi strip lantai bawah.
const bedSide = (f) => (p) => {
  p.poly([[-40, 796], [640, 796], [640, 1010], [-40, 1010]], '#5e3d8a', 9);
  p.poly([[-40, 796], [640, 796], [640, 848], [-40, 848]], '#8a6ac0', 8); // permukaan matras
  p.poly([[410, 848], [640, 848], [640, 1010], [410, 1010]], '#2a6ea8', 8); // selimut menjuntai kanan
  const sway = 8 * Math.sin(f * 0.16);
  p.line([[240, 830], [232 + sway, 966]], '#e8641e', 34, false);        // kaki menjuntai kiri
  p.line([[312, 830], [322 - sway, 966]], '#e8641e', 34, false);        // kaki menjuntai kanan
  p.ell(226 + sway, 984, 38, 18, '#160f24', 8);
  p.ell(330 - sway, 984, 38, 18, '#160f24', 8);
};
// LAPIS 2 — pintu kamar gelap menganga di kanan + bayangan samar di celah.
const door = (f) => (p) => {
  rect(p, 196, 392, 212, 540, '#0d1230', 12);
  p.poly([[196, 392], [118, 452], [118, 900], [196, 932]], '#5e3d8a', 10);
  p.ell(152, 680, 12, 12, '#ffd93d', 6);
  const sway = 8 * Math.sin(f * 0.14);
  p.ell(312 + sway, 640, 46, 104, '#1c2450', 6);
  breath(p, 312 + sway, 596, f, '#9fd8ff', 0.85);
  txt(p, 'hhh…', 312 + sway, 512 + 4 * Math.sin(f * 0.22), 36, '#9fd8ff', 150);
  rect(p, 60, 880, 96, 52, '#ffffff', 8);                               // bantal jatuh di lantai
  p.ell(486, 906, 32, 24, '#8a5a34', 8); p.ell(486, 898, 24, 14, '#4a2e1a', 6); // kopi dingin
};
// LAPIS 2 — kipas berdiri besar di kanan hero, baling berputar, dengung
// menyatu jadi pola napas di antara kipas dan hero.
const fan = (f) => (p) => {
  p.line([[300, 760], [300, 936]], '#160f24', 16, false);
  p.line([[222, 936], [378, 936]], '#160f24', 16, false);
  p.ell(300, 620, 138, 138, '#d6f2ff', 11);
  for (let i = 0; i < 3; i++) { const a = f * 0.55 + i * 2.094;
    p.ell(300 + 68 * Math.cos(a), 620 + 68 * Math.sin(a), 58, 36, '#7ec8f7', 8); }
  p.ell(300, 620, 31, 31, '#e8641e', 9);
  for (let i = 0; i < 3; i++) { const rr = 158 + i * 34 + 6 * Math.sin(f * 0.4 - i);
    p.line([[300 - rr * 0.72, 620 - rr * 0.55], [300 - rr * 0.95, 620], [300 - rr * 0.72, 620 + rr * 0.55]], '#9fd8ff', 8, false); }
  breath(p, 104, 560, f, '#ff8fa3', 0.85);
  txt(p, 'hhh…', 104, 472 + 4 * Math.sin(f * 0.22), 38, '#ff8fa3', 150);
};
// LAPIS 4 — HP foreground kanan di tangan hero duduk: chat terkirim.
const phone = (f) => (p) => {
  const bob = 5 * Math.sin(f * 0.18);
  rect(p, 96, 452 + bob, 176, 368, '#160f24', 12);
  rect(p, 110, 470 + bob, 148, 316, '#d6f2ff', 7);
  rect(p, 124, 496 + bob, 122, 66, '#39c98a', 7);
  breath(p, 185, 540 + bob, f, '#160f24', 0.5);
  txt(p, 'hhh…', 185, 514 + bob, 30, '#160f24', 110);
  rect(p, 124, 584 + bob, 104, 48, '#ffffff', 7);
  txt(p, 'denger ga?', 176, 608 + bob, 24, '#160f24', 98);
  for (let i = 0; i < 3; i++) p.ell(146 + i * 38, 716 + bob, 11, 11, '#9aa6c8', 5);
  };
// LAPIS 4 — kabut foreground bawah + karpet: mengisi lantai, kedalaman POV.
const fogFloor = (f) => (p) => {
  for (let i = 0; i < 5; i++) {
    const fx = 60 + i * 125 + 24 * Math.sin(f * 0.05 + i * 1.7), fy = 742 + (i % 2) * 84;
    p.ell(fx, fy, 112, 32, i % 2 ? '#2c3266' : '#363d78', 5);
  }
};
const rug = (f) => (p) => {
  p.poly([[70, 742], [530, 742], [600, 1010], [0, 1010]], '#7a2e4a', 8);
  p.poly([[130, 786], [470, 786], [522, 1010], [78, 1010]], '#9e3d5e', 7);
  p.ell(300, 900, 86, 36, '#ffd93d', 7);
};
// Gigi copot melayang di kabut mimpi (cliffhanger, tanpa teks).
const tooth = (f) => (p) => {
  const drop = ((f - 790) % 60) / 60, gy = 560 + drop * 130, gx = 330 + 22 * Math.sin(f * 0.25);
  for (let i = 0; i < 3; i++) p.ell(180 + i * 140, 760 + (i % 2) * 60, 104, 40, '#3a3f7a', 5);
  p.ell(gx, gy, 52, 45, '#ffffff', 10);
  p.poly([[gx - 42, gy + 30], [gx - 11, gy + 30], [gx - 27, gy + 88]], '#ffffff', 8);
  p.poly([[gx + 11, gy + 30], [gx + 42, gy + 30], [gx + 27, gy + 88]], '#ffffff', 8);
  p.ell(gx - 18, gy - 10, 8, 11, '#160f24', 5); p.ell(gx + 18, gy - 10, 8, 11, '#160f24', 5);
};
// Susunan lapis per beat: dinding belakang -> kasur/pintu/kipas tengah ->
// (hero aktor di x-21,2) -> foreground. Posisi/scale dari pola Roanoke
// (s 1,0-1,5, anchor bawah-tengah) diperdalam, bukan satu backdrop s2,05.
export const fxAt = (f, T) => {
  const S = shotAt(f), b = Math.floor(f / 6);
  const L = (name, draw, pos, s, order) => FX(`${name}-${b}`, draw, pos, s, { order });
  const WALL = (draw) => L('dinding', draw, [-23.6, DECK - 0.45, 0], 1.70, 4);
  const BED = (draw, z = 0.48) => L('kasur', draw, [-22.1, DECK - 0.45, z], 1.18, 5);
  const SIDE = (z) => L('sisi-kasur', bedSide(f), [-20.7, DECK - 0.85, z], 1.05, 8);
  const RUG = (z = -0.45) => L('karpet', rug(f), [-19.9, DECK - 0.85, z], 0.90, 7);
  switch (S.id) {
    case 'hook': return [WALL(wall(f)), L('kasur-ecu', bedECU(f), [-21.9, DECK - 0.50, 0], 1.45, 5)];
    case 'bangun': return [WALL(wall(f, { clock: [428, 300, 58] })), BED(bedMid(f), 0.28), SIDE(0.30)];
    case 'lampu': return [WALL(wall(f, { lit: f > 245, calendar: true, switchPlate: true })),
                          BED(bedMid(f, { breath: f <= 245 }), 0.55), RUG(-0.35)];
    case 'transisi': return [WALL(wall(f, { clock: [150, 300, 54], fogBreath: true })), BED(bedMid(f), 0.75),
                             L('kabut-depan', fogFloor(f), [-20.1, DECK - 0.80, -0.20], 1.00, 8)];
    case 'kipas': return [WALL(wall(f, { sink: true })), BED(bedMid(f, { breath: false }), 0.78),
                          L('kipas', fan(f), [-21.9, DECK - 0.55, -0.46], 1.02, 6), RUG(0.15)];
    case 'waspada': return [WALL(wall(f, { clock: [150, 300, 54] })), BED(bedMid(f, { breath: false }), 0.78),
                            L('pintu', door(f), [-22.9, DECK - 0.55, -0.46], 1.15, 5), RUG(0.10)];
    case 'kirim': return [WALL(wall(f, { neighbor: true })), BED(bedMid(f), 0.35), SIDE(0.34),
                          L('hp', phone(f), [-20.3, DECK - 0.55, -0.44], 0.82, 9)];
    case 'loop':
      if (f >= 948) return [WALL(wall(f)), L('kasur-ecu', bedECU(f - 948), [-21.9, DECK - 0.50, 0], 1.45, 5)];
      return [WALL(wall(f, { clock: [428, 300, 58] })), BED(bedMid(f), 0.28), SIDE(0.30),
              L('gigi', tooth(f), [-22.3, DECK - 0.50, -0.46], 1.15, 6)];
    default: return [];
  }
};
