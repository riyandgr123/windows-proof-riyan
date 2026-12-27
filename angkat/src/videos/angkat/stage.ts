// Stage episode 08 "Semua Orang Wajib Angkat Tangan… Kecuali
// Aku" (Raka). MEKANIK ANGKAT TANGAN: IK `hands` kit ASLI
// target lurus ke atas yang TERJANGKAU (<=0,95x panjang lengan
// dari bahu; pelajaran ep07 rev1: arms.flex/target tak
// terjangkau ter-render mengepal di dada). Kedua lengan warga
// tegak ke atas di SETIAP beat, tangan di samping kepala
// (x=+-0,92*xo) tidak menutup wajah sendiri/orang lain.
// Hero Raka kedua tangan BEBAS di bawah (target IK rendah di
// samping badan) kecuali beat 8 mencoba angkat lalu turun
// sendiri (droop berosilasi, bahu pegal). Hero SELALU menapak
// tanah baseY=0 (veto ep07 beat18 melayang di panggung:
// TIDAK ada panggung di episode ini). TANPA topi/aksesori
// kepala, TANPA balon kata/mulut overlay, TANPA lengan/kaki
// prop (veto ep03-07). Balon udara festival selalu bertali:
// tali gondola->pasak (11,19,20), putus meluncur rendah
// (12-17), ditangkap tangan asli hero profil + diikat ke
// pasak (18, jarak tangan-tali terukur simulasi).
// Walk = fase langkah dari jarak nyata (phase=dist/stepLen).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; hopPhase?: number;
  droop?: boolean;    // hero beat 8: tangan naik lalu turun sendiri
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.2, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx, sama
// ep05/ep07) untuk fase langkah dan simulasi kontak tangan.
export const STEP_LEN: Record<string, number> = {
  kid: 0.5, dad: 0.56, mom: 0.5, leo: 0.38, maya: 0.46,
  sam: 0.48, nina: 0.48, mrsgreen: 0.42,
};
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
// IK hands kit target lokal. Warga: KEDUA tangan lurus ke
// atas setinggi dahi di samping kepala, wajah utuh.
type Hands = { l: [number, number, number]; r: [number, number, number] };
const upHands = (who: string, f = 0.9): Hands => {
  const d = DIM[who];
  const y = d.sh + d.arm * f;
  return { l: [d.xo * 0.92, y, 0.06], r: [-d.xo * 0.92, y, 0.06] };
};
// Hero: kedua tangan bebas rendah di samping badan.
const freeHands: Hands = { l: [0.44, 0.58, 0.12], r: [-0.44, 0.58, 0.12] };
// Warga angkat tangan: wajah menghadap kamera, nod kecil,
// tangan bergoyang halus (pegal) tanpa turun.
const w = (who: string, x: number, z: number, expr: string, speed = 0.18, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, speed, { hands: upHands(who), nod: -0.08, handAmp: 0.02, ...extra });
const hero = (x: number, z: number, expr: string, speed = 0.3, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { hands: freeHands, handAmp: 0.015, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0: hero BESAR depan kiri tangan bebas,
  // kerumunan warga tangan ke atas mengisi latar kanan
  1: [hero(-0.55, -0.35, 'wow', 0.3, { lookAmp: 0.5 }),
    w('leo', 0.55, -1.15, 'grin', 0.2),
    w('maya', 0.9, -2.2, 'smile', 0.18),
    w('sam', -0.05, -2.55, 'grin', 0.18),
    w('nina', 0.6, -3.35, 'smile', 0.18)],
  // 2 alarm: warga tangan ke atas menatap hero tangan bebas
  2: [hero(-0.62, -0.55, 'worried', 0.3, { lookAmp: 0.85, tremble: true }),
    w('dad', 0.55, -1.6, 'angry', 0.06, { ry: -0.35 }),
    w('leo', 0.92, -2.7, 'wow', 0.12, { ry: -0.3 }),
    w('maya', -0.02, -2.95, 'wow', 0.12, { ry: 0.3 })],
  // 3 antre roti diagonal 4 orang tangan ke atas berbaris
  3: [w('leo', -0.92, -1.15, 'smile', 0.06, { ry: 0.55, vx: 0.05 }),
    w('maya', -0.52, -1.9, 'grin', 0.06, { ry: 0.55, vx: 0.05 }),
    w('sam', -0.12, -2.65, 'smile', 0.06, { ry: 0.55, vx: 0.05 }),
    w('nina', 0.28, -3.4, 'smile', 0.06, { ry: 0.55, vx: 0.05 }),
    hero(0.74, -0.55, 'wow', 0.34, { lookAmp: 0.75 })],
  // 4 tukang roti: nampan diseimbangkan DI ATAS KEPALA
  // dipegang dua tangan asli yang tegak ke atas (props
  // nampan persis di titik tangan ini), wajah utuh di bawah
  4: [c('sam', -0.48, -1.05, 'grin', 0.08, { ry: 0.35, nod: -0.12, handAmp: 0.012,
      hands: { l: [0.34, 1.26, 0.1], r: [-0.34, 1.26, 0.1] } }),
    hero(0.62, -0.6, 'wow', 0.32, { lookAmp: 0.75 }),
    w('maya', 0.82, -2.9, 'smile', 0.14)],
  // 5 nenek tangan ke atas gemetar (handAmp besar), hero kagum
  5: [w('mom', -0.52, -1.15, 'grin', 0.08, { ry: 0.3, tremble: true, handAmp: 0.02 }),
    hero(0.64, -0.65, 'wow', 0.32, { lookAmp: 0.85 }),
    w('sam', 0.85, -2.9, 'smile', 0.16)],
  // 6 polisi tangan tegak ke langit mengatur kendaraan
  6: [w('dad', -0.05, -1.5, 'grin', 0.04, { ry: 0.3, handAmp: 0.02 }),
    hero(-0.64, -0.6, 'wow', 0.18, { lookAmp: 0.8 }),
    w('leo', 0.9, -3.0, 'smile', 0.14)],
  // 7 papan aturan JANGAN TURUNKAN TANGAN!
  7: [hero(-0.65, -0.6, 'wow', 0.3, { lookAmp: 0.6 }),
    w('leo', 0.55, -1.7, 'grin', 0.18),
    w('maya', 0.85, -2.75, 'smile', 0.18)],
  // 8 hero mencoba angkat tangan: naik lalu TURUN SENDIRI
  // berosilasi (droop), bahu pegal; warga tangan tetap tegak
  8: [c('kid', -0.35, -0.7, 'sad', 0.05, { droop: true, lookAmp: 0.9, handAmp: 0.02,
      hands: upHands('kid', 0.9) }),
    w('leo', 0.8, -1.9, 'wow', 0.08),
    w('maya', -0.95, -2.9, 'wow', 0.08)],
  // 9 sekolah: teman + guru tangan ke atas tertawa ke hero
  9: [w('leo', -0.95, -1.65, 'laugh', 0.05, { ry: 0.35, handAmp: 0.02 }),
    w('maya', 0.85, -1.75, 'laugh', 0.05, { ry: -0.35, handAmp: 0.02 }),
    w('nina', 0.35, -2.6, 'laugh', 0.05, { ry: -0.25, handAmp: 0.02 }),
    w('mrsgreen', -0.75, -2.95, 'neutral', 0.04, { ry: 0.3 }),
    hero(-0.3, -0.45, 'sad', 0.28, { lookAmp: 0.9 })],
  // 10 ibu tangan ke atas kalimat tanaman, senja teras
  10: [w('mom', -0.55, -1.3, 'smile', 0.05, { ry: 0.35, handAmp: 0.03 }),
    hero(0.5, -0.7, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: balon udara raksasa terikat pasak, warga
  // tangan ke atas, hero tangan bebas kagum
  11: [hero(-0.78, -0.6, 'wow', 0.32, { lookAmp: 0.9, nod: -0.25 }),
    w('maya', 0.85, -1.35, 'grin', 0.16, { handAmp: 0.02 }),
    w('sam', -0.85, -2.7, 'smile', 0.14),
    w('leo', 0.9, -3.0, 'grin', 0.14)],
  // 12 tali putus: balon meluncur turun, polisi panik tangan tegak
  12: [hero(-0.8, -0.6, 'wow', 0.18, { lookAmp: 0.9, nod: -0.3 }),
    w('dad', 0.45, -1.4, 'scared', 0.03, { ry: -0.25, tremble: true, handAmp: 0.02 }),
    w('leo', 0.9, -3.0, 'scared', 0.12)],
  // 13 warga tangan ke atas, ujung tali RENDAH meluncur di
  // depan kaki mereka — tangan tegak jauh dari tali rendah
  13: [w('maya', -0.28, -1.35, 'scared', 0.03, { ry: 0.25, handAmp: 0.02 }),
    w('sam', 0.48, -1.45, 'scared', 0.03, { ry: -0.25, handAmp: 0.02 }),
    w('dad', 0.92, -2.75, 'worried', 0.03, { ry: -0.4 }),
    hero(-0.82, -0.5, 'worried', 0.16, { lookAmp: 0.9 })],
  // 14 polisi tangan ke atas paling tegak, tali rendah lewat
  14: [w('dad', 0.1, -1.35, 'angry', 0.03, { ry: -0.2, tremble: true, handAmp: 0.02 }),
    w('nina', -0.62, -2.1, 'scared', 0.08, { ry: 0.35 }),
    hero(-0.82, -0.55, 'worried', 0.16, { lookAmp: 0.85 })],
  // 15 nenek + warga berbaris tangan ke atas, tali lewat kaki
  15: [w('mom', -0.35, -1.35, 'scared', 0.03, { ry: 0.25, tremble: true, handAmp: 0.02 }),
    w('maya', 0.45, -1.45, 'scared', 0.03, { ry: -0.25, handAmp: 0.02 }),
    w('sam', 0.8, -2.3, 'worried', 0.03, { ry: -0.4 }),
    hero(-0.84, -0.5, 'worried', 0.14, { lookAmp: 0.9 })],
  // 16 festival berhenti: semua sedih tangan tetap tegak
  16: [w('dad', 0.62, -1.45, 'sad', 0.04, { handAmp: 0.015 }),
    w('maya', -0.45, -1.55, 'sad', 0.04, { handAmp: 0.015 }),
    hero(-0.87, -0.55, 'sad', 0.16, { lookAmp: 0.9 })],
  // 17 hero sadar: tangan bebasnya terangkat separuh menunjuk
  // tali rendah, lampu ide di samping kepala
  17: [c('kid', -0.45, -0.7, 'wow', 0.16, { lookAmp: 0.95, nod: -0.15, handAmp: 0.03,
      hands: { l: [0.5, 0.95, 0.3], r: [-0.44, 0.58, 0.12] } }),
    w('leo', 0.68, -2.0, 'scared', 0.08),
    w('maya', 0.9, -3.0, 'worried', 0.08)],
  // 18 KLIMAKS PROFIL samping (pola beat18 ep05 yang lulus):
  // hero menapak TANAH (baseY=0) profil ry1,25 menghadap tali,
  // KEDUA tangan asli IK menggenggam tali rendah di depan
  // dada; tali menerus ke pasak di kanan; wajah profil bebas
  // tali/balon; warga tangan ke atas di samping menyaksikan
  18: [c('kid', -0.55, -1.15, 'grin', 0.01, { ry: 1.25, lookAmp: 0.2, nod: -0.1,
      handAmp: 0.01, hands: { l: [0.22, 0.98, 0.38], r: [-0.22, 0.9, 0.38] } }),
    w('maya', 0.88, -2.5, 'wow', 0.05, { ry: -0.4, handAmp: 0.02 }),
    w('sam', -0.95, -2.65, 'wow', 0.05, { ry: 0.4, handAmp: 0.02 })],
  // 19 balon naik lagi terikat pasak: semua bersorak tangan
  // ke atas, hero tangan bebas melambai rendah
  19: [c('kid', -0.62, -0.65, 'grin', 0.3, { lookAmp: 0.5, handAmp: 0.02,
      hands: { l: [0.52, 0.92, 0.22], r: [-0.44, 0.58, 0.12] } }),
    w('leo', 0.55, -1.35, 'grin', 0.14, { ry: -0.3, handAmp: 0.02 }),
    w('maya', 0.9, -2.6, 'smile', 0.14, { ry: -0.4, handAmp: 0.02 }),
    w('sam', -0.88, -2.7, 'smile', 0.12, { ry: 0.4, handAmp: 0.02 })],
  // 20 dua kubu: kiri tim angkat tangan, kanan hero tangan bebas
  20: [w('leo', -0.88, -1.6, 'grin', 0.16, { handAmp: 0.02 }),
    w('sam', -0.5, -2.7, 'smile', 0.16, { handAmp: 0.02 }),
    hero(0.62, -0.8, 'grin', 0.32, { lookAmp: 0.5 }),
    w('nina', 0.95, -2.2, 'smile', 0.14, { handAmp: 0.02 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Balon udara festival + tali. Pasak tanah tetap di
// [0,55, 0, -1,05]. Beat 11/19/20 tali gondola->pasak utuh;
// 12 tali putus ujung meluncur turun ke rendah; 13-17 ujung
// tali rendah (y~0,45) meluncur di depan kaki warga yang
// tangannya tegak; 18 tali melewati PERSIS kedua tangan
// hero profil lalu ke pasak (terikat), balon naik lagi.
export const BALLOON_R = 0.8;
export const STAKE: [number, number, number] = [0.55, 0.32, -1.05];
export type Balloon = {
  center: [number, number, number]; gondola: [number, number, number];
  ropeEnd: [number, number, number]; tied: boolean; tilt: number;
};
export const balloonAt = (shot: number, t: number): Balloon => {
  const sway = Math.sin(t * 1.4) * 0.05;
  switch (shot) {
    case 11: case 19: case 20:
      return { center: [0.55 + sway, 3.3, -2.45], gondola: [0.55 + sway, 2.28, -2.45],
        ropeEnd: STAKE, tied: true, tilt: sway * 0.6 };
    case 12: { const k = smooth(t / 1.6);
      return { center: [lerp(0.55, 0.32, k) + sway, lerp(3.3, 2.72, k), -2.4],
        gondola: [lerp(0.55, 0.32, k) + sway, lerp(2.28, 1.72, k), -2.4],
        ropeEnd: [lerp(0.55, 0.1, k), lerp(0.32, 0.52, k), lerp(-1.05, -0.85, k)],
        tied: false, tilt: 0.22 * k }; }
    case 13: case 14: case 15:
      return { center: [0.3 + sway, 2.62, -2.38], gondola: [0.3 + sway, 1.64, -2.38],
        ropeEnd: [0.05 + Math.sin(t * 2.2) * 0.14, 0.46, -0.8],
        tied: false, tilt: 0.2 };
    case 16: case 17:
      return { center: [0.26 + sway, 2.48, -2.38], gondola: [0.26 + sway, 1.52, -2.38],
        ropeEnd: [0.0 + Math.sin(t * 1.6) * 0.1, 0.44, -0.82],
        tied: false, tilt: 0.24 };
    case 18: { const k = smooth((t - 0.3) / 1.8);
      return { center: [lerp(0.3, 0.5, k) + sway, lerp(2.55, 3.12, k), -2.42],
        gondola: [lerp(0.3, 0.5, k) + sway, lerp(1.58, 2.14, k), -2.42],
        ropeEnd: STAKE, tied: true, tilt: 0.22 * (1 - k) }; }
    default:
      return { center: [0.55, 3.3, -2.45], gondola: [0.55, 2.28, -2.45],
        ropeEnd: STAKE, tied: true, tilt: 0 };
  }
};
// Titik genggam tali beat 18 = tengah kedua tangan hero
// dunia (dihitung dari target IK + ry profil; simulasi
// memeriksa jarak tangan ke segmen tali gondola->pasak).
export const GRIP18: [number, number, number] = [-0.19, 0.94, -1.08];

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
  const baseY = 0; // semua menapak tanah, tanpa panggung/melayang
  const px = cast.p[0] + vx * tMove;
  const pz = cast.p[2] + cast.speed * tMove;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + dist / stepLen;
  const stride = (dist > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const handAmp = cast.handAmp ?? 0;
  // Droop beat 8: tangan hero naik ke atas lalu turun sendiri
  // berosilasi (pegal) — y tangan 1,40 -> 0,72 -> naik lagi.
  const droopK = cast.droop ? 0.5 + 0.5 * Math.sin(t * 2.6 - 0.6) : 0;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? [cast.hands.l[0] + Math.sin(t * 3.2 + seed) * handAmp,
      cast.hands.l[1] - droopK * 0.68 + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.l[2] + droopK * 0.1] as [number, number, number] : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.r[1] - droopK * 0.62 + Math.sin(t * 3.2 + seed) * handAmp,
      cast.hands.r[2] + droopK * 0.1] as [number, number, number] : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + swayX + trembleX, baseY, pz],
    ry: cast.ry + (cast.spin ? t * 2.6 : 0)
      + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 * (1 - fall) : 0),
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen,
    wave: 0,
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall,
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 ? 0.05 : 0,
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit: 0,
    hands: liveHands,
    arms: undefined,
    pitch: (cast.pitch ?? 0) + droopK * 0.12,
    roll: cast.roll ?? 0,
    nod: cast.nod ?? 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks SATU BARIS besar per beat: festival 11-20
// terpasang kiri atas (x-0,55, y3,22) bebas balon di kanan;
// non-festival bertiang y2,95. Semua utuh kedua frame still
// (proyeksi simulasi margin <0,92).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
const fest = (lines: string[], w: number, bg: string, fg: string, x = -0.55): Sign =>
  ({ p: [x, 3.22, -2.6], lines, w, bg, fg, post: false, hang: true });
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.1, 2.95, -3.15], lines: ['SEMUA ANGKAT TANGAN!'], w: 2.5 }],
  2: [{ p: [-0.45, 2.95, -3.15], lines: ['ALARM KOTA!'], w: 1.9, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.15], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [-0.3, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [-0.25, 2.95, -3.15], lines: ['PASAR PAGI'], w: 1.9, bg: '#b5651d', fg: '#ffffff' }],
  6: [{ p: [-0.35, 2.95, -3.15], lines: ['LALU LINTAS'], w: 2.0, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [-0.05, 2.95, -3.15], lines: ['JANGAN TURUNKAN TANGAN!'], w: 2.6 }],
  8: [{ p: [-0.3, 2.95, -3.15], lines: ['BAHUKU PEGAL!'], w: 2.0, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.35, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0, 2.95, -3.15], lines: ['TANGAN BEBAS BUKAN MALAS'], w: 2.8, bg: '#fff3d6', fg: '#1e8449' }],
  11: [fest(['FESTIVAL BALON!'], 2.15, '#c0392b', '#ffe66d')],
  12: [fest(['TALINYA PUTUS!'], 2.2, '#f7c948', '#7e2418')],
  13: [fest(['TAK TERTANGKAP!'], 2.1, '#5d6d9e', '#ffffff')],
  14: [fest(['TAK TERTANGKAP!'], 2.1, '#2471a3', '#ffffff')],
  15: [fest(['TALI LEWAT KAKI!'], 2.15, '#46538a', '#ffffff')],
  16: [fest(['FESTIVAL BERHENTI…'], 2.15, '#46538a', '#ffffff')],
  17: [fest(['AKU BISA!'], 1.7, '#1e8449', '#ffe66d')],
  18: [fest(['AKU IKAT TALINYA!'], 2.2, '#1e8449', '#ffffff')],
  19: [fest(['SEMUA ANGKAT TANGAN KECUALI RAKA!'], 2.45, '#fff3d6', '#1e8449', -0.35)],
  20: [fest(['TIM ANGKAT TANGAN'], 1.75, '#2471a3', '#ffffff', -0.68),
       fest(['TIM TANGAN BEBAS'], 1.7, '#c0392b', '#ffe66d', 0.68)],
};
