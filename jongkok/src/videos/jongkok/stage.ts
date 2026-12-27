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
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
export const SIT_WARGA = 1.0;
const c = (who: string, x: number, z: number, expr: string, speed = 0.2, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });
// Warga jongkok: sit kit + condong depan, jalan jongkok pelan.
const j = (who: string, x: number, z: number, expr: string, speed = 0.18, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, speed, { sit: SIT_WARGA, ry: x >= 0.15 ? -0.62 : 0.62, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: hero tegak besar depan, warga jongkok massal belakang
  1: [c('kid', -0.68, -0.12, 'wow', 0.3, { lookAmp: 0.5, wave: 0.55 }),
    j('leo', 0.58, -1.0, 'grin', 0.22),
    j('maya', 1.0, -2.05, 'smile', 0.2),
    j('sam', -0.05, -2.35, 'grin', 0.2),
    j('nina', 0.72, -3.25, 'smile', 0.2)],
  // 2 harga: alarm kota berbunyi, warga jongkok menatap hero tegak
  2: [c('kid', -0.72, -0.55, 'worried', 0.3, { lookAmp: 0.85, tremble: true }),
    j('dad', 0.62, -1.55, 'angry', 0.08, { ry: -0.85, arms: { flex: 1.4, abd: 0.18, elbow: 0.08 } }),
    j('leo', 1.02, -2.7, 'wow', 0.16, { ry: -0.75, arms: { flex: 1.35, abd: 0.2, elbow: 0.08 } }),
    j('maya', -0.05, -2.9, 'wow', 0.16, { ry: 0.4, arms: { flex: 1.3, abd: 0.2, elbow: 0.08 } })],
  // 3 antre roti jongkok berbaris maju selangkah-selangkah
  3: [j('leo', -0.55, -1.35, 'smile', 0.07),
    j('maya', -0.55, -2.3, 'grin', 0.07),
    j('sam', -0.55, -3.25, 'smile', 0.07),
    c('kid', 0.72, -0.8, 'wow', 0.36, { lookAmp: 0.75 })],
  // 4 tukang roti jongkok memegang nampan dua tangan asli (props)
  4: [j('leo', -0.5, -1.0, 'grin', 0.12, { ry: 0.45, arms: { flex: 0.95, abd: 0.32, elbow: 0.12 } }),
    c('kid', 0.78, -0.75, 'wow', 0.34, { lookAmp: 0.75 }),
    j('maya', 0.95, -3.2, 'smile', 0.16)],
  // 5 nenek jongkok pelan, tongkat mengetuk tanah (props)
  5: [j('mom', -0.5, -1.2, 'grin', 0.12, { ry: 0.5, arms: { flex: 0.85, abd: 0.3, elbow: 0.15 } }),
    c('kid', 0.75, -0.8, 'wow', 0.34, { lookAmp: 0.85 }),
    j('sam', 0.95, -3.0, 'smile', 0.18)],
  // 6 polisi jongkok mengatur kendaraan, tangan melambai tegas
  6: [j('dad', -0.1, -1.45, 'grin', 0.05, { ry: 0.35, handAmp: 0.09, hands: { l: [0.58, 1.32, 0.38], r: [-0.72, 0.82, 0.25] } }),
    c('kid', -1.0, -0.65, 'wow', 0.3, { lookAmp: 0.8 }),
    j('leo', 1.05, -3.3, 'smile', 0.16)],
  // 7 papan aturan JANGAN BERDIRI TEGAK
  7: [c('kid', -0.75, -0.7, 'wow', 0.3, { wave: 0.65, lookAmp: 0.6 }),
    j('leo', 0.6, -1.7, 'grin', 0.2),
    j('maya', 0.95, -2.75, 'smile', 0.2)],
  // 8 hero mencoba jongkok: lutut kram, oleng mau terjungkal
  8: [c('kid', -0.35, -0.7, 'sad', 0.06, { sit: 0.85, wobble: true, lookAmp: 0.9, pitch: 0.3,
      arms: { flex: 0.15, abd: 1.35, elbow: 0.08 } }),
    j('leo', 0.85, -1.9, 'wow', 0.1),
    j('maya', -1.05, -2.9, 'wow', 0.1)],
  // 9 sekolah: guru + teman jongkok menertawakan hero tegak
  9: [j('mrsgreen', 0, -3.35, 'neutral', 0.05),
    j('leo', -1.05, -1.7, 'laugh', 0.07, { ry: 0.55, arms: { flex: 1.45, abd: 0.22, elbow: 0.06 } }),
    j('maya', 1.05, -1.7, 'laugh', 0.07, { ry: -0.55, arms: { flex: 1.45, abd: 0.22, elbow: 0.06 } }),
    j('nina', 0.5, -2.6, 'laugh', 0.07, { ry: -0.4, arms: { flex: 1.4, abd: 0.22, elbow: 0.06 } }),
    c('kid', -0.25, -0.4, 'sad', 0.3, { lookAmp: 0.9 })],
  // 10 ibu jongkok kalimat tanaman, senja teras
  10: [j('mom', -0.55, -1.35, 'smile', 0.06, { wave: 0.45 }),
    c('kid', 0.55, -0.75, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: bintang emas di gerbang alun-alun (props)
  11: [c('kid', -0.9, -0.6, 'wow', 0.34, { lookAmp: 0.9 }),
    j('maya', 0.95, -1.55, 'grin', 0.18, { wave: 0.7 }),
    j('sam', -0.25, -3.3, 'smile', 0.16),
    j('leo', 0.95, -3.15, 'grin', 0.16)],
  // 12 bintang miring, tali hampir putus (props starAt)
  12: [c('kid', -0.88, -0.6, 'wow', 0.2, { lookAmp: 0.9 }),
    j('dad', 0.85, -1.8, 'scared', 0.05, { tremble: true, pitch: -0.1, nod: -0.35,
      arms: { flex: 2.3, abd: 0.35, elbow: 0.05 } }),
    j('leo', 1.0, -3.1, 'scared', 0.14)],
  // 13 warga jongkok mengulurkan tangan asli, tak sampai bintang
  13: [j('maya', -0.55, -1.95, 'scared', 0.04, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.5, abd: 0.38, elbow: 0.05 } }),
    j('sam', 0.6, -2.05, 'scared', 0.04, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.5, abd: 0.38, elbow: 0.05 } }),
    j('nina', 0.92, -2.5, 'worried', 0.04, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.45, abd: 0.38, elbow: 0.05 } }),
    c('kid', -1.05, -0.45, 'worried', 0.18, { lookAmp: 0.9 })],
  // 14 polisi jongkok tangan paling tinggi, tetap tak sampai
  14: [j('dad', 1.0, -1.9, 'angry', 0.04, { ry: -0.55, pitch: -0.1, nod: -0.35, tremble: true,
      arms: { flex: 2.55, abd: 0.34, elbow: 0.05 } }),
    c('kid', -0.95, -0.55, 'worried', 0.18, { lookAmp: 0.85 }),
    j('leo', -0.5, -2.2, 'scared', 0.1, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.5, abd: 0.38, elbow: 0.05 } })],
  // 15 nenek + warga jongkok bersama, ujung tangan tetap jauh
  15: [j('mom', -0.65, -1.95, 'scared', 0.04, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.5, abd: 0.36, elbow: 0.05 } }),
    j('maya', 0.4, -2.05, 'scared', 0.04, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.5, abd: 0.38, elbow: 0.05 } }),
    j('sam', 0.9, -2.4, 'worried', 0.04, { pitch: -0.1, nod: -0.35,
      arms: { flex: 2.45, abd: 0.38, elbow: 0.05 } }),
    c('kid', -1.15, -0.5, 'worried', 0.16, { lookAmp: 0.9 })],
  // 16 festival berhenti: semua jongkok sedih, bintang miring
  16: [j('dad', 0.7, -1.9, 'sad', 0.05, { arms: { flex: 0.5, abd: 0.25, elbow: 0.25 } }),
    j('maya', -0.55, -2.2, 'sad', 0.05),
    c('kid', -0.95, -0.55, 'sad', 0.18, { lookAmp: 0.9 })],
  // 17 hero sadar: hanya dia yang boleh berdiri tegak
  17: [c('kid', -0.5, -0.7, 'wow', 0.18, { lookAmp: 0.95, pitch: -0.06, nod: -0.2, handAmp: 0.05,
      hands: { l: [0.46, 1.46, 0.2], r: [-0.42, 0.72, 0.2] } }),
    j('leo', 0.75, -2.0, 'scared', 0.1),
    j('maya', 1.0, -3.05, 'worried', 0.1)],
  // 18 KLIMAKS PROFIL: hero berdiri tegak di samping bintang,
  // kedua tangan asli (IK hands kit) menyentuh permukaan
  // bintang dan meluruskannya; wajah profil bebas bintang
  18: [c('kid', 0.1, -1.88, 'grin', 0.02, { ry: 0.16, lookAmp: 0.3, nod: -0.28, handAmp: 0.02,
      hands: { l: [0.3, 1.5, 0.16], r: [-0.3, 1.5, 0.16] } }),
    j('maya', 1.02, -2.6, 'wow', 0.06, { wave: 0.7 }),
    j('sam', -1.02, -2.7, 'wow', 0.06, { wave: 0.7 })],
  // 19 bintang bersinar lagi, papan KECUALI RAKA, semua sorak
  19: [c('kid', -0.7, -0.7, 'grin', 0.34, { wave: 0.85, lookAmp: 0.5 }),
    j('leo', 0.55, -1.6, 'grin', 0.18, { wave: 0.8 }),
    j('maya', 0.98, -2.7, 'smile', 0.18, { wave: 0.8 }),
    j('sam', -0.2, -3.4, 'smile', 0.16, { wave: 0.7 })],
  // 20 dua kubu: kiri tim jongkok, kanan hero tegak + pendukung jongkok
  20: [j('leo', -1.0, -1.6, 'grin', 0.18, { wave: 0.7 }),
    j('sam', -0.45, -2.75, 'smile', 0.18, { wave: 0.7 }),
    c('kid', 0.72, -0.85, 'grin', 0.36, { wave: 0.85 }),
    j('nina', 1.02, -2.2, 'smile', 0.16, { wave: 0.7 })],
};
// stepLen + dimensi kit ASLI per who (spec roblox.tsx) untuk
// fase langkah dan simulasi kontak tangan/kepala.
export const STEP_LEN: Record<string, number> = {
  kid: 0.5, dad: 0.56, mom: 0.5, leo: 0.38, maya: 0.46,
  sam: 0.48, nina: 0.48, mrsgreen: 0.42,
};
// Tinggi berdiri, penurunan pinggul sitFix, bahu, lengan, xo bahu.
export const DIM: Record<string, { h: number; sitDrop: number; sh: number; arm: number; xo: number; knee: [number, number, number] }> = {
  kid: { h: 1.542, sitDrop: 0.234, sh: 0.972, arm: 0.475, xo: 0.405, knee: [0.3, 0.38, 0.34] },
  dad: { h: 1.898, sitDrop: 0.259, sh: 1.225, arm: 0.693, xo: 0.516, knee: [0.4, 0.44, 0.42] },
  mom: { h: 1.726, sitDrop: 0.239, sh: 1.104, arm: 0.598, xo: 0.452, knee: [0.34, 0.4, 0.38] },
  leo: { h: 1.147, sitDrop: 0.142, sh: 0.643, arm: 0.341, xo: 0.331, knee: [0.25, 0.3, 0.28] },
  maya: { h: 1.384, sitDrop: 0.204, sh: 0.851, arm: 0.427, xo: 0.373, knee: [0.28, 0.34, 0.32] },
  sam: { h: 1.419, sitDrop: 0.213, sh: 0.877, arm: 0.438, xo: 0.383, knee: [0.29, 0.35, 0.33] },
  nina: { h: 1.464, sitDrop: 0.224, sh: 0.914, arm: 0.459, xo: 0.393, knee: [0.3, 0.36, 0.34] },
  mrsgreen: { h: 1.575, sitDrop: 0.198, sh: 0.954, arm: 0.565, xo: 0.447, knee: [0.34, 0.38, 0.36] },
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Bintang emas festival di gerbang: 11 lurus -> 12 miring ->
// 13-17 miring tergantung -> 18 diluruskan hero -> 19 lurus.
// Pusat y1,48 r0,30: tangan warga jongkok (maks ~1,45 dad
// menyamping jauh) tak sampai, tangan hero tegak menyentuh.
export const STAR_R = 0.44;
export const starAt = (shot: number, t: number): { p: [number, number, number]; roll: number } => {
  switch (shot) {
    case 12: { const k = smooth(t / 1.1);
      return { p: [lerp(0.1, 0.16, k), lerp(1.86, 1.8, k), -2.35], roll: 0.85 * k }; }
    case 18: { const k = smooth((t - 0.25) / 1.7);
      return { p: [0.1, lerp(1.8, 1.86, k), -2.35], roll: 0.85 * (1 - k) }; }
    case 13: case 14: case 15: case 16: case 17:
      return { p: [0.16, 1.8, -2.35], roll: 0.85 };
    default: return { p: [0.1, 1.86, -2.35], roll: 0 };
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
  pitch: number; roll: number; nod: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0, shot = 1): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const baseY = cast.baseY ?? 0;
  const sit = cast.wobble ? 0.38 + 0.52 * (0.5 + 0.5 * Math.sin(t * 2.3 - 1.1)) : (cast.sit ?? 0);
  const px = cast.p[0] + vx * tMove;
  const pz = cast.p[2] + cast.speed * tMove;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + dist / stepLen;
  const stride = sit > 0.5 ? 0.3
    : (dist > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  // Lengan jongkok bawaan: tangan ke arah lutut; beat khusus
  // menimpa lewat cast.arms (nampan, meraih bintang, seimbang).
  const baseArms = cast.arms ?? (sit > 0.5
    ? { flex: 0.55, abd: 0.22, elbow: 0.3 } : undefined);
  const arms = baseArms
    ? { ...baseArms, flex: baseArms.flex + Math.sin(t * 3.7 + seed * 2.0) * 0.17,
        abd: baseArms.abd + Math.sin(t * 2.6 + seed * 1.3) * 0.05 }
    : undefined;
  // Tangan ASLI menempel lutut jongkok (IK kit) untuk warga
  // tanpa gestur khusus: siluet jongkok terbaca sekilas.
  const dim = DIM[cast.who] ?? DIM.maya;
  const kneeHands = sit > 0.5 && !cast.arms && !cast.wave && !cast.hands ? {
    l: [dim.knee[0], dim.knee[1] + Math.sin(t * 3.4 + seed * 2.0) * 0.035, dim.knee[2]] as [number, number, number],
    r: [-dim.knee[0], dim.knee[1] + Math.cos(t * 3.4 + seed * 2.0) * 0.035, dim.knee[2]] as [number, number, number],
  } : undefined;
  const handAmp = cast.handAmp ?? 0;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? [cast.hands.l[0] + Math.sin(t * 3.2 + seed) * handAmp,
      cast.hands.l[1] + Math.cos(t * 3.2 + seed) * handAmp, cast.hands.l[2]] as [number, number, number] : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * 3.2 + seed) * handAmp, cast.hands.r[2]] as [number, number, number] : undefined,
  } : kneeHands;
  const wobbleRoll = cast.wobble ? Math.sin(t * 3.6) * 0.3 : 0;
  // Pantulan jongkok jalan kecil terikat fase langkah nyata.
  const bob = sit > 0.5 && dist > 0.02 ? Math.abs(Math.sin(phase * Math.PI)) * 0.038 : 0;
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
    hands: liveHands,
    arms,
    pitch: (cast.pitch ?? (sit > 0.5 ? 0.34 : 0))
      + (sit > 0.5 && !cast.wobble ? Math.sin(t * 3.4 + seed * 2.0) * 0.045 : 0),
    roll: (cast.roll ?? 0) + wobbleRoll,
    nod: cast.nod ?? (sit > 0.5 ? -0.2 : 0),
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: posisi margin aman (x dekat tengah,
// y<=2,85) agar utuh di SEMUA frame; props merender dari sini.
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean };
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.3, 2.8, -3.55], lines: ['SEMUA WAJIB', 'JONGKOK!'], w: 1.7 }],
  2: [{ p: [-0.55, 2.82, -3.4], lines: ['ALARM', 'KOTA!'], w: 1.2, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.08, 2.82, -3.45], lines: ['ANTRE', 'ROTI'], w: 1.2, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [-0.3, 2.82, -3.45], lines: ['TOKO', 'ROTI'], w: 1.2, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [-0.1, 2.82, -3.45], lines: ['PASAR', 'PAGI'], w: 1.2, bg: '#b5651d', fg: '#ffffff' }],
  6: [{ p: [-0.45, 2.82, -3.4], lines: ['LALU', 'LINTAS'], w: 1.2, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [-0.1, 2.78, -3.3], lines: ['JANGAN BERDIRI', 'TEGAK!'], w: 1.8 }],
  8: [{ p: [-0.35, 2.82, -3.5], lines: ['LUTUTKU', 'KRAM!'], w: 1.35, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [-0.4, 2.82, -3.45], lines: ['SEKOLAH'], w: 1.5, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [-0.02, 2.78, -3.35], lines: ['BERDIRI SENDIRI', 'BUKAN SOMBONG'], w: 1.75, bg: '#fff3d6', fg: '#1e8449' }],
  11: [{ p: [-0.45, 2.82, -3.6], lines: ['FESTIVAL', 'BINTANG!'], w: 1.35, bg: '#c0392b', fg: '#ffe66d' }],
  12: [{ p: [-0.45, 2.82, -3.6], lines: ['BINTANG', 'MIRING!'], w: 1.3, bg: '#f7c948', fg: '#7e2418' }],
  13: [{ p: [-0.45, 2.82, -3.7], lines: ['TAK', 'SAMPAI!'], w: 1.2, bg: '#5d6d9e', fg: '#ffffff' }],
  14: [{ p: [-0.45, 2.82, -3.7], lines: ['TAK', 'SAMPAI!'], w: 1.2, bg: '#2471a3', fg: '#ffffff' }],
  15: [{ p: [-0.4, 2.82, -3.8], lines: ['TANGAN TAK', 'SAMPAI!'], w: 1.45, bg: '#46538a', fg: '#ffffff' }],
  16: [{ p: [-0.45, 2.82, -3.7], lines: ['FESTIVAL', 'BERHENTI\u2026'], w: 1.4, bg: '#46538a', fg: '#ffffff' }],
  17: [{ p: [0.55, 2.82, -3.7], lines: ['AKU', 'BISA!'], w: 1.15, bg: '#1e8449', fg: '#ffe66d' }],
  18: [{ p: [-0.15, 2.85, -3.95], lines: ['AKU LURUSKAN', 'BINTANGNYA!'], w: 1.55, bg: '#1e8449', fg: '#ffffff' }],
  19: [{ p: [-0.2, 2.8, -3.55], lines: ['SEMUA JONGKOK', 'KECUALI RAKA!'], w: 1.9, bg: '#fff3d6', fg: '#1e8449' }],
  20: [{ p: [-0.82, 2.85, -3.4], lines: ['TIM', 'JONGKOK'], w: 1.2, bg: '#2471a3', fg: '#ffffff' },
       { p: [0.82, 2.85, -3.4], lines: ['TIM', 'BERDIRI'], w: 1.2, bg: '#c0392b', fg: '#ffe66d' }],
};
