// FYI sore 23 Des 2026 — Horor Tubuh #4: bayanganmu bergerak sendiri.
// Perbaikan QC rev3 81 (22 Des): sosok bayangan UTUH di dalam panel gelap
// (tidak crop tepi), beat gelap/mata/pareidolia/lelah divisualkan, hero
// besar di payoff alarm, loop kembali ke komposisi hook.
// Custom story riyenz30 stickman kit. VO Ardi terolah 38.44 s, 24 fps.
// TOTAL 960 frame; audio -shortest memotong di 38.44 s (frame ~922),
// loop visual sudah kembali ke hook sejak frame 880.
export const FPS = 24, TOTAL = 960, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 89, light: 'night' },
  { id: 'tes', a: 90, b: 254, light: 'night' },
  { id: 'mata', a: 255, b: 391, light: 'night' },
  { id: 'pareidolia', a: 392, b: 537, light: 'night' },
  { id: 'lelah', a: 538, b: 615, light: 'night' },
  { id: 'alarm', a: 616, b: 712, light: 'night' },
  { id: 'kirim', a: 713, b: 811, light: 'night' },
  { id: 'besok', a: 812, b: 959, light: 'night' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  night: { az: 8, el: 9, sky: '#3a3a6e', ground: '#2e2438', hemi: 0.55, sun: '#9ab8ff', sunI: 0.95, fog: '#4a4478', fogNear: 60, fogFar: 760,
    skyTop: '#141433', skyHor: '#5a4a8c', sunDisc: '#e8ecff', sunSize: 0.0035, sat: 1.05, gain: '#e8ecff', waterDeep: '#1c2a4e', waterShal: '#4a5a8c',
    glint: '#c8d4ff', vig: 0.42, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const HERO = [-21.5, DECK, -0.38];
const CAM = (a, b) => [ { f: a, pos: [-16.6, 7.7, 0.15], look: [-21.3, 7.2, 0.05], fov: 43 },
                        { f: b, pos: [-17.0, 7.65, 0.10], look: [-21.3, 7.2, 0.05], fov: 41 } ];
const CAMS = { hook: CAM(0, 89), tes: CAM(90, 254), mata: CAM(255, 391), pareidolia: CAM(392, 537),
               lelah: CAM(538, 615), alarm: CAM(616, 712), kirim: CAM(713, 811), besok: CAM(812, 959) };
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
  const tint = '#dfe6ff';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); break;
    case 'tes': hero({ expr: 'neutral', L: 'point', R: 'cheek', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'mata': hero({ expr: 'neutral', L: 'point', R: 'cheek', look: 0.4, headTilt: 5 }); break;
    case 'pareidolia': hero({ expr: 'shock', L: 'point', R: 'cheek', look: 0.3, headTilt: q(3 * Math.sin(f * 0.28), 1) }); break;
    case 'lelah': hero({ expr: 'neutral', L: 'belly', R: 'cheek', look: 0.2, headTilt: 8 }); break;
    case 'alarm': hero({ expr: 'shock', L: 'point', R: 'wave', bob: q(Math.abs(Math.sin(f * 0.3)) * 0.02, 3) }); break;
    case 'kirim': hero({ expr: 'smile', L: 'point', R: 'wave', look: 0.2 }); break;
    case 'besok': hero(f >= 880
      ? { expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }
      : { expr: 'neutral', L: 'point', R: 'cheek', look: 0.3 }); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const txt = (p, t, x, y, size, col = '#ffffff') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#0a0618'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
// Panel canvas 600x1000, panel w=440 centered x=300 -> x 80..520, y 190..810.
// Semua sosok/teks UTUH di dalam panel (margin >= 30px dari tepi panel).
const panel = (p, x, y, w, h, fill = '#0d0d2b') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
const moonStars = (p, f) => {
  p.ell(140, 648, 30, 30, '#e8ecff', 10);
  p.ell(128, 638, 26, 26, '#0d0d2b', 8);
  for (let i = 0; i < 14; i++) {
    const sx = 115 + (i * 67) % 370, sy = 225 + (i * 43) % 130;
    const tw = 3 + 2 * Math.sin(f * 0.2 + i * 1.7);
    p.ell(sx, sy, tw, tw, '#ffe98a', 4);
  }
};
// Sosok bayangan utuh: kepala, badan, 2 lengan, 2 kaki + telapak, di dalam panel.
const shadowFigure = (p, cx, baseY, s, sway, armRaise, alphaCol = '#05050f') => {
  const hx = cx + sway;
  p.ell(hx, baseY - 300 * s, 52 * s, 58 * s, alphaCol, 12);               // kepala
  p.poly([[hx-58*s, baseY-235*s],[hx+58*s, baseY-235*s],[hx+44*s, baseY-95*s],[hx-44*s, baseY-95*s]], alphaCol, 12); // badan
  p.line([[hx-52*s, baseY-220*s],[hx-98*s, baseY-(95+85*armRaise)*s]], alphaCol, 26*s, false); // lengan kiri
  p.line([[hx+52*s, baseY-220*s],[hx+98*s, baseY-(95+85*armRaise)*s]], alphaCol, 26*s, false); // lengan kanan
  p.line([[hx-26*s, baseY-95*s],[hx-34*s, baseY]], alphaCol, 30*s, false); // kaki kiri
  p.line([[hx+26*s, baseY-95*s],[hx+34*s, baseY]], alphaCol, 30*s, false); // kaki kanan
  p.ell(hx-18*s, baseY-305*s, 7*s, 10*s, '#ff5c7a', 4);                    // mata kiri menyala
  p.ell(hx+18*s, baseY-305*s, 7*s, 10*s, '#ff5c7a', 4);                    // mata kanan
};
const drawHook = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#0d0d2b');
  moonStars(p, f);
  // lantai kamar gelap + garis dinding
  p.poly([[80,720],[520,720],[520,810],[80,810]], '#1a1433', 8);
  const sway = 26 * Math.sin(f * 0.11);
  const arm = 0.5 + 0.5 * Math.sin(f * 0.09);
  shadowFigure(p, 300, 732, 1.18, sway, arm);
  txt(p, 'BERGERAK', 300, 258, 56, '#ffe98a');
  const s = 1 + 0.05 * Math.sin(f * 0.3);
  txt(p, 'SENDIRI?!', 300, 782, 54 * s, '#ff5c7a');
};
const drawTes = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#0d0d2b');
  txt(p, 'KAMU MANA?', 300, 255, 52, '#ffe98a');
  const bob1 = Math.sin(f * 0.16) * 8, bob2 = Math.sin(f * 0.16 + 2) * 8;
  panel(p, 205, 470 + bob1, 165, 240, '#ff5c7a');
  txt(p, 'A', 205, 410 + bob1, 80, '#160f24');
  txt(p, 'MENOLEH', 205, 505 + bob1, 21, '#ffffff');
  panel(p, 395, 470 + bob2, 165, 240, '#39ff9a');
  txt(p, 'B', 395, 410 + bob2, 80, '#160f24');
  txt(p, 'PURA-PURA', 395, 505 + bob2, 19, '#ffffff');
  txt(p, 'TULIS A / B', 300, 700, 52, '#ffffff');
};
const drawMata = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#0d1b3d');
  txt(p, 'TEPI MATA', 300, 252, 52, '#7df9ff');
  // mata besar: putih, iris, pupil yang melirik ke tepi
  p.ell(300, 460, 165, 105, '#ffffff', 14);
  const look = 55 * Math.sin(f * 0.07);
  p.ell(300 + look, 460, 62, 62, '#3a6ea8', 12);
  p.ell(300 + look, 460, 30, 30, '#0a0618', 10);
  p.ell(300 + look - 12, 438, 10, 10, '#ffffff', 4);
  // sel batang di tepi: titik-titik menyala mengelilingi mata
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2;
    const rx = 300 + Math.cos(ang) * 185, ry = 460 + Math.sin(ang) * 128;
    const tw = 6 + 4 * Math.sin(f * 0.25 + i * 1.3);
    p.ell(rx, ry, tw, tw, '#ffe98a', 4);
  }
  txt(p, 'SEL BATANG', 300, 655, 50, '#ffe98a');
  txt(p, 'PEKA GERAKAN', 300, 725, 40, '#ffffff');
  txt(p, 'GAMBAR KASAR', 300, 782, 36, '#ff8fa3');
};
const drawPareidolia = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#0d0d2b');
  moonStars(p, f);
  p.poly([[80,720],[520,720],[520,810],[80,810]], '#1a1433', 8);
  // bayangan samar (abu) berubah jadi sosok (hitam) — pareidolia
  const t = ramp(f, 430, 500);
  const sway = 18 * Math.sin(f * 0.1);
  shadowFigure(p, 300, 732, 1.12, sway, 0.4, t > 0.5 ? '#05050f' : '#3d3d5e');
  if (f < 492) txt(p, 'BAYANGAN SAMAR', 300, 258, 40, '#9ab8ff');
  else txt(p, 'PAREIDOLIA', 300, 258, 54, '#ffe98a');
  txt(p, 'OTAK MENGISI', 300, 782, 44, '#ffffff');
};
const drawLelah = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#141433');
  txt(p, 'MAKIN LELAH', 300, 252, 50, '#ffe98a');
  // bulan + jam malam + Zzz
  p.ell(205, 420, 70, 70, '#e8ecff', 12);
  p.ell(178, 398, 62, 62, '#141433', 10);
  const zz = 1 + 0.08 * Math.sin(f * 0.18);
  txt(p, 'Z', 368, 448, 60 * zz, '#7df9ff');
  txt(p, 'Z', 414, 392, 42 * zz, '#7df9ff');
  txt(p, 'Z', 448, 348, 30 * zz, '#7df9ff');
  shadowFigure(p, 300, 740, 0.72, 20 * Math.sin(f * 0.13), 0.7);
  txt(p, 'TEBAKAN MAKIN LIAR', 300, 782, 29, '#ff8fa3');
};
const drawAlarm = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#2b0d1e');
  txt(p, 'BUKAN', 300, 238, 44, '#ffffff');
  txt(p, 'BAYANGANNYA', 300, 292, 44, '#ffffff');
  // lonceng alarm besar bergetar
  const shake = 8 * Math.sin(f * 0.9);
  p.ell(300 + shake, 470, 120, 120, '#ffe98a', 14);
  p.ell(300 + shake, 470, 88, 88, '#ffb46c', 10);
  txt(p, '!', 300 + shake, 470, 120, '#e83a4f');
  for (let i = 0; i < 6; i++) {
    const ang = -0.9 + i * 0.36;
    const r1 = 145, r2 = 175 + 10 * Math.sin(f * 0.9 + i);
    p.line([[300 + Math.cos(ang) * r1, 470 + Math.sin(ang) * r1],
            [300 + Math.cos(ang) * r2, 470 + Math.sin(ang) * r2]], '#ff5c7a', 12, false);
  }
  txt(p, 'ALARM BAHAYAMU', 300, 685, 34, '#ffe98a');
  txt(p, 'TERLALU SENSITIF', 300, 752, 34, '#ff5c7a');
};
const drawKirim = (f) => (p) => {
  panel(p, 300, 500, 440, 620, '#0d1b3d');
  moonStars(p, f);
  txt(p, 'TEMAN KOSMU', 300, 258, 48, '#ffe98a');
  // pintu kamar mandi tengah malam, sosok kecil utuh di depan pintu
  panel(p, 300, 520, 210, 340, '#3a2a5e');
  p.ell(372, 530, 12, 12, '#ffe98a', 6);
  shadowFigure(p, 300, 695, 0.62, 10 * Math.sin(f * 0.12), 0.3);
  txt(p, 'TES DIA', 300, 745, 52, '#39ff9a');
  txt(p, 'MALAM INI', 300, 800, 36, '#ffffff');
};
const drawBesok = (f) => (p) => {
  if (f >= 880) return drawHook(f - 880)(p);
  panel(p, 300, 500, 440, 620, '#0d0d2b');
  moonStars(p, f);
  txt(p, 'BESOK #5', 300, 258, 56, '#ffe98a');
  // gelombang suara napas di kamar kosong
  for (let i = 0; i < 4; i++) {
    const r = 45 + i * 42 + 8 * Math.sin(f * 0.22 - i);
    p.ell(300, 480, r, r * 0.72, i % 2 ? '#1c2a4e' : '#24365e', 8);
  }
  txt(p, 'NAPAS', 300, 480, 52, '#7df9ff');
  txt(p, 'DI SEBELAHMU', 300, 700, 44, '#ffffff');
  txt(p, 'KAMAR KOSONG', 300, 765, 40, '#ff8fa3');
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw) => FX(`${name}-${bucket}`, draw, [-22.5, DECK + 0.08, 0.50], 1.22, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('shadow-hook', drawHook(f))];
    case 'tes': return [P('tes-ab', drawTes(f))];
    case 'mata': return [P('eye-rods', drawMata(f))];
    case 'pareidolia': return [P('pareidolia', drawPareidolia(f))];
    case 'lelah': return [P('tired', drawLelah(f))];
    case 'alarm': return [P('alarm', drawAlarm(f))];
    case 'kirim': return [P('share-kos', drawKirim(f))];
    case 'besok': return [P('besok-loop', drawBesok(f))];
    default: return [];
  }
};
