// FYI sore 24 Des 2026 — Horor Tubuh #5: napas di sebelahmu, kamar kosong.
// ROMBAK 24 Des 20.12 WIB (veto Riyan "guru nerangin di papan tulis"):
// ALUR CERITA diperankan per beat narasi. TIDAK ADA panel/papan penjelasan/
// panggung statis. Scene = kamar kos yang berubah tiap beat (kasur ECU ->
// OTS bantal kosong -> wide lampu menyala kamar kosong + kalender -> POV
// transisi hipnagogik berkabut + jam -> insert kipas/keran -> waspada pintu
// gelap mata lelah -> mengetik HP ke teman kos -> loop kasur frame 0).
// Sains ditunjukkan lewat kejadian/objek (kipas, keran, jam, mata lelah,
// kabut), bukan teks. Teks diegetik hanya hook frame 0, angka kalender,
// chat HP, dan label gigi 1 beat singkat.
// Engine riyenz30 stickman asli via Windows GitHub Actions, tanpa fallback.
// VO Ardi terolah 40,80 dtk dipertahankan, caption.ass dipertahankan.
// 24 fps, TOTAL 984 frame, loop visual ke hook sejak frame 948.
export const FPS = 24, TOTAL = 984, DECK = 6;
export const SHOTS = [
  { id: 'hook',      a: 0,   b: 74,  light: 'night' }, // ECU kasur: mata terbuka, bantal sebelah kosong berdenyut napas
  { id: 'bangun',    a: 75,  b: 180, light: 'night' }, // OTS: hero bangun menoleh ke bantal kosong, tes jujur
  { id: 'lampu',     a: 181, b: 295, light: 'night' }, // wide: lampu menyala, kamar benar kosong, kalender 0/1/3+
  { id: 'transisi',  a: 296, b: 477, light: 'night' }, // POV hipnagogik: kamar berkabut/meleleh, jam larut, kucek mata
  { id: 'kipas',     a: 478, b: 573, light: 'night' }, // insert kipas berputar + keran menetes, dengung jadi pola napas
  { id: 'waspada',   a: 574, b: 722, light: 'night' }, // hero menoleh cepat ke pintu gelap, mata lelah, tebakan liar
  { id: 'kirim',     a: 723, b: 789, light: 'night' }, // tepi kasur mengetik HP ke teman kos sebelah
  { id: 'loop',      a: 790, b: 983, light: 'night' }, // kembali berbaring, gigi mimpi sekilas, loop frame 0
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
// Kamera BERGERAK dan shot bervariasi tiap beat (bukan satu panggung statis):
// ECU dekat -> OTS geser -> wide mundur -> POV push-in miring -> insert
// tracking ke kipas -> whip ke pintu -> dolly ke HP -> turun ke kasur loop.
const CAMS = {
  hook:     [{ f: 0,   pos: [-15.9, 7.55, -0.55], look: [-21.6, 7.15, 0.25], fov: 36 },
             { f: 74,  pos: [-15.5, 7.45, -0.35], look: [-21.6, 7.10, 0.30], fov: 34 }],
  bangun:   [{ f: 75,  pos: [-16.4, 7.9, 0.75],   look: [-21.4, 7.0, -0.10], fov: 42 },
             { f: 180, pos: [-16.9, 7.75, 0.45],  look: [-21.4, 7.0, 0.05],  fov: 40 }],
  lampu:    [{ f: 181, pos: [-18.6, 8.3, 0.15],   look: [-21.8, 6.9, 0.10],  fov: 50 },
             { f: 295, pos: [-18.2, 8.1, -0.25],  look: [-21.8, 6.9, 0.15],  fov: 48 }],
  transisi: [{ f: 296, pos: [-16.8, 7.5, 0.55],   look: [-21.7, 7.2, -0.05], fov: 44 },
             { f: 477, pos: [-15.9, 7.35, 0.30],  look: [-21.7, 7.15, 0.10], fov: 39 }],
  kipas:    [{ f: 478, pos: [-16.2, 7.8, 0.85],   look: [-21.9, 7.3, 0.35],  fov: 38 },
             { f: 573, pos: [-15.8, 7.65, 0.55],  look: [-21.9, 7.25, 0.30], fov: 36 }],
  waspada:  [{ f: 574, pos: [-16.5, 7.6, -0.75],  look: [-21.5, 7.1, 0.25],  fov: 43 },
             { f: 722, pos: [-16.1, 7.5, -0.45],  look: [-21.5, 7.05, 0.20], fov: 40 }],
  kirim:    [{ f: 723, pos: [-16.3, 7.7, 0.65],   look: [-21.3, 7.0, -0.15], fov: 41 },
             { f: 789, pos: [-15.9, 7.6, 0.40],   look: [-21.3, 6.95, -0.05], fov: 38 }],
  loop:     [{ f: 790, pos: [-17.4, 8.0, -0.15],  look: [-21.6, 7.0, 0.15],  fov: 46 },
             { f: 983, pos: [-15.9, 7.55, -0.55], look: [-21.6, 7.15, 0.25], fov: 36 }],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: 0 };
  }
  // roll miring halus khusus transisi hipnagogik (dunia terasa goyah)
  c.roll = S.id === 'transisi' ? 2.2 * Math.sin(f * 0.045) : 0;
  c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => ({ focus: dist(camAt(f).pos, [-21.3, 7.3, 0]), cinf: 7 });
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#e8641e', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
// Hero BERPINDAH tempat dan berinteraksi objek tiap beat (z = kiri/kanan frame):
// samping kasur -> menoleh bantal -> saklar lampu -> kucek mata -> menatap
// kipas -> menoleh pintu -> mengetik HP -> kembali ke kasur.
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = '#e8ecff';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  const walk = (a, b, t) => [lerp(a[0], b[0], t), DECK + Math.abs(Math.sin(f * 0.55)) * 0.05 * (t > 0 && t < 1 ? 1 : 0), lerp(a[2], b[2], t)];
  switch (S.id) {
    case 'hook': // terbaring digambarkan scene; hero foreground kaget menoleh ke bantal kosong
      hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(5 * Math.sin(f * 0.3), 1), look: 0.55 }, [-21.2, DECK, -0.62]); break;
    case 'bangun': { // bangun dari kasur, melangkah kecil, menoleh ke sisi kosong
      const t = smooth(ramp(f, 85, 150));
      hero({ expr: 'shock', L: 'point', R: 'cheek', look: 0.6, headTilt: 6 }, walk([-21.3, DECK, -0.35], [-21.0, DECK, 0.05], t)); break; }
    case 'lampu': { // jalan ke saklar dinding, tangan menekan, lampu scene menyala
      const t = smooth(ramp(f, 190, 240));
      hero({ expr: f > 245 ? 'neutral' : 'shock', L: 'point', R: 'cheek', look: -0.5, headTilt: -4 },
           walk([-21.0, DECK, 0.05], [-21.1, DECK, -0.68], t)); break; }
    case 'transisi': // mengucek mata, kepala goyah setengah sadar
      hero({ expr: 'neutral', L: 'cheek', R: 'cheek', look: 0.15, headTilt: q(7 * Math.sin(f * 0.09), 1),
             bob: q(Math.sin(f * 0.07) * 0.02, 3) }, [-21.2, DECK, 0.42]); break;
    case 'kipas': // menatap kipas, menunjuk dengung yang berubah jadi napas
      hero({ expr: 'shock', L: 'point', R: 'cheek', look: 0.65, headTilt: 7 }, [-21.1, DECK, -0.55]); break;
    case 'waspada': { // menoleh cepat ke pintu gelap, mundur selangkah, mata lelah
      const t = smooth(ramp(f, 600, 640));
      hero({ expr: 'shock', L: 'wave', R: 'cheek', look: 0.7, headTilt: q(5 * Math.sin(f * 0.35), 1) },
           walk([-21.1, DECK, -0.2], [-21.0, DECK, 0.28], t)); break; }
    case 'kirim': // duduk tepi kasur mengetik HP (tangan ke depan, kepala menunduk ke layar)
      hero({ expr: 'smile', L: 'point', R: 'point', look: -0.25, headTilt: 9,
             bob: q(Math.abs(Math.sin(f * 0.5)) * 0.012, 3) }, [-21.15, DECK, -0.5]); break;
    case 'loop': { // jalan kembali ke kasur, lalu pose hook persis frame 0
      if (f >= 948) hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(5 * Math.sin((f - 948) * 0.3), 1), look: 0.55 }, [-21.2, DECK, -0.62]);
      else { const t = smooth(ramp(f, 800, 900));
        hero({ expr: 'neutral', L: 'cheek', R: 'cheek', look: 0.4, headTilt: 5 },
             walk([-21.15, DECK, -0.5], [-21.2, DECK, -0.62], t)); } break; }
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Primitif scene (canvas 600x1000, digambar full-frame sebagai ruangan) ---
const rect = (p, x, y, w, h, fill, lw = 6) => p.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, lw);
const txt = (p, t, x, y, size, col = '#ffffff', maxW = 520) => {
  const g = p.g; g.save();
  let s = size; g.font = `900 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `900 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.min(10, Math.max(5, s / 10));
  g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
// Gelombang napas dari titik kosong (bukan sosok).
const breath = (p, cx, cy, f, col = '#9fd8ff', amp = 1) => {
  for (let i = 0; i < 3; i++) {
    const r = (26 + i * 30 + 8 * Math.sin(f * 0.22 - i * 1.1)) * amp;
    p.line([[cx - r, cy + 18], [cx - r * 0.4, cy - r * 0.55], [cx + r * 0.4, cy - r * 0.55], [cx + r, cy + 18]], col, 9, false);
  }
};
// Dinding kamar kos: jendela bulan, poster miring, gantungan baju.
const roomWall = (p, f, lit = false) => {
  rect(p, 0, 0, 600, 1000, lit ? '#4a4470' : '#232a55', 4);
  rect(p, 0, 700, 600, 300, lit ? '#6a4a34' : '#33264a', 4); // lantai
  for (let i = 0; i < 6; i++) p.line([[0, 735 + i * 48], [600, 720 + i * 48]], lit ? '#54382a' : '#241a38', 5, false);
  // jendela + bulan + bintang
  rect(p, 392, 92, 168, 238, '#141a3d', 10);
  p.ell(505, 155, 27, 27, '#ffe98a', 6); p.ell(491, 147, 23, 23, '#141a3d', 5);
  for (let i = 0; i < 7; i++) p.ell(415 + (i * 37) % 130, 115 + (i * 53) % 190, 4, 4, '#ffffff', 4);
  p.line([[476, 92], [476, 330]], '#0f1430', 10, false); p.line([[392, 211], [560, 211]], '#0f1430', 10, false);
  rect(p, 380, 80, 192, 14, '#5e3d8a', 5); // gorden atas
  // poster miring di dinding
  p.poly([[52, 120], [196, 104], [206, 252], [62, 268]], lit ? '#ffd93d' : '#8a7a3a', 7);
  p.ell(128, 178, 38, 34, lit ? '#e8641e' : '#6a4a34', 6);
  // gantungan baju + kaos
  p.line([[250, 128], [360, 128]], '#0f1430', 8, false);
  p.poly([[278, 128], [330, 128], [344, 230], [264, 230]], lit ? '#39c98a' : '#1f5a44', 6);
};
// Kasur foreground: dua bantal, sisi kanan KOSONG berdenyut napas, selimut.
const bed = (p, f, y = 640, heroHead = true) => {
  rect(p, 28, y + 60, 544, 190, '#5e3d8a', 10);            // rangka kasur
  rect(p, 28, y + 150, 544, 100, '#2a6ea8', 8);            // selimut
  for (let i = 0; i < 4; i++) p.line([[60 + i * 140, y + 158], [110 + i * 140, y + 242]], '#1f5585', 6, false);
  rect(p, 48, y, 220, 78, '#ffffff', 10);                  // bantal hero
  rect(p, 332, y, 220, 78, '#cfd6ff', 10);                 // bantal KOSONG
  if (heroHead) {
    const br = 3 * Math.sin(f * 0.12);
    p.ell(158, y + 34 + br, 54, 43, '#f5c9a0', 10);
    p.poly([[104, y + 18 + br], [212, y + 18 + br], [200, y - 16 + br], [116, y - 16 + br]], '#241a12', 8);
    p.ell(138, y + 30 + br, 8, 10, '#160f24', 6);
    p.ell(178, y + 30 + br, 8, 10, '#160f24', 6);
    p.ell(158, y + 60 + br, 16, 11, '#8a3b2e', 7);
  }
  breath(p, 442, y + 30, f);                               // napas dari ruang kosong
  txt(p, 'hhh…', 442, y - 52 + 4 * Math.sin(f * 0.22), 42, '#9fd8ff', 180);
};
// Jam dinding larut (objek diegetik, bukan panel).
const clock = (p, cx, cy, r, f) => {
  p.ell(cx, cy, r, r, '#fff3d6', 9);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    p.ell(cx + (r - 12) * Math.cos(a), cy + (r - 12) * Math.sin(a), 4, 4, '#160f24', 4); }
  const ha = -Math.PI / 2 + (2.85 / 12) * Math.PI * 2;     // jarum pendek ~02.51
  const ma = -Math.PI / 2 + (51 / 60) * Math.PI * 2 + f * 0.002;
  p.line([[cx, cy], [cx + r * 0.5 * Math.cos(ha), cy + r * 0.5 * Math.sin(ha)]], '#160f24', 10, false);
  p.line([[cx, cy], [cx + r * 0.78 * Math.cos(ma), cy + r * 0.78 * Math.sin(ma)]], '#e83a4f', 7, false);
  p.ell(cx, cy, 8, 8, '#160f24', 5);
};
// Kipas angin berdiri berputar + gelombang dengung.
const fan = (p, cx, cy, r, f) => {
  p.line([[cx, cy + r], [cx, cy + r + 150]], '#160f24', 14, false);
  p.line([[cx - 70, cy + r + 150], [cx + 70, cy + r + 150]], '#160f24', 14, false);
  p.ell(cx, cy, r, r, '#d6f2ff', 10);
  for (let i = 0; i < 3; i++) { const a = f * 0.55 + i * 2.094;
    p.ell(cx + r * 0.5 * Math.cos(a), cy + r * 0.5 * Math.sin(a), r * 0.42, r * 0.26, '#7ec8f7', 7); }
  p.ell(cx, cy, r * 0.22, r * 0.22, '#e8641e', 8);
  for (let i = 0; i < 3; i++) { const rr = r + 26 + i * 30 + 6 * Math.sin(f * 0.4 - i);
    p.line([[cx + rr * 0.55, cy - rr * 0.6], [cx + rr * 0.85, cy], [cx + rr * 0.55, cy + rr * 0.6]], '#9fd8ff', 8, false); }
};
// --- Scene per beat (full-frame ruangan, bukan panel) ---
const sceneHook = (f) => (p) => {          // ECU kasur gelap, hook diegetik di dinding
  roomWall(p, f, false);
  txt(p, 'NAPAS DI SEBELAHMU?!', 300, 420, 56, '#ffe98a');
  txt(p, 'KAMAR KOSONG!', 300, 492, 50, '#ff8fa3');
  bed(p, f, 600, true);
};
const sceneBangun = (f) => (p) => {        // OTS: kasur ditinggal, bantal kosong tetap berdenyut
  roomWall(p, f, false);
  clock(p, 300, 430, 62, f);
  bed(p, f, 640, false);
  // jejak kaki di lantai menuju saklar
  for (let i = 0; i < 4; i++) p.ell(150 + i * 95, 945 - (i % 2) * 22, 20, 11, '#4a3a66', 5);
};
const sceneLampu = (f) => (p) => {         // wide: lampu menyala, kamar terbukti kosong
  const lit = f > 245;
  roomWall(p, f, lit);
  if (lit) { p.ell(300, 120, 46, 30, '#ffe98a', 8);        // lampu plafon menyala
    p.poly([[255, 140], [345, 140], [470, 640], [130, 640]], '#ffe98a', 4); }
  // kalender dinding dengan sticky angka tes (objek, bukan slide)
  rect(p, 70, 360, 300, 210, '#fff3d6', 9);
  const opts = [['0', '#39c98a'], ['1', '#ffd93d'], ['3+', '#ff8fa3']];
  opts.forEach(([n, col], i) => { const x = 120 + i * 100, bob = Math.sin(f * 0.16 + i * 2) * 5;
    rect(p, x - 38, 400 + bob, 76, 96, col, 7); txt(p, n, x, 448 + bob, 52, '#160f24', 70); });
  txt(p, 'MALAM INI?', 220, 540, 34, '#160f24', 260);
  bed(p, f, 660, false);                                   // kasur kosong dua sisi
};
const sceneTransisi = (f) => (p) => {      // POV hipnagogik: kamar berkabut, dinding meleleh
  roomWall(p, f, false);
  clock(p, 150, 420, 70, f);
  // kabut transisi bergeser + bayangan napas di dinding
  for (let i = 0; i < 5; i++) {
    const fx = 90 + i * 115 + 26 * Math.sin(f * 0.05 + i * 1.7), fy = 520 + (i % 3) * 90;
    p.ell(fx, fy, 105, 42, i % 2 ? '#3a3f7a' : '#4a4f8a', 5);
  }
  breath(p, 440, 470, f, '#ff8fa3', 1.25);
  txt(p, 'hhh…', 440, 372 + 5 * Math.sin(f * 0.2), 44, '#ff8fa3', 180);
  // garis dinding meleleh
  for (let i = 0; i < 4; i++) p.line([[80 + i * 150, 330], [95 + i * 150 + 14 * Math.sin(f * 0.08 + i), 470], [75 + i * 150, 610]], '#3a3f7a', 12, false);
  bed(p, f, 700, false);
};
const sceneKipas = (f) => (p) => {         // insert kipas + keran wastafel menetes
  roomWall(p, f, false);
  fan(p, 205, 470, 128, f);
  // wastafel + keran + tetes air samar
  rect(p, 400, 640, 170, 60, '#cfd6ff', 9);
  p.line([[485, 640], [485, 560], [440, 560]], '#9aa6c8', 16, false);
  const drop = ((f % 36) / 36);
  p.ell(440, 575 + drop * 58, 9, 13, '#9fd8ff', 6);
  for (let i = 0; i < 2; i++) p.ell(440, 648, 16 + i * 22 + 4 * Math.sin(f * 0.3 - i), 7, '#9fd8ff', 5);
  // dengung kipas + tetes air menyatu jadi pola napas di tengah
  breath(p, 355, 430, f, '#ff8fa3', 0.9);
  txt(p, 'hhh…', 355, 345 + 4 * Math.sin(f * 0.22), 40, '#ff8fa3', 170);
  bed(p, f, 800, false);
};
const sceneWaspada = (f) => (p) => {       // pintu gelap setengah terbuka, bayangan, mata lelah
  roomWall(p, f, false);
  // pintu kamar gelap menganga
  rect(p, 360, 300, 190, 430, '#0f1430', 12);
  p.poly([[360, 300], [300, 345], [300, 700], [360, 730]], '#5e3d8a', 9);
  p.ell(338, 520, 11, 11, '#ffd93d', 6);
  // bayangan samar di celah pintu (tebakan otak lelah, bukan sosok nyata)
  const sway = 8 * Math.sin(f * 0.14);
  p.ell(462 + sway, 470, 44, 92, '#1c2450', 6);
  breath(p, 462 + sway, 430, f, '#9fd8ff', 0.8);
  clock(p, 150, 430, 64, f);
  // kantong mata lelah sebagai objek cerita: bantal + kopi dingin di lantai
  rect(p, 60, 800, 90, 70, '#ffffff', 8);
  p.ell(215, 845, 34, 26, '#8a5a34', 8); p.ell(215, 838, 26, 16, '#4a2e1a', 6);
  bed(p, f, 820, false);
};
const sceneKirim = (f) => (p) => {         // HP di tangan, chat ke teman kos, kamar sebelah menyala
  roomWall(p, f, false);
  // jendela kamar sebelah di seberang: lampu menyala, siluet teman kos
  rect(p, 392, 360, 168, 210, '#ffe9b8', 10);
  p.ell(476, 445, 34, 38, '#8a5a34', 7);
  p.poly([[430, 570], [522, 570], [505, 492], [447, 492]], '#2a6ea8', 7);
  // HP besar foreground dengan gelembung chat terkirim
  const bob = 5 * Math.sin(f * 0.18);
  rect(p, 92, 400 + bob, 230, 400, '#160f24', 12);
  rect(p, 108, 420 + bob, 198, 340, '#d6f2ff', 7);
  rect(p, 128, 452 + bob, 158, 74, '#39c98a', 7);
  breath(p, 207, 500 + bob, f, '#160f24', 0.55);
  txt(p, 'hhh…', 207, 468 + bob, 34, '#160f24', 140);
  rect(p, 128, 552 + bob, 120, 52, '#ffffff', 7);
  txt(p, 'denger ga?', 188, 578 + bob, 27, '#160f24', 112);
  for (let i = 0; i < 3; i++) p.ell(150 + i * 34, 700 + bob, 11, 11, '#9aa6c8', 5);
  bed(p, f, 820, false);
};
const sceneLoop = (f) => (p) => {          // kembali ke kasur; gigi mimpi sekilas di kabut
  if (f >= 948) return sceneHook(f - 948)(p);
  roomWall(p, f, false);
  clock(p, 300, 400, 58, f);
  // gigi copot melayang dalam kabut mimpi (cliffhanger besok, 1 beat)
  const drop = ((f - 790) % 60) / 60, gy = 470 + drop * 120, gx = 430 + 22 * Math.sin(f * 0.25);
  p.ell(gx, gy, 46, 40, '#ffffff', 10);
  p.poly([[gx - 38, gy + 26], [gx - 10, gy + 26], [gx - 24, gy + 78]], '#ffffff', 8);
  p.poly([[gx + 10, gy + 26], [gx + 38, gy + 26], [gx + 24, gy + 78]], '#ffffff', 8);
  p.ell(gx - 16, gy - 9, 7, 10, '#160f24', 5); p.ell(gx + 16, gy - 9, 7, 10, '#160f24', 5);
  txt(p, 'BESOK: GIGIMU COPOT', 300, 330, 38, '#9fd8ff', 460);
  bed(p, f, 640, f > 900);
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  // Scene full-frame di belakang hero (bukan panel kecil di samping guru):
  // bidang diperbesar dan digeser menutupi latar, hero beraksi di depannya.
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, [-22.9, DECK + 0.55, 0.18], 2.05, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('scene-kasur-ecu', sceneHook(f))];
    case 'bangun': return [P('scene-ots-bantal', sceneBangun(f))];
    case 'lampu': return [P('scene-wide-lampu', sceneLampu(f))];
    case 'transisi': return [P('scene-pov-kabut', sceneTransisi(f))];
    case 'kipas': return [P('scene-insert-kipas', sceneKipas(f))];
    case 'waspada': return [P('scene-pintu-gelap', sceneWaspada(f))];
    case 'kirim': return [P('scene-hp-teman-kos', sceneKirim(f))];
    case 'loop': return [P('scene-loop-kasur', sceneLoop(f))];
    default: return [];
  }
};
