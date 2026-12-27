// Stage episode 07 "Semua Orang Wajib Jongkok… Kecuali Aku"
// (Raka). MEKANIK JONGKOK: API kit ASLI `sit` 0..1 + `sitFix`
// (roblox.tsx: paha slerp ke depan horizontal, betis turun,
// pinggul turun ke tinggi betis, kaki tetap di lantai) dipakai
// sit=1,0 untuk semua warga + ry profil 3/4 +-0,95 + lean
// condong 0,42 + tangan IK asli di lutut = jongkok terbaca
// profil (paha horizontal, lutut menekuk, betis+sepatu depan).
// REVISI2: meraih bintang BUKAN arms.flex (rev1 ter-render
// mengepal di dada) melainkan IK hands kit target lurus ke
// atas yang TERJANGKAU (<=0,97x panjang lengan dari bahu;
// target tak terjangkau membuat IK kit melipat lengan). Hero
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
  c(who, x, z, expr, speed, { sit: SIT_WARGA, ry: x >= 0.15 ? -0.95 : 0.95, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx) untuk
// fase langkah dan simulasi kontak tangan/kepala.
export const STEP_LEN: Record<string, number> = {
  kid: 0.5, dad: 0.56, mom: 0.5, leo: 0.38, maya: 0.46,
  sam: 0.48, nina: 0.48, mrsgreen: 0.42,
};

// Tinggi berdiri, penurunan pinggul sitFix, bahu, lengan, xo bahu.
export const DIM: Record<string, { h: number; sitDrop: number; sh: number; arm: number; xo: number; knee: [number, number, number] }> = {
  kid: { h: 1.542, sitDrop: 0.234, sh: 0.972, arm: 0.475, xo: 0.405, knee: [0.29, 0.7, 0.31] },
  dad: { h: 1.898, sitDrop: 0.259, sh: 1.225, arm: 0.693, xo: 0.516, knee: [0.37, 0.56, 0.46] },
  mom: { h: 1.726, sitDrop: 0.239, sh: 1.104, arm: 0.598, xo: 0.452, knee: [0.33, 0.52, 0.39] },
  leo: { h: 1.147, sitDrop: 0.142, sh: 0.643, arm: 0.341, xo: 0.331, knee: [0.24, 0.32, 0.21] },
  maya: { h: 1.384, sitDrop: 0.204, sh: 0.851, arm: 0.427, xo: 0.373, knee: [0.27, 0.4, 0.28] },
  sam: { h: 1.419, sitDrop: 0.213, sh: 0.877, arm: 0.438, xo: 0.383, knee: [0.28, 0.41, 0.29] },
  nina: { h: 1.464, sitDrop: 0.224, sh: 0.914, arm: 0.459, xo: 0.393, knee: [0.28, 0.42, 0.3] },
  mrsgreen: { h: 1.575, sitDrop: 0.198, sh: 0.954, arm: 0.565, xo: 0.447, knee: [0.32, 0.43, 0.37] },
};
// IK hands kit: target lokal karakter. Bahu sit di
// y=sh-sitDrop; target wajib <=0,97x arm dari bahu agar
// lengan benar-benar lurus (rev1 flex/target jauh = mengepal).
type Hands = { l: [number, number, number]; r: [number, number, number] };
const reach = (who: string, f = 0.92): Hands => {
  const d = DIM[who];
  const y = d.sh - d.sitDrop + d.arm * f;
  return { l: [d.xo * 0.94, y, 0.07], r: [-d.xo * 0.94, y, 0.07] };
};
const reachHero: Hands = { l: [0.37, 1.4, 0.08], r: [-0.37, 1.4, 0.08] };
// Menunjuk lurus ke depan: satu tangan IK sejajar bahu ke
// depan, tangan lain di lutut.
const point = (who: string): Hands => {
  const d = DIM[who];
  return { l: [d.xo * 0.8, d.sh - d.sitDrop + 0.02, d.arm * 0.88],
    r: [-d.knee[0], d.knee[1], d.knee[2]] };
};
// Pose meraih: condong belakang + wajah menengadah ke bintang.
const up = { pitch: -0.12, nod: -0.38, handAmp: 0.018 };

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: hero tegak BESAR depan kiri, warga jongkok profil belakang
  1: [c('kid', -0.55, -0.35, 'wow', 0.3, { lookAmp: 0.5, wave: 0.55 }),
    j('leo', 0.5, -1.15, 'grin', 0.2),
    j('maya', 0.85, -2.2, 'smile', 0.18),
    j('sam', -0.1, -2.5, 'grin', 0.18),
    j('nina', 0.55, -3.3, 'smile', 0.18)],
  // 2 alarm: warga jongkok menunjuk hero tegak (IK lurus depan)
  2: [c('kid', -0.62, -0.55, 'worried', 0.3, { lookAmp: 0.85, tremble: true }),
    j('dad', 0.55, -1.6, 'angry', 0.06, { ry: -0.8, hands: point('dad') }),
    j('leo', 0.9, -2.7, 'wow', 0.12, { ry: -0.8, hands: point('leo') }),
    j('maya', -0.05, -2.95, 'wow', 0.12, { ry: 0.55, hands: point('maya') })],
  // 3 antre roti: DIAGONAL 4 orang jongkok berbaris profil ke toko
  3: [j('leo', -0.92, -1.15, 'smile', 0.06, { ry: 1.0, vx: 0.05 }),
    j('maya', -0.52, -1.9, 'grin', 0.06, { ry: 1.0, vx: 0.05 }),
    j('sam', -0.12, -2.65, 'smile', 0.06, { ry: 1.0, vx: 0.05 }),
    j('nina', 0.28, -3.4, 'smile', 0.06, { ry: 1.0, vx: 0.05 }),
    c('kid', 0.72, -0.55, 'wow', 0.34, { lookAmp: 0.75 })],
  // 4 tukang roti (sam) jongkok: nampan setinggi dada dipegang
  // dua tangan IK asli di tepi nampan, wajah di atas nampan
  4: [j('sam', -0.48, -1.05, 'grin', 0.08, { ry: 0.7,
      hands: { l: [0.4, 0.66, 0.4], r: [-0.4, 0.66, 0.4] }, handAmp: 0.015 }),
    c('kid', 0.62, -0.6, 'wow', 0.32, { lookAmp: 0.75 }),
    j('maya', 0.8, -2.9, 'smile', 0.14)],
  // 5 nenek jongkok: tangan kanan IK menggenggam gagang tongkat
  // (props tongkat dari titik genggam ini ke tanah), jauh dari hero
  5: [j('mom', -0.52, -1.15, 'grin', 0.08, { ry: 0.8,
      hands: { l: [0.34, 0.4, 0.34], r: [-0.52, 0.64, 0.42] }, handAmp: 0.02 }),
    c('kid', 0.68, -0.65, 'wow', 0.32, { lookAmp: 0.85 }),
    j('sam', 0.85, -2.9, 'smile', 0.16)],
  // 6 polisi jongkok mengatur: satu tangan IK ke atas, satu ke depan
  6: [j('dad', -0.05, -1.5, 'grin', 0.04, { ry: 0.55, handAmp: 0.07,
      hands: { l: [0.55, 1.45, 0.25], r: [-0.55, 0.95, 0.55] } }),
    c('kid', -0.85, -0.6, 'wow', 0.3, { lookAmp: 0.8 }),
    j('leo', 0.9, -3.0, 'smile', 0.14)],
  // 7 papan aturan JANGAN BERDIRI TEGAK
  7: [c('kid', -0.65, -0.6, 'wow', 0.3, { wave: 0.65, lookAmp: 0.6 }),
    j('leo', 0.55, -1.7, 'grin', 0.18),
    j('maya', 0.85, -2.75, 'smile', 0.18)],
  // 8 hero mencoba jongkok: sit berosilasi + oleng, dua tangan
  // IK lebar seimbang (lengan lurus menyamping)
  8: [c('kid', -0.35, -0.7, 'sad', 0.05, { sit: 0.85, wobble: true, lookAmp: 0.9, pitch: 0.3,
      hands: { l: [0.78, 0.95, 0.1], r: [-0.78, 0.95, 0.1] }, handAmp: 0.04 }),
    j('leo', 0.8, -1.9, 'wow', 0.08),
    j('maya', -0.95, -2.9, 'wow', 0.08)],
  // 9 sekolah: teman jongkok menunjuk + tertawa ke hero tegak
  9: [j('leo', -0.95, -1.65, 'laugh', 0.05, { ry: 0.6, hands: point('leo'), handAmp: 0.03 }),
    j('maya', 0.85, -1.75, 'laugh', 0.05, { ry: -0.6, hands: point('maya'), handAmp: 0.03 }),
    j('nina', 0.35, -2.6, 'laugh', 0.05, { ry: -0.45, hands: point('nina'), handAmp: 0.03 }),
    j('mrsgreen', -0.75, -2.95, 'neutral', 0.04, { ry: 0.5, hands: point('mrsgreen') }),
    c('kid', -0.3, -0.45, 'sad', 0.28, { lookAmp: 0.9 })],
  // 10 ibu jongkok kalimat tanaman, senja teras (rambut cokelat,
  // beda jelas dari nenek rambut putih berkacamata beat 5/15)
  10: [j('mom', -0.55, -1.3, 'smile', 0.05, { ry: 0.65, wave: 0.45 }),
    c('kid', 0.5, -0.7, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: bintang emas BESAR lurus di gerbang, panggung di bawahnya
  11: [c('kid', -0.78, -0.6, 'wow', 0.32, { lookAmp: 0.9 }),
    j('maya', 0.85, -1.35, 'grin', 0.16, { wave: 0.7 }),
    j('sam', -0.85, -2.7, 'smile', 0.14),
    j('leo', 0.9, -3.0, 'grin', 0.14)],
  // 12 bintang miring: polisi jongkok dua tangan lurus ke atas panik
  12: [c('kid', -0.8, -0.6, 'wow', 0.18, { lookAmp: 0.9 }),
    j('dad', 0.45, -1.4, 'scared', 0.03, { ry: -0.35, tremble: true, ...up, hands: reach('dad', 0.88) }),
    j('leo', 0.9, -3.0, 'scared', 0.12)],
  // 13 warga jongkok di depan panggung, dua tangan LURUS ke atas
  // ke arah bintang, ujung tangan dekat tapi celah jelas tak sampai
  13: [j('maya', -0.28, -1.35, 'scared', 0.03, { ry: 0.3, ...up, hands: reach('maya') }),
    j('sam', 0.48, -1.45, 'scared', 0.03, { ry: -0.3, ...up, hands: reach('sam') }),
    j('dad', 0.92, -2.75, 'worried', 0.03, { ry: -0.5, ...up, hands: reach('dad', 0.81) }),
    c('kid', -0.8, -0.5, 'worried', 0.16, { lookAmp: 0.9 })],
  // 14 polisi jongkok tepat di bawah bintang, uluran PALING TINGGI
  14: [j('dad', 0.1, -1.35, 'angry', 0.03, { ry: -0.25, tremble: true, ...up, hands: reach('dad', 0.9) }),
    j('nina', -0.62, -2.1, 'scared', 0.08, { ry: 0.5, ...up, hands: reach('nina') }),
    c('kid', -0.8, -0.55, 'worried', 0.16, { lookAmp: 0.85 })],
  // 15 nenek + warga jongkok bersama, tangan lurus ke atas tetap jauh
  15: [j('mom', -0.35, -1.35, 'scared', 0.03, { ry: 0.3, ...up, hands: reach('mom') }),
    j('maya', 0.45, -1.45, 'scared', 0.03, { ry: -0.3, ...up, hands: reach('maya') }),
    j('sam', 0.8, -2.3, 'worried', 0.03, { ry: -0.5, ...up, hands: reach('sam') }),
    c('kid', -0.82, -0.5, 'worried', 0.14, { lookAmp: 0.9 })],
  // 16 festival berhenti: semua jongkok sedih tangan di lutut, bintang miring
  16: [j('dad', 0.62, -1.45, 'sad', 0.04),
    j('maya', -0.45, -1.55, 'sad', 0.04),
    c('kid', -0.85, -0.55, 'sad', 0.16, { lookAmp: 0.9 })],
  // 17 hero sadar: satu tangan lurus ke atas, lampu ide di samping kepala
  17: [c('kid', -0.45, -0.7, 'wow', 0.16, { lookAmp: 0.95, pitch: -0.06, nod: -0.2, handAmp: 0.03,
      hands: { l: [0.39, 1.4, 0.08], r: [-0.42, 0.62, 0.15] } }),
    j('leo', 0.68, -2.0, 'scared', 0.08),
    j('maya', 0.9, -3.0, 'worried', 0.08)],
  // 18 KLIMAKS: hero berdiri tegak DI ATAS panggung festival tepat
  // di bawah bintang, wajah 3/4, KEDUA lengan lurus ke atas, tangan
  // IK menumpang tepi bawah bintang di frame (proyeksi simulasi);
  // kepala di bawah pusat bintang, bintang diluruskan roll->0
  18: [c('kid', 0.1, -2.02, 'grin', 0.01, { ry: 0.42, baseY: 0.42, lookAmp: 0.3, nod: -0.28,
      handAmp: 0.015, hands: { l: [0.34, 1.4, 0.1], r: [-0.4, 1.4, 0.1] } }),
    j('maya', 0.98, -2.55, 'wow', 0.05, { ry: -0.5, ...up, hands: reach('maya', 0.92) }),
    j('sam', -0.88, -2.6, 'wow', 0.05, { ry: 0.5, ...up, hands: reach('sam', 0.92) })],
  // 19 bintang bersinar lagi lurus: semua bersorak dua tangan ke atas
  19: [c('kid', -0.62, -0.65, 'grin', 0.3, { lookAmp: 0.5, handAmp: 0.025, hands: reachHero }),
    j('leo', 0.55, -1.35, 'grin', 0.14, { ry: -0.4, ...up, hands: reach('leo', 0.9) }),
    j('maya', 0.9, -2.6, 'smile', 0.14, { ry: -0.5, ...up, hands: reach('maya', 0.9) }),
    j('sam', -0.88, -2.7, 'smile', 0.12, { ry: 0.5, ...up, hands: reach('sam', 0.9) })],
  // 20 dua kubu: kiri tim jongkok, kanan hero tegak tangan ke atas
  20: [j('leo', -0.88, -1.6, 'grin', 0.16, { wave: 0.7 }),
    j('sam', -0.5, -2.7, 'smile', 0.16, { wave: 0.7 }),
    c('kid', 0.62, -0.8, 'grin', 0.32, { lookAmp: 0.5, handAmp: 0.025, hands: reachHero }),
    j('nina', 0.95, -2.2, 'smile', 0.14, { wave: 0.7 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Bintang emas festival BESAR di gerbang (r0,55): 11 lurus
// pusat y2,24 -> 12-17 miring roll0,85 pusat y2,18 -> 18 hero
// di panggung (baseY0,42, tangan dunia y1,82) meluruskan ->
// 19-20 lurus. Tangan warga jongkok tertinggi dad beat14
// y1,64: celah radial ke permukaan bintang terukur simulasi.
export const STAR_R = 0.55;
export const starAt = (shot: number, t: number): { p: [number, number, number]; roll: number } => {
  switch (shot) {
    case 12: { const k = smooth(t / 1.1);
      return { p: [lerp(0.1, 0.16, k), lerp(2.24, 2.18, k), -2.35], roll: 0.85 * k }; }
    case 18: { const k = smooth((t - 0.25) / 1.7);
      return { p: [lerp(0.16, 0.1, k), lerp(2.18, 2.24, k), -2.35], roll: 0.85 * (1 - k) }; }
    case 13: case 14: case 15: case 16: case 17:
      return { p: [0.16, 2.18, -2.35], roll: 0.85 };
    default: return { p: [0.1, 2.24, -2.35], roll: 0 };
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
  // arms flex TIDAK boleh menimpa IK hands/wave (rev2)
  const baseArms = cast.arms ?? (sit > 0.5 && !cast.hands && !cast.wave
    ? { flex: 0.55, abd: 0.22, elbow: 0.3 } : undefined);
  const arms = baseArms
    ? { ...baseArms, flex: baseArms.flex + Math.sin(t * 3.7 + seed * 2.0) * 0.17,
        abd: baseArms.abd + Math.sin(t * 2.6 + seed * 1.3) * 0.05 }
    : undefined;
  // Tangan ASLI menempel lutut jongkok (IK kit) untuk warga
  // tanpa gestur khusus: siluet jongkok terbaca sekilas.
  const dim = DIM[cast.who] ?? DIM.maya;
  const kneeHands = sit > 0.5 && !cast.arms && !cast.wave && !cast.hands ? {
    l: [dim.knee[0], dim.knee[1] + Math.sin(t * 3.4 + seed * 2.0) * 0.02, dim.knee[2]] as [number, number, number],
    r: [-dim.knee[0], dim.knee[1] + Math.cos(t * 3.4 + seed * 2.0) * 0.02, dim.knee[2]] as [number, number, number],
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
    pitch: (cast.pitch ?? (sit > 0.5 ? 0.42 : 0))
      + (sit > 0.5 && !cast.wobble ? Math.sin(t * 3.4 + seed * 2.0) * 0.045 : 0),
    roll: (cast.roll ?? 0) + wobbleRoll,
    nod: cast.nod ?? (sit > 0.5 ? -0.3 : 0),
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks SATU BARIS besar per beat (rev2): festival
// 11-20 terpasang DI DEPAN/DI ATAS gerbang (z-2,08, y3,22,
// hang=true tali ke palang) bebas palang/bunting/lampu;
// non-festival bertiang y2,95. Semua utuh kedua frame still
// (proyeksi simulasi margin <0,92).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
const fest = (lines: string[], w: number, bg: string, fg: string, x = 0.1): Sign =>
  ({ p: [x, 3.22, -2.08], lines, w, bg, fg, post: false, hang: true });
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.1, 2.95, -3.15], lines: ['SEMUA WAJIB JONGKOK!'], w: 2.5 }],
  2: [{ p: [-0.45, 2.95, -3.15], lines: ['ALARM KOTA!'], w: 1.9, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.15], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [-0.3, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [-0.25, 2.95, -3.15], lines: ['PASAR PAGI'], w: 1.9, bg: '#b5651d', fg: '#ffffff' }],
  6: [{ p: [-0.35, 2.95, -3.15], lines: ['LALU LINTAS'], w: 2.0, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [-0.05, 2.95, -3.15], lines: ['JANGAN BERDIRI TEGAK!'], w: 2.6 }],
  8: [{ p: [-0.3, 2.95, -3.15], lines: ['LUTUTKU KRAM!'], w: 2.0, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.35, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0, 2.95, -3.15], lines: ['BERDIRI SENDIRI BUKAN SOMBONG'], w: 2.8, bg: '#fff3d6', fg: '#1e8449' }],
  11: [fest(['FESTIVAL BINTANG!'], 2.15, '#c0392b', '#ffe66d')],
  12: [fest(['BINTANG MIRING!'], 2.2, '#f7c948', '#7e2418')],
  13: [fest(['TAK SAMPAI!'], 1.9, '#5d6d9e', '#ffffff')],
  14: [fest(['TAK SAMPAI!'], 1.9, '#2471a3', '#ffffff')],
  15: [fest(['TANGAN TAK SAMPAI!'], 2.15, '#46538a', '#ffffff')],
  16: [fest(['FESTIVAL BERHENTI…'], 2.15, '#46538a', '#ffffff')],
  17: [fest(['AKU BISA!'], 1.7, '#1e8449', '#ffe66d', -0.35)],
  18: [fest(['AKU LURUSKAN!'], 2.1, '#1e8449', '#ffffff')],
  19: [fest(['SEMUA JONGKOK KECUALI RAKA!'], 2.45, '#fff3d6', '#1e8449')],
  20: [fest(['TIM JONGKOK'], 1.3, '#2471a3', '#ffffff', -0.62),
       fest(['TIM BERDIRI'], 1.3, '#c0392b', '#ffe66d', 0.82)],
};
