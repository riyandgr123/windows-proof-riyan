// Stage episode 06 "Semua Orang Wajib Jalan di Garis Putih…
// Kecuali Aku" (Raka). MEKANIK GARIS: garis putih tebal pipih
// di tanah (set.tsx, LINE_X per beat, lebar 0,62, tepi merah).
// Semua warga berjalan DI ATAS garis: x persis LINE_X, kaki
// menapak permukaan garis (baseY=0,09 = tebal garis), bayangan
// kontak di atas garis. Hero Raka SELALU di luar garis di
// rumput/aspal (baseY=0, menapak, bayangan menempel) — tidak
// pernah melayang/melompat. Walk = fase langkah dari jarak
// nyata tempuh (phase = dist/stepLen).
// TANPA balon kata, TANPA mulut overlay (veto ep03). Meraih/
// mendorong = lengan ASLI kit (arms.flex), tanpa lengan/kaki
// prop (veto ep04/05). Bola merah selalu menapak tanah
// (pusat y = jari-jari) + bayangan kontak (props.tsx).
// Anti-tabrakan: jarak cast >= 0,8 saat z bersilangan.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; hopPhase?: number;
  // Lengan ASLI kit (rotasi bahu): flex=ayun depan, abd=samping, elbow=siku.
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean;
  onLine?: boolean;   // warga: kaki di atas garis putih
  wobble?: boolean;   // hero beat 8: oleng mau jatuh di tepi garis
  pushBall?: boolean; // hero beat 18: mendorong bola ke garis
};
// Posisi x garis putih per beat (set.tsx menggambar persis di sini).
export const LINE_X: Record<number, number> = {
  1: 0.65, 2: 0.65, 3: 0.55, 4: 0.5, 5: 0.55, 6: 0.6, 7: 0.65,
  8: 0.7, 9: 0.65, 10: 0.75, 11: 0.65, 12: 0.7, 13: 0.75,
  14: 0.75, 15: 0.75, 16: 0.75, 17: 0.75, 18: 0.7, 19: 0.7, 20: -0.85,
};
export const LINE_W = 0.62;      // lebar garis putih
export const LINE_TOP = 0.09;    // tebal garis = baseY warga
const c = (who: string, x: number, z: number, expr: string, speed = 0.42, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });
// Warga di atas garis beat tertentu (x = LINE_X, baseY = LINE_TOP).
const w = (beat: number, who: string, z: number, expr: string, speed = 0.42, extra: Partial<Cast> = {}): Cast =>
  c(who, LINE_X[beat], z, expr, speed, { onLine: true, baseY: LINE_TOP, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: garis raksasa + warga berbaris DI ATAS garis berjalan,
  // hero besar di rumput luar garis melambai
  1: [c('kid', -0.78, -0.3, 'wow', 0.36, { lookAmp: 0.5, wave: 0.55 }),
    w(1, 'leo', -0.85, 'grin', 0.44),
    w(1, 'maya', -1.95, 'smile', 0.44),
    w(1, 'sam', -3.05, 'grin', 0.44)],
  // 2 harga: petugas DI garis meniup peluit, sepatu hero klakson
  2: [w(2, 'dad', -1.5, 'angry', 0.1, { arms: { flex: 1.85, abd: 0.05, elbow: 0.35 } }),
    c('kid', -0.72, -0.55, 'worried', 0.3, { lookAmp: 0.8, tremble: true }),
    w(2, 'leo', -3.6, 'smile', 0.2)],
  // 3 antre roti berbaris lurus di garis, hero jalan di rumput
  3: [w(3, 'leo', -1.15, 'smile', 0.09),
    w(3, 'maya', -2.05, 'grin', 0.09),
    w(3, 'sam', -2.95, 'smile', 0.09),
    c('kid', -0.85, -0.7, 'wow', 0.38, { lookAmp: 0.7 })],
  // 4 tukang roti DI garis memegang nampan roti dua tangan asli
  // revisi2: leo lebih dekat/besar, maya jauh latar lambat agar
  // kepala/torso maya tidak terbaca sebagai tukang roti di
  // belakang nampan; tangan flex 0,55 di tepi bawah nampan kecil
  4: [w(4, 'leo', -1.05, 'grin', 0.22, { arms: { flex: 0.55, abd: 0.02, elbow: 0.1 } }),
    c('kid', -0.82, -0.75, 'wow', 0.36, { lookAmp: 0.75 }),
    w(4, 'maya', -3.4, 'smile', 0.18)],
  // 5 nenek pelan DI garis, tongkat mengetuk garis (props)
  5: [w(5, 'mom', -1.75, 'grin', 0.26, { arms: { flex: 0.85, abd: 0.1, elbow: 0.2 } }),
    c('kid', -0.8, -0.8, 'wow', 0.36, { lookAmp: 0.85 }),
    w(5, 'sam', -3.0, 'smile', 0.42)],
  // 6 polisi DI garis mengatur kendaraan (mobil terlihat props)
  6: [w(6, 'dad', -1.85, 'grin', 0.12, { wave: 0.95 }),
    c('kid', -0.95, -0.65, 'wow', 0.34, { lookAmp: 0.8 }),
    w(6, 'leo', -3.9, 'smile', 0.18)],
  // 7 papan aturan JANGAN KELUAR GARIS PUTIH
  7: [c('kid', -0.68, -0.7, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    w(7, 'leo', -1.6, 'grin', 0.44),
    w(7, 'maya', -2.7, 'smile', 0.44)],
  // 8 hero oleng mau jatuh di tepi garis, warga di garis menatap
  8: [c('kid', -0.05, -0.85, 'sad', 0.22, { wobble: true, lookAmp: 0.9,
      arms: { flex: 0.25, abd: 1.15, elbow: 0.1 } }),
    w(8, 'leo', -1.9, 'wow', 0.3),
    w(8, 'maya', -3.0, 'wow', 0.3)],
  // 9 sekolah: teman berbaris di garis menertawakan hero bebas
  9: [w(9, 'leo', -1.35, 'laugh', 0.12, { wave: 0.8 }),
    w(9, 'maya', -2.25, 'laugh', 0.12, { wave: 0.8 }),
    w(9, 'nina', -3.15, 'grin', 0.12, { wave: 0.6 }),
    c('kid', -0.78, -0.35, 'sad', 0.3, { lookAmp: 0.9 })],
  // 10 ibu kalimat tanaman, senja teras: ibu di garis teras,
  // hero di rumput mendengarkan
  10: [w(10, 'mom', -1.25, 'smile', 0.1, { wave: 0.45 }),
    c('kid', -0.62, -0.7, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: bola merah raksasa menggelinding DI garis,
  // petugas di garis mendorong dari belakang (props ballAt)
  11: [c('kid', -0.88, -0.55, 'wow', 0.36, { lookAmp: 0.9 }),
    w(11, 'maya', -1.0, 'grin', 0.26, { wave: 0.7 }),
    w(11, 'dad', -3.58, 'grin', 0.22, { arms: { flex: 1.15, abd: 0.05, elbow: 0.1 } })],
  // 12 bola menggelinding keluar garis ke tengah rumput (props)
  12: [c('kid', 0.0, -0.55, 'wow', 0.24, { lookAmp: 0.9 }),
    w(12, 'dad', -1.55, 'scared', 0.08, { tremble: true, ry: -0.6, pitch: 0.25,
      arms: { flex: 1.45, abd: 0.08, elbow: 0.08 } }),
    w(12, 'leo', -2.95, 'scared', 0.16)],
  // 13 warga berbaris di garis hanya menatap bola di rumput
  13: [w(13, 'leo', -1.25, 'scared', 0.14, { arms: { flex: 1.2, abd: 0.15, elbow: 0.1 }, pitch: 0.22 }),
    w(13, 'maya', -2.15, 'scared', 0.14, { arms: { flex: 1.2, abd: 0.15, elbow: 0.1 }, pitch: 0.22 }),
    w(13, 'sam', -3.05, 'worried', 0.14, { arms: { flex: 1.1, abd: 0.15, elbow: 0.1 }, pitch: 0.2 }),
    c('kid', 0.0, -0.55, 'worried', 0.14, { lookAmp: 0.9 })],
  // 14 petugas mengulurkan tangan asli dari garis, tak sampai
  // revisi2: hero KELUAR foreground (kecil latar kanan rumput,
  // tidak menutupi petugas); petugas PROFIL ry -1,58 menghadap
  // bola, badan miring roll 0,16 ke bola, pitch kecil agar wajah
  // bebas brim, kedua lengan asli flex 1,5 terentang ke bola
  14: [w(14, 'dad', -1.95, 'angry', 0.08, { ry: -1.58, pitch: 0.05, roll: 0.16, tremble: true,
      arms: { flex: 1.5, abd: 0.03, elbow: 0.05 } }),
    c('kid', 1.35, -4.7, 'worried', 0.1, { lookAmp: 0.85 }),
    w(14, 'leo', -3.6, 'scared', 0.14)],
  // 15 rantai warga: berbaris di garis, badan miring ke bola,
  // tangan asli terentang berpegangan, tetap tak sampai
  // revisi2: rantai DIAGONAL bercelah jarak antar badan 0,60
  // dari anchor sam DI GARIS (0,75,-4,45) menjulur ke bola
  // (-1,25,-2,05), arah (-0,66,0,75) ry -0,72; tangan flex 0,95
  // memegang badan warga depannya, ujung nina flex 1,5
  // terentang ke bola bercelah; hero keluar foreground latar
  // kanan kecil tidak menutupi rantai
  15: [w(15, 'sam', -4.45, 'worried', 0.03, { ry: -0.72, pitch: 0.08, roll: 0.1,
      arms: { flex: 0.95, abd: 0.05, elbow: 0.08 } }),
    c('maya', 0.35, -4.0, 'scared', 0.03, { ry: -0.72, pitch: 0.08, roll: 0.1,
      arms: { flex: 0.95, abd: 0.05, elbow: 0.08 } }),
    c('leo', -0.04, -3.55, 'scared', 0.03, { ry: -0.72, pitch: 0.08, roll: 0.1,
      arms: { flex: 0.95, abd: 0.05, elbow: 0.08 } }),
    c('nina', -0.44, -3.1, 'scared', 0.03, { ry: -0.72, pitch: 0.08, roll: 0.1,
      arms: { flex: 1.5, abd: 0.03, elbow: 0.05 } }),
    c('kid', 1.45, -4.9, 'worried', 0.1, { lookAmp: 0.9 })],
  // 16 festival berhenti: semua di garis sedih menatap bola
  16: [w(16, 'dad', -1.5, 'sad', 0.12, { arms: { flex: 0.7, abd: 0.2, elbow: 0.2 } }),
    w(16, 'maya', -2.6, 'sad', 0.12),
    c('kid', -0.05, -0.5, 'sad', 0.2, { lookAmp: 0.9 })],
  // 17 hero sadar: hanya dia yang boleh jalan bebas
  17: [c('kid', -0.3, -0.7, 'wow', 0.24, { lookAmp: 0.95, pitch: 0.14,
      arms: { flex: 0.95, abd: 0.12, elbow: 0.08 } }),
    w(17, 'leo', -1.9, 'scared', 0.15),
    w(17, 'maya', -2.95, 'worried', 0.15)],
  // 18 KLIMAKS: hero jalan di rumput mendorong bola merah
  // kembali ke garis (posisi dari ballAt, tangan asli menyentuh)
  // revisi2: staging PROFIL samping tegas: hero UTUH di kiri
  // bola (offset x-0,93, z sama), ry 1,57 profil menghadap
  // bola, roll -0,12 miring mendorong, kedua tangan asli
  // flex 1,2 menempel permukaan bola r0,6 (simulasi kontak)
  18: [c('kid', -2.17, -2.05, 'grin', 0.4, { pushBall: true, ry: 1.57, pitch: 0, roll: -0.12,
      arms: { flex: 1.2, abd: 0.02, elbow: 0.05 }, lookAmp: 0.3 }),
    w(18, 'leo', -5.6, 'wow', 0.08, { wave: 0.7 }),
    w(18, 'maya', -6.5, 'wow', 0.08, { wave: 0.7 })],
  // 19 bola sampai di garis, semua bersorak, papan kecuali Raka
  19: [c('kid', -0.62, -0.7, 'grin', 0.36, { wave: 0.85, lookAmp: 0.5 }),
    w(19, 'leo', -1.5, 'grin', 0.3, { wave: 0.8 }),
    w(19, 'maya', -2.75, 'smile', 0.3, { wave: 0.8 })],
  // 20 dua kubu: kiri warga di garis, kanan hero bebas di rumput
  20: [w(20, 'leo', -1.45, 'grin', 0.3, { wave: 0.7 }),
    w(20, 'sam', -2.6, 'smile', 0.3, { wave: 0.7 }),
    c('kid', 0.72, -0.85, 'grin', 0.38, { wave: 0.85 }),
    c('nina', 1.3, -2.15, 'smile', 0.3, { wave: 0.7 })],
};
const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Bola merah raksasa: SELALU menapak tanah (y = r), bayangan
// kontak di props. Jalur: 11 di garis -> 12 menggelinding ke
// rumput -> 13-17 diam di rumput -> 18 didorong hero kembali
// ke tepi garis -> 19 di garis -> 20 di rumput kubu bebas.
export const BALL_R = 0.68;
export const BALL_R18 = 0.6; // revisi2: bola beat 18 lebih kecil agar hero utuh + dua tangan menempel terbaca profil
export const ballAt = (shot: number, t: number): { p: [number, number, number]; roll: number } => {
  switch (shot) {
    case 11: { const z = -2.62 + t * 0.22; return { p: [LINE_X[11], LINE_TOP + BALL_R, z], roll: t * 0.22 / BALL_R }; }
    case 12: { const k = smooth((t - 0.5) / 2.2);
      return { p: [lerp(0.7, -1.25, k), lerp(LINE_TOP + BALL_R, BALL_R, k), lerp(-1.82, -2.05, k)],
        roll: k * 1.95 / BALL_R }; }
    case 18: { const k = smooth((t - 0.4) / 2.6);
      return { p: [lerp(-1.25, 0.05, k), BALL_R18, lerp(-2.05, -1.55, k)],
        roll: 2.3 + k * 1.39 / BALL_R18 }; }
    case 19: return { p: [LINE_X[19], LINE_TOP + BALL_R, -3.65], roll: 4.1 };
    case 20: return { p: [1.42, 0.55, -3.15], roll: 4.1 };
    default: return { p: [-1.25, BALL_R, -2.05], roll: 2.3 }; // 13-17 rumput jauh dari garis
  }
};

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number; onLine: boolean;
  arms?: { flex: number; abd: number; elbow: number };
  pitch: number; roll: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0, shot = 1): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const baseY = cast.baseY ?? 0;
  const kneel = cast.kneel ?? 0;
  // Posisi: warga x tetap persis di garis; hero bebas di luar garis.
  let px = cast.p[0] + vx * tMove;
  let pz = cast.p[2] + cast.speed * tMove;
  let dist = v * tMove;
  if (cast.pushBall) {
    // Hero PROFIL di kiri bola persis segaris sumbu x (x-0,93,
    // z sama dengan bola), kamera tegak lurus garis hero-bola;
    // kedua tangan asli flex 1,2 + roll -0,12 menempel
    // permukaan bola r=0,6 (jarak tangan-pusat ~= 0,6, simulasi
    // dimensi kit kid bahu 0,84 lengan 0,5 xo 0,46).
    const b = ballAt(18, t).p;
    px = b[0] - 0.93; pz = b[2];
    const k = clamp01((t - 0.4) / 2.6);
    dist = 0.4 * Math.min(t, 0.4) + k * Math.hypot(1.3, 0.5);
  }
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const stride = kneel ? 0.4
    : (dist > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const arms = cast.arms
    ? { ...cast.arms, flex: cast.arms.flex + Math.sin(t * 2.4 + seed * 2.0) * 0.05 }
    : undefined;
  const wobbleRoll = cast.wobble ? Math.sin(t * 3.4) * 0.15 : 0;
  return {
    who: cast.who,
    p: [px + swayX + trembleX, baseY, pz],
    ry: cast.ry + (cast.spin ? t * 2.6 : 0)
      + (cast.wobble ? Math.sin(t * 3.4 + 0.6) * 0.18 : 0)
      + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 * (1 - fall) : 0),
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen: STEP_LEN(cast.who),
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall,
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 && !kneel ? 0.05 : 0,
    hover: 0,
    kneel,
    baseY,
    hopH: 0,
    onLine: !!cast.onLine,
    arms,
    pitch: cast.pitch ?? 0,
    roll: (cast.roll ?? 0) + wobbleRoll,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};
