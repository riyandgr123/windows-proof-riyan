// Stage episode 07 "Semua Orang Wajib Jongkok… Kecuali Aku"
// (Raka). MEKANIK JONGKOK: API kit ASLI `sit` 0..1 + `sitFix`
// (roblox.tsx: paha slerp ke depan horizontal, betis turun,
// pinggul turun ke tinggi betis, kaki tetap di lantai) dipakai
// sit=0,92 untuk semua warga + pitch condong 0,16 + lengan asli
// ke arah lutut = jongkok terbaca di still (kepala warga turun
// 0,14-0,26 m terukur dari spec kit, paha horizontal). Hero
// Raka sit=0 SELALU berdiri tegak menapak, kecuali beat 8
// mencoba jongkok sit=0,55 lalu oleng (lutut kram).
// TANPA topi/aksesori kepala, TANPA balon kata/mulut overlay,
// TANPA lengan/kaki prop (veto ep03-06). Meraih bintang =
// lengan ASLI kit; beat 18 tangan hero = IK `hands` kit ke
// permukaan bintang (kontak terukur di simulasi).
// Walk = fase langkah dari jarak nyata (phase=dist/stepLen,
// stepLen per who dari spec kit).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; hopPhase?: number;
  sit?: number;       // jongkok kit: 0,92 warga, 0 hero tegak
  wobble?: boolean;   // hero beat 8: oleng mau terjungkal
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean;
};
export const SIT_WARGA = 0.92;
const c = (who: string, x: number, z: number, expr: string, speed = 0.2, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });
// Warga jongkok: sit kit + condong depan, jalan jongkok pelan.
const j = (who: string, x: number, z: number, expr: string, speed = 0.18, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, speed, { sit: SIT_WARGA, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: hero tegak besar depan, warga jongkok massal belakang
  1: [c('kid', -0.82, -0.35, 'wow', 0.34, { lookAmp: 0.5, wave: 0.55 }),
    j('leo', 0.55, -1.15, 'grin', 0.2),
    j('maya', 1.18, -2.05, 'smile', 0.2),
    j('sam', -0.05, -2.35, 'grin', 0.2),
    j('nina', 0.72, -3.25, 'smile', 0.2)],
  // 2 harga: alarm kota berbunyi, warga jongkok menatap hero tegak
  2: [c('kid', -0.72, -0.55, 'worried', 0.3, { lookAmp: 0.85, tremble: true }),
    j('dad', 0.62, -1.7, 'angry', 0.08, { ry: -0.35, arms: { flex: 0.9, abd: 0.3, elbow: 0.2 } }),
    j('leo', 1.25, -2.9, 'smile', 0.16, { ry: -0.3 }),
    j('maya', -0.15, -3.1, 'wow', 0.16, { ry: 0.25 })],
  // 3 antre roti jongkok berbaris maju selangkah-selangkah
  3: [j('leo', -0.55, -1.35, 'smile', 0.07),
    j('maya', -0.55, -2.3, 'grin', 0.07),
    j('sam', -0.55, -3.25, 'smile', 0.07),
    c('kid', 0.72, -0.8, 'wow', 0.36, { lookAmp: 0.75 })],
  // 4 tukang roti jongkok memegang nampan dua tangan asli (props)
  4: [j('leo', -0.35, -1.25, 'grin', 0.14, { arms: { flex: 0.85, abd: 0.05, elbow: 0.15 } }),
    c('kid', 0.78, -0.75, 'wow', 0.34, { lookAmp: 0.75 }),
    j('maya', 0.95, -3.2, 'smile', 0.16)],
  // 5 nenek jongkok pelan, tongkat mengetuk tanah (props)
  5: [j('mom', -0.45, -1.6, 'grin', 0.12, { arms: { flex: 0.7, abd: 0.12, elbow: 0.2 } }),
    c('kid', 0.75, -0.8, 'wow', 0.34, { lookAmp: 0.85 }),
    j('sam', 0.95, -3.0, 'smile', 0.18)],
  // 6 polisi jongkok mengatur kendaraan, tangan melambai tegas
  6: [j('dad', -0.15, -1.75, 'grin', 0.06, { wave: 0.95 }),
    c('kid', -1.0, -0.65, 'wow', 0.3, { lookAmp: 0.8 }),
    j('leo', 1.05, -3.3, 'smile', 0.16)],
  // 7 papan aturan JANGAN BERDIRI TEGAK
  7: [c('kid', -0.75, -0.7, 'wow', 0.3, { wave: 0.65, lookAmp: 0.6 }),
    j('leo', 0.6, -1.7, 'grin', 0.2),
    j('maya', 1.2, -2.75, 'smile', 0.2)],
  // 8 hero mencoba jongkok: lutut kram, oleng mau terjungkal
  8: [c('kid', -0.35, -0.85, 'sad', 0.1, { sit: 0.55, wobble: true, lookAmp: 0.9,
      arms: { flex: 0.3, abd: 1.1, elbow: 0.1 } }),
    j('leo', 0.85, -1.9, 'wow', 0.1),
    j('maya', -1.05, -2.9, 'wow', 0.1)],
  // 9 sekolah: guru + teman jongkok menertawakan hero tegak
  9: [j('mrsgreen', 0, -3.35, 'neutral', 0.05),
    j('leo', -1.05, -1.8, 'laugh', 0.07, { wave: 0.75 }),
    j('maya', 1.05, -1.8, 'laugh', 0.07, { wave: 0.75 }),
    j('nina', 0.45, -2.7, 'grin', 0.07, { wave: 0.6 }),
    c('kid', -0.25, -0.4, 'sad', 0.3, { lookAmp: 0.9 })],
  // 10 ibu jongkok kalimat tanaman, senja teras
  10: [j('mom', -0.55, -1.35, 'smile', 0.06, { wave: 0.45 }),
    c('kid', 0.55, -0.75, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: bintang emas di gerbang alun-alun (props)
  11: [c('kid', -0.9, -0.6, 'wow', 0.34, { lookAmp: 0.9 }),
    j('maya', 0.95, -1.55, 'grin', 0.18, { wave: 0.7 }),
    j('sam', -0.25, -3.3, 'smile', 0.16),
    j('leo', 1.15, -3.15, 'grin', 0.16)],
  // 12 bintang miring, tali hampir putus (props starAt)
  12: [c('kid', -0.88, -0.6, 'wow', 0.2, { lookAmp: 0.9 }),
    j('dad', 0.75, -1.65, 'scared', 0.05, { tremble: true, pitch: 0.04,
      arms: { flex: 1.5, abd: 0.1, elbow: 0.08 } }),
    j('leo', 1.3, -3.1, 'scared', 0.14)],
  // 13 warga jongkok mengulurkan tangan asli, tak sampai bintang
  13: [j('maya', -0.65, -1.45, 'scared', 0.04, { pitch: 0.02,
      arms: { flex: 2.25, abd: 0.12, elbow: 0.05 } }),
    j('sam', 0.35, -1.6, 'scared', 0.04, { pitch: 0.02,
      arms: { flex: 2.25, abd: 0.12, elbow: 0.05 } }),
    j('nina', 1.2, -2.5, 'worried', 0.04, { pitch: 0.02,
      arms: { flex: 2.1, abd: 0.12, elbow: 0.05 } }),
    c('kid', -1.05, -0.45, 'worried', 0.18, { lookAmp: 0.9 })],
  // 14 polisi jongkok tangan paling tinggi, tetap tak sampai
  14: [j('dad', 1.15, -1.8, 'angry', 0.04, { ry: -0.45, pitch: 0.02, tremble: true,
      arms: { flex: 2.35, abd: 0.08, elbow: 0.05 } }),
    c('kid', -0.95, -0.55, 'worried', 0.18, { lookAmp: 0.85 }),
    j('leo', -0.35, -3.2, 'scared', 0.12, { pitch: 0.02,
      arms: { flex: 2.0, abd: 0.12, elbow: 0.05 } })],
  // 15 nenek + warga jongkok bersama, ujung tangan tetap jauh
  15: [j('mom', -0.85, -1.55, 'scared', 0.04, { pitch: 0.03,
      arms: { flex: 2.2, abd: 0.1, elbow: 0.05 } }),
    j('maya', 0.25, -1.7, 'scared', 0.04, { pitch: 0.02,
      arms: { flex: 2.25, abd: 0.12, elbow: 0.05 } }),
    j('sam', 1.15, -2.6, 'worried', 0.04, { pitch: 0.02,
      arms: { flex: 2.15, abd: 0.12, elbow: 0.05 } }),
    c('kid', 1.05, -0.5, 'worried', 0.16, { lookAmp: 0.9 })],
  // 16 festival berhenti: semua jongkok sedih, bintang miring
  16: [j('dad', 0.7, -1.9, 'sad', 0.05, { arms: { flex: 0.5, abd: 0.25, elbow: 0.25 } }),
    j('maya', -0.55, -2.2, 'sad', 0.05),
    c('kid', -0.95, -0.55, 'sad', 0.18, { lookAmp: 0.9 })],
  // 17 hero sadar: hanya dia yang boleh berdiri tegak
  17: [c('kid', -0.45, -0.85, 'wow', 0.22, { lookAmp: 0.95, pitch: 0.1,
      arms: { flex: 0.95, abd: 0.12, elbow: 0.08 } }),
    j('leo', 0.75, -2.0, 'scared', 0.1),
    j('maya', 1.25, -3.05, 'worried', 0.1)],
  // 18 KLIMAKS PROFIL: hero berdiri tegak di samping bintang,
  // kedua tangan asli (IK hands kit) menyentuh permukaan
  // bintang dan meluruskannya; wajah profil bebas bintang
  18: [c('kid', -0.33, -2.3, 'grin', 0.02, { ry: 1.45, lookAmp: 0.25,
      hands: { l: [0.18, 1.3, 0.3], r: [-0.18, 1.3, 0.3] } }),
    j('maya', 1.05, -3.5, 'wow', 0.06, { wave: 0.7 }),
    j('sam', -1.35, -3.7, 'wow', 0.06, { wave: 0.7 })],
  // 19 bintang bersinar lagi, papan KECUALI RAKA, semua sorak
  19: [c('kid', -0.7, -0.7, 'grin', 0.34, { wave: 0.85, lookAmp: 0.5 }),
    j('leo', 0.55, -1.6, 'grin', 0.18, { wave: 0.8 }),
    j('maya', 1.2, -2.7, 'smile', 0.18, { wave: 0.8 }),
    j('sam', -0.2, -3.4, 'smile', 0.16, { wave: 0.7 })],
  // 20 dua kubu: kiri tim jongkok, kanan hero tegak + pendukung jongkok
  20: [j('leo', -1.0, -1.6, 'grin', 0.18, { wave: 0.7 }),
    j('sam', -0.45, -2.75, 'smile', 0.18, { wave: 0.7 }),
    c('kid', 0.72, -0.85, 'grin', 0.36, { wave: 0.85 }),
    j('nina', 1.25, -2.2, 'smile', 0.16, { wave: 0.7 })],
};
// stepLen + dimensi kit ASLI per who (spec roblox.tsx) untuk
// fase langkah dan simulasi kontak tangan/kepala.
export const STEP_LEN: Record<string, number> = {
  kid: 0.5, dad: 0.56, mom: 0.5, leo: 0.38, maya: 0.46,
  sam: 0.48, nina: 0.48, mrsgreen: 0.42,
};
// Tinggi berdiri, penurunan pinggul sitFix, bahu, lengan, xo bahu.
export const DIM: Record<string, { h: number; sitDrop: number; sh: number; arm: number; xo: number }> = {
  kid: { h: 1.542, sitDrop: 0.234, sh: 0.972, arm: 0.475, xo: 0.405 },
  dad: { h: 1.898, sitDrop: 0.259, sh: 1.225, arm: 0.693, xo: 0.516 },
  mom: { h: 1.726, sitDrop: 0.239, sh: 1.104, arm: 0.598, xo: 0.452 },
  leo: { h: 1.147, sitDrop: 0.142, sh: 0.643, arm: 0.341, xo: 0.331 },
  maya: { h: 1.384, sitDrop: 0.204, sh: 0.851, arm: 0.427, xo: 0.373 },
  sam: { h: 1.419, sitDrop: 0.213, sh: 0.877, arm: 0.438, xo: 0.383 },
  nina: { h: 1.464, sitDrop: 0.224, sh: 0.914, arm: 0.459, xo: 0.393 },
  mrsgreen: { h: 1.575, sitDrop: 0.198, sh: 0.954, arm: 0.565, xo: 0.447 },
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Bintang emas festival di gerbang: 11 lurus -> 12 miring ->
// 13-17 miring tergantung -> 18 diluruskan hero -> 19 lurus.
// Pusat y1,48 r0,30: tangan warga jongkok (maks ~1,45 dad
// menyamping jauh) tak sampai, tangan hero tegak menyentuh.
export const STAR_R = 0.3;
export const starAt = (shot: number, t: number): { p: [number, number, number]; roll: number } => {
  switch (shot) {
    case 12: { const k = smooth(t / 1.2);
      return { p: [lerp(0.15, 0.2, k), lerp(1.48, 1.42, k), -2.3], roll: 0.5 * k }; }
    case 18: { const k = smooth((t - 0.3) / 1.6);
      return { p: [0.17, lerp(1.42, 1.48, k), -2.26], roll: 0.5 * (1 - k) }; }
    case 13: case 14: case 15: case 16: case 17:
      return { p: [0.2, 1.42, -2.3], roll: 0.5 };
    default: return { p: [0.15, 1.48, -2.3], roll: 0 };
  }
};

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number; sit: number;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch: number; roll: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0, shot = 1): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const baseY = cast.baseY ?? 0;
  const sit = cast.sit ?? 0;
  const px = cast.p[0] + vx * tMove;
  const pz = cast.p[2] + cast.speed * tMove;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + dist / stepLen;
  const stride = sit > 0.5 ? 0.35
    : (dist > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  // Lengan jongkok bawaan: tangan ke arah lutut; beat khusus
  // menimpa lewat cast.arms (nampan, meraih bintang, seimbang).
  const baseArms = cast.arms ?? (sit > 0.5
    ? { flex: 0.55, abd: 0.22, elbow: 0.3 } : undefined);
  const arms = baseArms
    ? { ...baseArms, flex: baseArms.flex + Math.sin(t * 2.4 + seed * 2.0) * 0.04 }
    : undefined;
  const wobbleRoll = cast.wobble ? Math.sin(t * 3.6) * 0.17 : 0;
  // Pantulan jongkok jalan kecil terikat fase langkah nyata.
  const bob = sit > 0.5 && dist > 0.02 ? Math.abs(Math.sin(phase * Math.PI)) * 0.022 : 0;
  return {
    who: cast.who,
    p: [px + swayX + trembleX, baseY + bob, pz],
    ry: cast.ry + (cast.spin ? t * 2.6 : 0)
      + (cast.wobble ? Math.sin(t * 3.6 + 0.6) * 0.2 : 0)
      + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 * (1 - fall) : 0),
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen,
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall,
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 && sit < 0.5 ? 0.05 : 0,
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit,
    hands: cast.hands,
    arms,
    pitch: cast.pitch ?? (sit > 0.5 ? 0.16 : 0),
    roll: (cast.roll ?? 0) + wobbleRoll,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};
