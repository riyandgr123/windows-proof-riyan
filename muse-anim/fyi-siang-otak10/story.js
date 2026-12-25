// FYI siang 25 Des 2026 — Mitos cuma pakai 10% otak itu bohong.
// Engine asli riyenz30 stickman via Windows GitHub Actions; story custom saja,
// repo TIDAK dijalankan lokal, bukan tiruan engine.
// Geometri basis TERBUKTI slot pagi 25des kasur-baru rev2: plane scene x-23,6
// anchor DECK-0,12 skala s2,16, kamera look y +0,34 (horizon lantai ~83-88%),
// isi canvas cx70-530, penting cy<=850. Teks diegetik txtClean tanpa stroke
// gelap. Hero kaos kuning kontras. Metode 2.5D treyscalez: gag 4-8 frame
// sebelum kata pemicu, 3 lapisan kedalaman, angka dilukis di objek (meteran
// baterai otak 10%->100%, timbangan 2%, meteran energi 20%), 1 transisi
// foreground daun beat kirim, veto papan tulis (cerita diperankan, lokasi
// beda tiap beat). VO Ardi terolah 39,20 dtk, 24fps, TOTAL 941 frame.
// Loop f905 = frame 0 persis.
export const FPS = 24, TOTAL = 941, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 97, light: 'warm' },
  { id: 'ident', a: 98, b: 230, light: 'warm' },
  { id: 'ab', a: 231, b: 334, light: 'warm' },
  { id: 'lab', a: 335, b: 433, light: 'night' },
  { id: 'tidur', a: 434, b: 519, light: 'night' },
  { id: 'energi', a: 520, b: 619, light: 'pagi' },
  { id: 'cedera', a: 620, b: 801, light: 'warm' },
  { id: 'kirim', a: 802, b: 873, light: 'pagi' },
  { id: 'loop', a: 874, b: 940, light: 'warm' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  warm: { az: 30, el: 22, sky: '#f7d9a8', ground: '#6a4a34', hemi: 0.8, sun: '#ffe9b8', sunI: 1.1, fog: '#f2c98e', fogNear: 80, fogFar: 900,
    skyTop: '#e8a86a', skyHor: '#ffe9b8', sunDisc: '#fff3d6', sunSize: 0.005, sat: 1.08, gain: '#fff3d6', waterDeep: '#8a5a34', waterShal: '#f7d9a8',
    glint: '#ffffff', vig: 0.28, shadowExt: 18 },
  night: { az: 8, el: 9, sky: '#1c2450', ground: '#2a2140', hemi: 0.55, sun: '#cdd8ff', sunI: 0.9, fog: '#232a55', fogNear: 60, fogFar: 760,
    skyTop: '#141a3d', skyHor: '#3a3f7a', sunDisc: '#e8ecff', sunSize: 0.0035, sat: 1.05, gain: '#e8ecff', waterDeep: '#1c2450', waterShal: '#3a3f7a',
    glint: '#ffffff', vig: 0.38, shadowExt: 18 },
  pagi: { az: 40, el: 28, sky: '#8ec9e8', ground: '#6a8a4a', hemi: 0.85, sun: '#ffe9b8', sunI: 1.15, fog: '#b8d8e8', fogNear: 80, fogFar: 900,
    skyTop: '#5ea8d8', skyHor: '#ffe9b8', sunDisc: '#fff3d6', sunSize: 0.006, sat: 1.1, gain: '#fff3d6', waterDeep: '#3a7aa8', waterShal: '#8ec9e8',
    glint: '#ffffff', vig: 0.25, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const CAMS = {
  hook: [{ f: 0, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.34, 0.00], fov: 36 }, { f: 97, pos: [-17.6, 6.72, 0.00], look: [-21.9, 7.34, 0.00], fov: 35 }],
  ident: [{ f: 98, pos: [-17.6, 6.70, 0.35], look: [-21.2, 7.44, 0.28], fov: 42 }, { f: 230, pos: [-17.4, 6.72, -0.30], look: [-21.2, 7.44, -0.22], fov: 41 }],
  ab: [{ f: 231, pos: [-17.4, 6.62, 0.10], look: [-21.3, 7.46, 0.00], fov: 43 }, { f: 334, pos: [-17.6, 6.72, 0.08], look: [-21.3, 7.42, 0.00], fov: 42 }],
  lab: [{ f: 335, pos: [-18.0, 6.85, 0.30], look: [-21.2, 7.59, 0.22], fov: 38 }, { f: 433, pos: [-18.3, 6.83, -0.25], look: [-21.2, 7.59, -0.18], fov: 37 }],
  tidur: [{ f: 434, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.34, 0.00], fov: 36 }, { f: 519, pos: [-17.6, 6.72, 0.00], look: [-21.9, 7.34, 0.00], fov: 35 }],
  energi: [{ f: 520, pos: [-16.9, 6.80, -0.10], look: [-21.4, 7.47, -0.10], fov: 41 }, { f: 619, pos: [-17.3, 6.78, -0.05], look: [-21.4, 7.47, -0.05], fov: 44 }],
  cedera: [{ f: 620, pos: [-17.4, 6.62, 0.10], look: [-21.3, 7.46, 0.00], fov: 43 }, { f: 801, pos: [-17.6, 6.72, 0.08], look: [-21.3, 7.42, 0.00], fov: 42 }],
  kirim: [{ f: 802, pos: [-17.7, 6.70, 0.15], look: [-21.2, 7.39, 0.10], fov: 42 }, { f: 873, pos: [-17.9, 6.72, -0.10], look: [-21.2, 7.39, -0.06], fov: 41 }],
  loop: [{ f: 874, pos: [-17.1, 6.78, 0.05], look: [-21.3, 7.39, 0.05], fov: 38 }, { f: 904, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.34, 0.00], fov: 36 }, { f: 940, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.34, 0.00], fov: 36 }],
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
export const actorsAt = (f, T) => [];
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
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
const txtClean = (p, t, x, y, size, col = '#06351f', maxW = 180) => {
  const g = p.g; g.save();
  let s = size; g.font = `700 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `700 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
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
// Otak dua belahan pink (satu bentuk per belahan, garis belah tegas, lekuk S)
// + meteran baterai di bawahnya: fillFrac 0..1, label persen di dalam baterai.
const brainBattery = (p, cx, cy, s, f, frac, label) => {
  const bob = 4 * Math.sin(f * 0.16), y = cy + bob;
  const hemi = (dir, col) => {
    const pts = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18, w = (62 + 4 * Math.sin(3 * Math.PI * t)) * s;
      pts.push([cx + dir * Math.sin(Math.PI * t) * w, y - 46 * s * Math.cos(Math.PI * t)]);
    }
    p.poly(pts, col, 9);
  };
  hemi(1, '#f28bb4'); hemi(-1, '#ffabc7');
  p.line([[cx, y - 46 * s], [cx, y + 46 * s]], '#7a2440', 8, false);
  const gyrus = (gx, gy, len, ph) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10;
      pts.push([gx + (t - 0.5) * len * s, gy + Math.sin(t * Math.PI * 2 + ph) * 6 * s]); }
    p.line(pts, '#b84a78', Math.max(5, 6 * s), false);
  };
  gyrus(cx - 31 * s, y - 23 * s, 40, 0); gyrus(cx - 34 * s, y + 4 * s, 36, 2.1); gyrus(cx - 27 * s, y + 27 * s, 30, 4.2);
  gyrus(cx + 31 * s, y - 23 * s, 40, 1.0); gyrus(cx + 34 * s, y + 4 * s, 36, 3.1); gyrus(cx + 27 * s, y + 27 * s, 30, 5.2);
  // baterai di bawah otak
  const bw = 150 * s, bh = 52 * s, bx = cx - bw / 2, by = y + 58 * s;
  rect(p, bx, by, bw, bh, '#ffffff', 9);
  rect(p, bx + bw, by + bh * 0.28, 14 * s, bh * 0.44, '#160f24', 6);
  const col = frac < 0.3 ? '#e83a4f' : '#39c98a';
  if (frac > 0.02) rect(p, bx + 6, by + 6, (bw - 12) * frac, bh - 12, col, 4);
  txtClean(p, label, cx, by + bh / 2 + 1, Math.round(34 * s), frac > 0.55 ? '#ffffff' : '#160f24', bw - 16);
};
// 1 HOOK ruang keluarga libur: hero sofa ECU kiri, otak baterai kanan-atas
// (10% merah berkedip, mulai mengisi f11 sebelum "sepuluh" f17, penuh hijau),
// TV film superhero kanan bawah, stempel BOHONG menghantam f58 (sebelum
// "bohong" f64), pohon natal kecil kiri latar, karpet foreground.
const sceneHook = (t) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1f6a6e', 2);                            // dinding teal (hero kuning kontras)
  // pohon natal libur kiri latar, utuh di atas kabinet (revisi 1: tidak terpotong tepi)
  rect(p, 62, 452, 66, 108, '#8a5a34', 8);                               // kabinet samping sofa
  rect(p, 72, 466, 46, 38, '#a86a3e', 6);
  p.poly([[112, 282], [146, 372], [78, 372]], '#2e8a3e', 8);
  p.poly([[112, 352], [160, 430], [64, 430]], '#257a34', 8);
  rect(p, 100, 424, 24, 32, '#8a5a34', 7);
  [[112, 318], [90, 388], [136, 392], [112, 414]].forEach(([x, y], i) =>
    p.ell(x, y, 10, 10, ['#ffd93d', '#e83a4f', '#7ec8f7', '#ff8fa3'][i], 5));
  txt(p, '★', 112, 264, 38, '#ffd93d', 48);
  // bingkai foto keluarga tengah-atas (revisi 1: digeser dari tepi kanan)
  rect(p, 262, 232, 76, 68, '#8a5a34', 8); rect(p, 271, 241, 58, 50, '#ffe9b8', 5);
  p.ell(292, 268, 10, 13, '#f5c9a0', 5); p.ell(316, 272, 9, 11, '#f5c9a0', 5);
  // sofa besar
  rect(p, -40, 560, 680, 190, '#7a2e4a', 10);
  rect(p, -40, 560, 680, 54, '#93395c', 8);
  for (let i = 0; i < 4; i++) p.line([[110 + i * 140, 620], [110 + i * 140, 740]], '#5e2240', 8, false);
  rect(p, 84, 596, 64, 104, '#ffd93d', 9);                               // bantal sofa kiri hero (revisi 2: ikut geser kanan)
  p.ell(116, 648, 22, 22, '#e83a4f', 6);
  // badan hero duduk sofa (kontak dudukan), digeser ke tengah agar utuh
  p.poly([[172, 640], [320, 640], [344, 850], [148, 850]], '#ffd93d', 10);
  p.ell(246, 660, 72, 34, '#ffd93d', 8);
  p.line([[190, 700], [144, 810]], '#ffd93d', 38, false);
  p.ell(140, 824, 30, 25, '#f5c9a0', 9);                                 // revisi 2: tangan kiri lepas dari tepi frame
  p.line([[308, 690], [366, 600]], '#ffd93d', 38, false);                // lengan menunjuk otak baterai
  p.ell(374, 592, 29, 24, '#f5c9a0', 9);
  headFront(p, 246, 538, 100, t, 1, 'o');                                // wajah besar utuh (revisi 2: hero +18px)
  // gelembung pikir kepala -> otak
  p.ell(322, 452, 10, 7, '#d6ecff', 6); p.ell(330, 482, 13, 10, '#d6ecff', 6);
  const fill = t < 11 ? 0.10 : lerp(0.10, 1, smooth(ramp(t, 11, 34)));
  const blink = t < 11 && Math.floor(t / 4) % 2 === 0;
  brainBattery(p, 416, 378, 0.98, t, blink ? 0.04 : fill, fill > 0.9 ? '100%' : '10%'); // revisi 2: geser kanan-atas, tepi baterai x343, kepala setinggi baterai berakhir x329, tidak menutup wajah
  // TV kanan bawah: superhero siluet + stempel BOHONG (utuh, tidak terpotong kanan)
  rect(p, 322, 648, 164, 124, '#160f24', 10);
  rect(p, 332, 658, 144, 104, '#2a4a8a', 6);
  p.ell(404, 694, 19, 23, '#f5c9a0', 6);                                 // kepala superhero
  p.poly([[404, 712], [366, 762], [442, 762]], '#e83a4f', 7);            // jubah
  p.poly([[386, 712], [422, 712], [417, 762], [391, 762]], '#2a6ea8', 6);
  p.line([[404, 772], [404, 800]], '#160f24', 12, false);
  p.line([[362, 800], [446, 800]], '#160f24', 12, false);
  if (t >= 58) {                                                         // stempel menghantam sebelum "bohong"
    const sc = 1 + 0.5 * Math.exp(-(t - 58) * 0.35);
    const g = p.g; g.save(); g.translate(404, 706); g.rotate(-0.22); g.scale(sc, sc);
    g.strokeStyle = '#e83a4f'; g.lineWidth = 7; g.strokeRect(-78, -30, 156, 60);
    g.font = '900 44px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#e83a4f'; g.fillText('BOHONG', 0, 2); g.restore();
  }
  // karpet + meja foreground (lantai bukan kosong)
  p.poly([[-40, 850], [640, 850], [640, 1040], [-40, 1040]], '#5e4630', 8);
  p.poly([[90, 866], [510, 866], [566, 1040], [34, 1040]], '#93395c', 8);
  p.ell(300, 952, 150, 48, '#7a2e4a', 6);
  rect(p, 150, 884, 150, 26, '#8a5a34', 8);                              // meja kopi
  p.ell(196, 876, 30, 14, '#ffffff', 6);                                 // piring camilan libur
  p.ell(196, 872, 18, 9, '#f0a868', 5);
  rect(p, 248, 848, 30, 38, '#d6f2ff', 6); rect(p, 248, 864, 30, 22, '#b86a2e', 5); // gelas teh
};
// 2 IDENTITAS tiga pintu GURU/TEMAN/FILM, sosok angkat tangan sebelum
// namanya (guru f134, teman f150, film f171), hero tunjuk bergantian lalu
// kamera ("Komentar" f197).
const sceneIdent = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#2a5e6e', 2);
  const doors = [
    { cx: 150, label: 'GURU', col: '#8a5a34', raise: 128, shirt: '#39c98a' },
    { cx: 312, label: 'TEMAN', col: '#3a6a8a', raise: 144, shirt: '#e87a9a' },
    { cx: 466, label: 'FILM', col: '#6a3a8a', raise: 165, shirt: '#2a6ea8' },
  ];
  doors.forEach((d) => {
    rect(p, d.cx - 68, 246, 136, 444, '#141a3d', 10);
    rect(p, d.cx - 68, 246, 136, 444, d.col, 9);
    rect(p, d.cx - 52, 278, 104, 150, d.col, 6);
    rect(p, d.cx - 52, 452, 104, 190, d.col, 6);
    // sosok di depan pintu
    const up = smooth(ramp(f, d.raise, d.raise + 10));
    p.poly([[d.cx - 38, 520], [d.cx + 38, 520], [d.cx + 46, 690], [d.cx - 46, 690]], d.shirt, 8);
    p.line([[d.cx + 34, 548], [d.cx + 74, lerp(640, 452, up)]], d.shirt, 30, false); // tangan angkat
    p.ell(d.cx + 76, lerp(652, 440, up), 22, 19, '#f5c9a0', 8);
    p.line([[d.cx - 34, 548], [d.cx - 62, 640]], d.shirt, 30, false);
    p.ell(d.cx - 64, 652, 22, 19, '#f5c9a0', 8);
    headFront(p, d.cx, 456, 56, f, 0, up > 0.5 ? 'smile' : 'flat');
    if (d.label === 'GURU') { p.line([[d.cx - 40, 430], [d.cx + 40, 430]], '#160f24', 7, false); // kacamata guru
      p.ell(d.cx - 21, 448, 17, 17, '#d6ecff', 5); p.ell(d.cx + 21, 448, 17, 17, '#d6ecff', 5); }
    if (d.label === 'FILM') { rect(p, d.cx - 46, 382, 92, 34, '#160f24', 7); // papan clapper film
      for (let i = 0; i < 4; i++) p.poly([[d.cx - 46 + i * 24, 382], [d.cx - 34 + i * 24, 382], [d.cx - 40 + i * 24, 398], [d.cx - 52 + i * 24, 398]], '#ffffff', 4); }
    p.poly([[d.cx - 66, 716], [d.cx + 66, 716], [d.cx + 74, 776], [d.cx - 74, 776]], '#7a2e4a', 8); // keset polos
    rect(p, d.cx - 68, 190, 136, 54, '#7a2e4a', 8);                      // plakat label di atas pintu (revisi 1)
    txtClean(p, d.label, d.cx, 218, 36, '#ffe9b8', 126);
  });
  p.poly([[-40, 782], [640, 782], [640, 1040], [-40, 1040]], '#5e4630', 8);
  p.poly([[110, 814], [490, 814], [548, 1040], [52, 1040]], '#4a2e6e', 8);
  p.ell(300, 928, 150, 50, '#5e3d8a', 6);
  // hero offset kiri-depan menunjuk
  const point = f < 142 ? 0 : f < 160 ? 1 : f < 190 ? 2 : 3;
  const tx = [150, 312, 466, 300][point], ty = [430, 430, 430, 560][point];
  p.line([[150, 700], [132, 856]], '#2a4a8a', 40, false);
  p.line([[192, 700], [212, 856]], '#2a4a8a', 40, false);
  p.ell(122, 872, 42, 16, '#160f24', 8); p.ell(222, 872, 42, 16, '#160f24', 8);
  p.poly([[116, 486], [222, 486], [236, 706], [102, 706]], '#ffd93d', 10);
  p.ell(169, 504, 54, 30, '#ffd93d', 8);
  p.line([[128, 540], [96, 648]], '#ffd93d', 36, false);
  p.ell(94, 660, 26, 22, '#f5c9a0', 9);
  if (point < 3) {
    p.line([[216, 536], [tx - 34, ty + 44]], '#ffd93d', 36, false);
    p.ell(tx - 26, ty + 40, 27, 23, '#f5c9a0', 9);
    p.line([[tx - 10, ty + 32], [tx + 22, ty + 22]], '#f5c9a0', 13, false);
  } else {
    p.line([[216, 556], [282, 620]], '#ffd93d', 40, false);
    p.ell(314, 646, 52, 46, '#f5c9a0', 10);
    p.line([[314, 646], [314, 560]], '#f5c9a0', 24, false);
    p.ell(314, 552, 17, 17, '#f5c9a0', 7);
  }
  headFront(p, 169 + 4 * Math.sin(f * 0.14), 408, 80, f, point === 3 ? 0 : 1, point === 3 ? 'smile' : 'o');
  rect(p, -40, -40, 64, 1080, '#173f4a', 4);
  rect(p, 576, -40, 64, 1080, '#173f4a', 4);
};
// 3 AB sofa rebahan malas, gelembung mitos 10% retak f265 (sebelum "ngawur"
// f271) pecah f293 (sebelum "Mitosnya" f299).
const sceneAB = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1f6a6e', 2);
  rect(p, 76, 246, 150, 180, '#ffe9b8', 10);                             // jendela siang libur
  p.ell(172, 302, 30, 30, '#ffd93d', 7);
  p.line([[151, 246], [151, 426]], '#c89a5e', 9, false);
  p.poly([[62, 232], [106, 232], [96, 440], [56, 440]], '#e87a9a', 7);
  rect(p, -40, 520, 680, 220, '#7a2e4a', 10);                            // sofa
  rect(p, -40, 520, 680, 54, '#93395c', 8);
  for (let i = 0; i < 3; i++) p.line([[180 + i * 150, 578], [180 + i * 150, 700]], '#5e2240', 8, false); // jahitan sandaran sofa
  [[105, 620], [255, 620], [405, 620]].forEach(([x, y]) => p.ell(x, y, 9, 9, '#5e2240', 5)); // kancing sandaran
  rect(p, 84, 560, 300, 150, '#d96a8a', 11);                             // bantal sofa berwarna (revisi 1, bukan bantal tidur)
  rect(p, 100, 576, 268, 118, '#e87a9a', 6);
  headFront(p, 234, 622, 102, f, 1, f >= 293 ? 'smile' : 'yawn', f >= 293 ? 'open' : 'closed');
  p.poly([[-40, 730], [330, 694], [640, 744], [640, 1040], [-40, 1040]], '#2a6ea8', 10); // selimut foreground
  p.poly([[-40, 730], [330, 694], [640, 744], [640, 812], [330, 764], [-40, 796]], '#3580bd', 6);
  for (let i = 0; i < 4; i++) p.line([[60 + i * 150, 820], [116 + i * 150, 990]], '#1f5585', 7, false);
  // sandaran tangan sofa kiri-kanan di depan selimut (revisi 1: terbaca sofa, bukan kasur)
  rect(p, 40, 560, 92, 220, '#93395c', 10); p.ell(86, 560, 46, 30, '#a84a6e', 8);
  rect(p, 468, 560, 92, 220, '#93395c', 10); p.ell(514, 560, 46, 30, '#a84a6e', 8);
  // lengan kaos kuning menusuk gelembung
  const poke = smooth(ramp(f, 252, 290));
  p.line([[300, 736], [lerp(360, 428, poke), lerp(700, 540, poke)]], '#ffd93d', 38, false);
  p.ell(lerp(366, 436, poke), lerp(694, 532, poke), 29, 25, '#f5c9a0', 9);
  // gelembung mitos 10%
  if (f < 293) {
    const bx = 452, by = 452 + 8 * Math.sin(f * 0.15);
    p.ell(bx, by, 86, 80, '#d6ecff', 9);
    p.ell(bx - 30, by - 34, 24, 15, '#ffffff', 5);
    txtClean(p, '10%', bx, by + 2, 58, '#2a4a8a', 130);
    if (f >= 265) {                                                      // retak sebelum "ngawur"
      p.line([[bx - 60, by - 52], [bx - 18, by - 10], [bx - 44, by + 30], [bx - 8, by + 62]], '#2a4a8a', 7, false);
      p.line([[bx + 58, by - 44], [bx + 20, by + 2], [bx + 52, by + 44]], '#2a4a8a', 7, false);
      p.line([[bx - 18, by - 10], [bx + 20, by + 2]], '#2a4a8a', 7, false);
    }
  } else {                                                               // pecah: serpihan + bintang
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785, d = 40 + (f - 293) * 3.2;
      p.ell(452 + d * Math.cos(a), 452 + d * Math.sin(a), 13, 9, '#d6ecff', 5);
      txt(p, '✦', 452 + (d + 26) * Math.cos(a + 0.4), 452 + (d + 26) * Math.sin(a + 0.4), 30, '#ffd93d', 40);
    }
    txt(p, 'MITOS!', 452, 452, 52, '#ffd93d', 190);
  }
};
// 4 LAB scan: hero berbaring, cincin pemindai bergerak di kepala, monitor
// otak titik cahaya menyala bertahap penuh f394 (sebelum "selalu mati" f400).
const sceneLab = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1d2a4a', 2);
  for (let i = 0; i < 5; i++) p.line([[-40, 300 + i * 110], [640, 300 + i * 110]], '#24365e', 6, false);
  // monitor otak kanan: semua titik menyala
  rect(p, 356, 292, 192, 244, '#2a3350', 10);
  rect(p, 372, 308, 160, 176, '#0d1f2a', 8);
  const lit = ramp(f, 340, 394);
  const cols = ['#ffd93d', '#39c98a', '#7ec8f7', '#ff8fa3', '#f28bb4'];
  let idx = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    const x = 394 + c * 24, y = 332 + r * 32;
    const on = idx / 30 < lit;
    p.ell(x, y, on ? 10 : 7, on ? 10 : 7, on ? cols[(r + c) % 5] : '#24365e', 4);
    idx++;
  }
  p.ell(404, 512, 14, 14, '#e83a4f', 6); p.ell(448, 512, 14, 14, '#39c98a', 6);
  rect(p, 472, 500, 60, 24, '#39c98a', 6);
  p.line([[452, 536], [452, 606]], '#2a3350', 16, false);
  p.line([[396, 606], [508, 606]], '#2a3350', 14, false);
  p.ell(408, 626, 17, 17, '#160f24', 7); p.ell(496, 626, 17, 17, '#160f24', 7);
  // cincin pemindai di kepala hero (bergerak kiri-kanan)
  const ringX = 212 + 34 * Math.sin(f * 0.07);
  p.ell(ringX, 540, 132, 150, '#3a6a8a', 16);
  p.ell(ringX, 540, 108, 126, '#1d2a4a', 8);
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + f * 0.03;
    p.ell(ringX + 120 * Math.cos(a), 540 + 138 * Math.sin(a), 9, 9, '#7ec8f7', 5); }
  // kasur lab + hero terbaring kontak jelas
  rect(p, -40, 640, 680, 110, '#3a4a6e', 10);
  rect(p, -40, 640, 680, 38, '#4a5e8a', 8);
  rect(p, 78, 548, 268, 116, '#ffffff', 11);
  p.ell(212, 658, 128, 19, '#2c3a58', 5);
  headFront(p, 212, 600, 96, f, 1, 'flat', 'closed');
  p.poly([[-40, 722], [330, 690], [640, 738], [640, 1040], [-40, 1040]], '#2a6ea8', 10);
  p.poly([[-40, 722], [330, 690], [640, 738], [640, 804], [330, 758], [-40, 788]], '#3580bd', 6);
  p.line([[300, 740], [356, 700]], '#ffd93d', 38, false);
  p.ell(364, 696, 29, 25, '#f5c9a0', 9);
  // kabel foreground
  p.line([[-40, 912], [180, 862], [420, 922], [640, 872]], '#e83a4f', 15, false);
  p.line([[-40, 966], [220, 916], [460, 972], [640, 926]], '#39c98a', 15, false);
};
// 5 TIDUR kamar malam: hero tidur, otak kota lampu menyala bergelombang
// mulai f440 (sebelum "tidur" f447), Zzz.
const sceneTidur = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  rect(p, 72, 280, 138, 188, '#11173a', 10);                             // jendela bulan
  p.ell(164, 336, 24, 24, '#ffe98a', 6); p.ell(152, 328, 20, 20, '#11173a', 5);
  for (let i = 0; i < 6; i++) p.ell(92 + (i * 31) % 100, 302 + (i * 43) % 140, 4, 4, '#ffffff', 4);
  p.line([[141, 280], [141, 468]], '#0c1130', 9, false);
  p.poly([[58, 266], [106, 266], [94, 478], [54, 478]], '#5e2440', 7);
  rect(p, -40, 470, 680, 200, '#4a2e6e', 10);                            // sandaran kasur
  rect(p, 52, 528, 330, 196, '#ffffff', 11);                             // bantal
  headFront(p, 196, 632, 110, f, 0, 'smile', 'closed');                  // tidur nyenyak
  p.poly([[-40, 738], [300, 706], [640, 760], [640, 1040], [-40, 1040]], '#2a6ea8', 10);
  p.poly([[-40, 738], [300, 706], [640, 760], [640, 828], [300, 780], [-40, 810]], '#3580bd', 6);
  for (let i = 0; i < 4; i++) p.line([[60 + i * 150, 826], [116 + i * 150, 990]], '#1f5585', 7, false);
  p.line([[292, 756], [348, 712]], '#ffd93d', 38, false);
  p.ell(356, 708, 29, 25, '#f5c9a0', 9);
  // otak kota lampu di atas kepala kanan
  p.ell(316, 540, 12, 9, '#d6ecff', 6); p.ell(342, 524, 16, 12, '#d6ecff', 6);
  const cx = 448, cy = 446 + 4 * Math.sin(f * 0.16);
  const hemi = (dir, col) => {
    const pts = [];
    for (let i = 0; i <= 18; i++) { const t = i / 18, w = (62 + 4 * Math.sin(3 * Math.PI * t)) * 1.35;
      pts.push([cx + dir * Math.sin(Math.PI * t) * w, cy - 62 * Math.cos(Math.PI * t)]); }
    p.poly(pts, col, 9);
  };
  hemi(1, '#3a4a8a'); hemi(-1, '#46589e');
  p.line([[cx, cy - 62], [cx, cy + 62]], '#160f24', 8, false);
  const cols = ['#ffd93d', '#7ec8f7', '#ff8fa3', '#39c98a'];
  let idx = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = cx - 56 + c * 28, y = cy - 40 + r * 27;
    const on = f >= 440 && ((f - 440 + idx * 3) % 24) < 17;             // gelombang lampu kota
    p.ell(x, y, on ? 9 : 6, on ? 9 : 6, on ? cols[idx % 4] : '#2a3350', 4);
    idx++;
  }
  txt(p, 'Zzz', 330, 470 - ((f * 0.7) % 24), 44, '#9fd8ff', 100);
};
// 6 ENERGI dapur pagi: hero di timbangan raksasa, label 2% muncul f527
// (sebelum "dua persen" f533), meteran energi jarum melonjak ke 20% f569
// (sebelum "dua puluh" f575), otak kecil di piring timbangan.
const sceneEnergi = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#f7d9a8', 2);
  rect(p, 72, 240, 170, 220, '#ffe9b8', 10);
  p.ell(186, 306, 34, 34, '#ffd93d', 7);
  for (let i = 0; i < 8; i++) { const a = i * 0.785;
    p.line([[186 + 46 * Math.cos(a), 306 + 46 * Math.sin(a)], [186 + 62 * Math.cos(a), 306 + 62 * Math.sin(a)]], '#f0a868', 8, false); }
  p.line([[157, 240], [157, 460]], '#c89a5e', 9, false);
  p.poly([[58, 226], [104, 226], [92, 470], [52, 470]], '#e87a9a', 7);
  // meteran energi dinding kanan (objek angka 20%)
  rect(p, 372, 252, 168, 208, '#fff3d6', 10);
  p.ell(456, 342, 66, 66, '#ffffff', 9);
  for (let i = 0; i <= 4; i++) { const a = Math.PI * 0.75 + i * Math.PI * 0.375;
    p.ell(456 + 50 * Math.cos(a), 342 + 50 * Math.sin(a), 6, 6, '#160f24', 4); }
  const jump = smooth(ramp(f, 569, 584));
  const ang = lerp(Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * 0.8, jump);
  p.line([[456, 342], [456 + 52 * Math.cos(ang), 342 + 52 * Math.sin(ang)]], '#e83a4f', 11, false);
  p.ell(456, 342, 11, 11, '#160f24', 6);
  if (f >= 569) txtClean(p, '20%', 456, 438, 58, '#e83a4f', 140);
  else txtClean(p, '0%', 456, 438, 48, '#9aa6c8', 120);
  // menara display timbangan kiri-atas (revisi 2): kotak tinggi x12-146
  // y262-502 menjauhi hero (kepala kiri x134, label berakhir x140 setinggi
  // y456 kepala mulai x141), otak kecil di atas, dial tengah, label 2%
  // ukuran 84 besar di bawah dial, tidak bertumpuk/tidak tertutup lengan.
  rect(p, 68, 502, 22, 384, '#2a6ea8', 8);                               // tiang display ke lantai
  rect(p, 12, 262, 134, 240, '#fff3d6', 10);
  p.ell(79, 302, 36, 23, '#f28bb4', 7);                                  // otak yang ditimbang
  p.line([[79, 281], [79, 323]], '#7a2440', 6, false);
  p.ell(79, 372, 34, 34, '#ffffff', 8);                                  // dial timbangan
  const sang = lerp(Math.PI * 0.8, Math.PI * 1.05, smooth(ramp(f, 527, 542)));
  p.line([[79, 372], [79 + 26 * Math.cos(sang), 372 + 26 * Math.sin(sang)]], '#e83a4f', 9, false);
  p.ell(79, 372, 7, 7, '#160f24', 5);
  if (f >= 527) txtClean(p, '2%', 79, 456, 84, '#2a6ea8', 128);
  else txtClean(p, '0%', 79, 456, 72, '#9aa6c8', 128);
  // hero berdiri di timbangan raksasa (kontak kaki jelas)
  p.line([[196, 690], [178, 812]], '#2a4a8a', 40, false);
  p.line([[238, 690], [258, 812]], '#2a4a8a', 40, false);
  p.ell(168, 826, 42, 16, '#160f24', 8); p.ell(268, 826, 42, 16, '#160f24', 8);
  p.poly([[156, 500], [280, 500], [294, 700], [142, 700]], '#ffd93d', 10);
  p.ell(218, 518, 62, 32, '#ffd93d', 8);
  p.line([[168, 552], [112, 648]], '#ffd93d', 36, false);
  p.ell(108, 660, 27, 23, '#f5c9a0', 9);
  p.line([[272, 552], [340, 470]], '#ffd93d', 36, false);                // menunjuk meteran
  p.ell(348, 462, 27, 23, '#f5c9a0', 9);
  headFront(p, 218, 424, 84, f, 1, f >= 569 ? 'o' : 'smile');
  // platform timbangan (dial + label 2% di menara display kiri, revisi 1)
  rect(p, 92, 842, 252, 44, '#2a6ea8', 10);
  rect(p, 92, 842, 252, 16, '#3580bd', 6);
  // lantai dapur + karpet foreground
  p.poly([[-40, 886], [640, 886], [640, 1040], [-40, 1040]], '#c8a878', 8);
  for (let i = 0; i < 6; i++) p.line([[40 + i * 110, 896], [10 + i * 110, 1030]], '#a8885e', 6, false);
  rect(p, 392, 760, 150, 126, '#8a5a34', 9);                             // lemari dapur kanan bawah
  rect(p, 406, 776, 56, 94, '#a86a3e', 6); rect(p, 472, 776, 56, 94, '#a86a3e', 6);
  p.ell(452, 824, 8, 8, '#ffd93d', 5); p.ell(482, 824, 8, 8, '#ffd93d', 5);
};
// 7 CEDERA ruang keluarga: hero tersandung karpet, benjol+bintang f650
// (sebelum "cedera" f657), lalu mencari kunci yang ada di tangannya sendiri
// f758 (sebelum "kemampuan hilang" f765) — gag ekstra tak diucapkan.
const sceneCedera = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1f6a6e', 2);
  rect(p, 396, 246, 128, 100, '#8a5a34', 9);                             // foto keluarga
  rect(p, 408, 258, 104, 76, '#ffe9b8', 6);
  p.ell(444, 296, 16, 19, '#f5c9a0', 6); p.ell(482, 302, 14, 17, '#f5c9a0', 6);
  rect(p, 72, 252, 140, 188, '#ffe9b8', 10);                             // jendela
  p.ell(168, 308, 28, 28, '#ffd93d', 7);
  p.line([[142, 252], [142, 440]], '#c89a5e', 9, false);
  rect(p, -40, 600, 300, 170, '#7a2e4a', 10);                            // sofa kiri
  rect(p, -40, 600, 300, 48, '#93395c', 8);
  // karpet terlipat penyebab tersandung
  p.poly([[90, 856], [510, 856], [566, 1040], [34, 1040]], '#93395c', 8);
  p.ell(300, 952, 150, 48, '#7a2e4a', 6);
  p.poly([[330, 856], [420, 856], [396, 806], [344, 818]], '#b84a78', 8); // lipatan karpet terangkat
  const trip = f >= 640 && f < 700 ? Math.sin(ramp(f, 640, 700) * Math.PI) : 0;
  const lean = trip * 0.5, hx = 300 + trip * 36, hy = 430 + trip * 26;
  // kaki: satu tersangkut lipatan karpet
  p.line([[hx - 26, 700], [hx - 52, 848]], '#2a4a8a', 40, false);
  p.line([[hx + 26, 700], [hx + 78, 826]], '#2a4a8a', 40, false);
  p.ell(hx - 62, 864, 42, 16, '#160f24', 8);
  p.ell(hx + 92, 838, 40, 15, '#160f24', 8);
  p.poly([[hx - 64, 508 + trip * 20], [hx + 64, 508 + trip * 20], [hx + 78, 706], [hx - 78, 706]], '#ffd93d', 10);
  p.ell(hx, 526 + trip * 20, 64, 32, '#ffd93d', 8);
  // lengan kiri memegang kunci (gag: kunci di tangan sendiri)
  p.line([[hx - 56, 556], [hx - 128, 648]], '#ffd93d', 36, false);
  p.ell(hx - 134, 660, 27, 23, '#f5c9a0', 9);
  p.ell(hx - 152, 692, 17, 17, '#ffd93d', 7);                            // ring kunci
  p.line([[hx - 152, 708], [hx - 152, 748]], '#c8a838', 10, false);
  p.line([[hx - 152, 732], [hx - 132, 732]], '#c8a838', 9, false);
  p.line([[hx - 152, 748], [hx - 134, 748]], '#c8a838', 9, false);
  // lengan kanan mengusap benjol setelah f650
  if (f >= 650) {
    p.line([[hx + 56, 556], [hx + 84, hy - 66]], '#ffd93d', 36, false);
    p.ell(hx + 82, hy - 78, 28, 24, '#f5c9a0', 9);
  } else {
    p.line([[hx + 56, 556], [hx + 128, 620]], '#ffd93d', 36, false);
    p.ell(hx + 136, 632, 27, 23, '#f5c9a0', 9);
  }
  headFront(p, hx, hy, 86, f, f >= 758 ? -1 : 1, f >= 758 ? 'o' : 'flat');
  if (f >= 650) {                                                        // benjol + bintang berputar
    p.ell(hx + 44, hy - 84, 26, 22, '#f28bb4', 8);
    for (let i = 0; i < 3; i++) {
      const a = f * 0.22 + i * 2.09;
      txt(p, '✦', hx + 44 + 58 * Math.cos(a), hy - 92 + 24 * Math.sin(a), 36, '#ffd93d', 48);
    }
  }
  if (f >= 758) txt(p, '?', hx - 110, hy - 110, 64, '#ffd93d', 70);      // bingung: kunci di tangan sendiri
};
// 8 KIRIM teras libur: ECU HP chat "cuma 10% otak?", saudara latar nonton TV
// badge notifikasi f806 (sebelum "saudara" f809), daun foreground menutupi
// kamera f838-873 (transisi wajib).
const sceneKirim = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#a8d8f0', 2);
  p.ell(500, 286, 40, 40, '#ffd93d', 8);
  p.poly([[-40, 420], [180, 300], [420, 420]], '#8a5a34', 9);
  p.poly([[-40, 420], [420, 420], [420, 720], [-40, 720]], '#f7e3c0', 8);
  rect(p, 96, 470, 104, 190, '#8a5a34', 9);
  rect(p, 252, 470, 118, 130, '#ffe9b8', 9);
  p.line([[311, 470], [311, 600]], '#c89a5e', 8, false);
  rect(p, 452, 420, 34, 340, '#8a5a34', 8);
  p.poly([[-40, 720], [640, 720], [640, 1040], [-40, 1040]], '#7ab85e', 8);
  for (let i = 0; i < 8; i++) p.line([[40 + i * 76, 980], [52 + i * 76, 920 - (i % 3) * 26]], '#5e9a44', 8, false);
  p.poly([[120, 800], [480, 800], [540, 1040], [60, 1040]], '#c8b088', 8);
  // saudara latar kanan + HP bergetar
  const vib = f >= 806 ? 5 * Math.sin(f * 2.4) : 0;
  p.poly([[428, 560], [524, 560], [540, 790], [412, 790]], '#2a6ea8', 10);
  p.ell(476, 578, 50, 28, '#2a6ea8', 8);
  p.line([[512, 610], [552, 692]], '#2a6ea8', 34, false);
  p.ell(556, 706, 27, 23, '#f5c9a0', 9);
  p.line([[440, 610], [404 + vib, 692]], '#2a6ea8', 34, false);
  rect(p, 378 + vib, 668, 52, 92, '#160f24', 8);
  rect(p, 386 + vib, 678, 36, 66, '#d6f2ff', 6);
  if (f >= 806) { p.ell(436 + vib, 664, 17, 17, '#e83a4f', 6);
    txtClean(p, '1', 436 + vib, 665, 22, '#ffffff', 24); }
  headFront(p, 476, 484, 72, f, -1, f >= 830 ? 'smile' : 'flat');
  // HP hero ECU dua tangan
  const bob = 5 * Math.sin(f * 0.18), tap = f > 824 ? Math.abs(Math.sin(f * 0.6)) * 10 : 0;
  rect(p, 108, 356 + bob, 248, 470, '#160f24', 14);
  rect(p, 125, 378 + bob, 214, 404, '#d6f2ff', 8);
  rect(p, 138, 398 + bob, 188, 138, '#39c98a', 8);
  txtClean(p, 'cuma 10%', 232, 444 + bob, 46, '#06351f', 172);
  txtClean(p, 'otak? 😱', 232, 498 + bob, 46, '#06351f', 172);
  for (let i = 0; i < 3; i++)
    p.ell(188 + i * 44, 592 + bob - (Math.floor(f / 8) % 3 === i ? 10 : 0), 13, 13, '#9aa6c8', 5);
  rect(p, 144, 662 + bob, 128, 52, '#ffffff', 7);
  p.ell(308, 688 + bob, 29, 29, '#39c98a', 7);
  p.poly([[298, 688 + bob], [320, 676 + bob], [316, 700 + bob]], '#ffffff', 5);
  p.ell(100, 716 + bob, 50, 82, '#f5c9a0', 10);
  p.ell(364, 716 + bob - tap, 50, 82, '#f5c9a0', 10);
  for (let i = 0; i < 3; i++) {
    p.ell(128, 664 + i * 50 + bob, 19, 14, '#f5c9a0', 7);
    p.ell(336, 664 + i * 50 + bob - tap, 19, 14, '#f5c9a0', 7);
  }
  p.poly([[8, 1040], [52, 800], [128, 780], [146, 1040]], '#ffd93d', 9);
  p.poly([[456, 1040], [412, 800], [336, 780], [318, 1040]], '#ffd93d', 9);
  const leaf = smooth(ramp(f, 838, 856)) - smooth(ramp(f, 862, 873));
  if (leaf > 0.02) {
    const lx = lerp(-340, 300, leaf);
    p.poly([[lx, 1040], [lx + 90, 420], [lx + 210, 180], [lx + 330, 420], [lx + 420, 1040]], '#2e8a3e', 10);
    p.line([[lx + 210, 200], [lx + 210, 1030]], '#1f6a2c', 12, false);
    for (let i = 0; i < 6; i++) {
      p.line([[lx + 210, 320 + i * 110], [lx + 96, 260 + i * 110]], '#1f6a2c', 8, false);
      p.line([[lx + 210, 320 + i * 110], [lx + 324, 260 + i * 110]], '#1f6a2c', 8, false);
    }
  }
};
export const fxAt = (f, T) => {
  const S = shotAt(f), b = Math.floor(f / 6);
  const SCENE = (draw) => FX(`scene-${b}`, draw, [-23.6, DECK - 0.12, 0], 2.16, { order: 4 });
  switch (S.id) {
    case 'hook': return [SCENE(sceneHook(f))];
    case 'ident': return [SCENE(sceneIdent(f))];
    case 'ab': return [SCENE(sceneAB(f))];
    case 'lab': return [SCENE(sceneLab(f))];
    case 'tidur': return [SCENE(sceneTidur(f))];
    case 'energi': return [SCENE(sceneEnergi(f))];
    case 'cedera': return [SCENE(sceneCedera(f))];
    case 'kirim': return [SCENE(sceneKirim(f))];
    case 'loop': return [SCENE(f >= 905 ? sceneHook(f - 905) : sceneHook(40 + (f - 874)))];
    default: return [];
  }
};
