// Stage episode 08 "Semua Orang Wajib Angkat Tangan… Kecuali
// Aku" (Raka). REVISI 1 (QC stills 63/100, veto pose/papan/
// wajah/tali/pasak/nampan/balon): MEKANIK ANGKAT TANGAN IK
// `hands` kit ASLI target 1,09x panjang lengan NYARIS VERTIKAL
// ke atas (stretch IK ~10% pola beat18 ep07 yang ter-render
// lurus meregang; target lama 0,90x membuat siku menekuk
// keluar = terbaca flex/menyerah, kepalan di bawah ubun-ubun).
// Tangan warga kini setinggi/ di atas ubun-ubun, lengan lurus
// tegak, x masuk 0,10 dari bahu agar tidak menutup wajah.
// Hero Raka kedua tangan BEBAS diagonal TURUN lurus ke samping
// paha (target 0,98x lengan; lama 0,86x siku menekuk keluar =
// T-pose horizontal). Beat 8 droop interpolasi tegak->bebas.
// Semua menapak tanah baseY=0 kecuali lompatan polisi beat 14
// (hover parabola ep05, bayangan kontak tetap di tanah).
// TANPA topi/aksesori kepala, TANPA balon kata/mulut overlay,
// TANPA lengan/kaki prop. Balon festival di KANAN (x~0,98),
// papan festival KIRI-BAWAH (x-0,88 y2,70) bebas balon/pohon;
// tali SELALU polyline menyambung gondola->(sag/ujung rendah/
// tangan hero)->pasak tertancap tanah. Walk = fase langkah
// dari jarak nyata (phase=dist/stepLen).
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
// IK hands kit target lokal REVISI 1. Warga: KEDUA tangan
// target 1,09x panjang lengan dari bahu, arah nyaris vertikal
// (masuk 0,10 ke tengah, maju 0,05): lengan lurus tegak,
// kepalan setinggi/di atas ubun-ubun, wajah utuh di antara
// kedua lengan. Stretch 10% = pola IK ep07 (shrug+stretch
// ter-render lurus), bukan shrug aneh.
type Hands = { l: [number, number, number]; r: [number, number, number] };
const upHands = (who: string, f = 1.09): Hands => {
  const d = DIM[who];
  const dx = Math.min(0.1, d.arm * 0.2);
  const dy = Math.sqrt(Math.max(0.05, (d.arm * f) ** 2 - dx ** 2 - 0.04 ** 2));
  const y = d.sh + dy;
  return { l: [d.xo - dx, y, 0.04], r: [-(d.xo - dx), y, 0.04] };
};
// Hero: kedua tangan bebas DIAGONAL TURUN lurus (0,98x
// lengan dari bahu kid) ke samping paha, sedikit keluar +
// maju: terbaca tangan bebas di bawah seperti thumbnail,
// bukan T-pose horizontal.
const freeHands: Hands = { l: [0.465, 0.54, 0.16], r: [-0.465, 0.54, 0.16] };
// Warga angkat tangan: wajah menghadap kamera, nod kecil,
// tangan bergoyang halus (pegal) tanpa turun.
const w = (who: string, x: number, z: number, expr: string, speed = 0.18, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, speed, { hands: upHands(who), nod: -0.08, handAmp: 0.012, ...extra });
const hero = (x: number, z: number, expr: string, speed = 0.3, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { hands: freeHands, handAmp: 0.015, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0 REVISI: hero BESAR depan kiri tangan bebas
  // diagonal turun, DUA warga (leo+mya) tangan tegak utuh di
  // kanan tidak tertutup hero, dua lagi renggang di latar
  1: [hero(-0.62, -0.4, 'wow', 0.3, { lookAmp: 0.5 }),
    w('leo', 0.42, -1.05, 'grin', 0.12),
    w('maya', 1.12, -2.6, 'smile', 0.06),
    w('sam', -0.02, -3.2, 'grin', 0.06)],
  // 2 alarm: warga tangan tegak menatap hero; menara alarm
  // kanan jauh (props x1,35) tidak tertutup kepala dad
  2: [hero(-0.68, -0.5, 'worried', 0.3, { lookAmp: 0.85, tremble: true }),
    w('dad', 0.32, -1.55, 'angry', 0.06, { ry: -0.3 }),
    w('leo', 0.95, -2.65, 'wow', 0.12, { ry: -0.3 }),
    w('maya', -0.12, -2.95, 'wow', 0.12, { ry: 0.3 })],
  // 3 antre roti menyamping renggang profil 3/4: wajah terpisah layar
  3: [w('leo', -0.9, -1.7, 'smile', 0.06, { ry: 0.9, vx: 0.04 }),
    w('maya', -0.28, -1.85, 'grin', 0.06, { ry: 0.9, vx: 0.04 }),
    w('sam', 0.34, -2.0, 'smile', 0.06, { ry: 0.9, vx: 0.04 }),
    hero(0.85, -0.45, 'wow', 0.34, { lookAmp: 0.75 })],
  // 4 tukang roti (dad tinggi): nampan JELAS DI ATAS KEPALA
  // celah 0,12 dari ubun-ubun (props y2,02), dipegang dua
  // tangan asli tegak di bawah tepinya (target y1,94, 1,06x
  // lengan), wajah utuh di bawah nampan
  4: [c('dad', -0.52, -1.05, 'grin', 0.08, { ry: 0.3, nod: -0.12, handAmp: 0.012,
      hands: { l: [0.4, 1.94, 0.12], r: [-0.4, 1.94, 0.12] } }),
    hero(0.66, -0.55, 'wow', 0.32, { lookAmp: 0.75 })],
  // 5 nenek tangan tegak gemetar, hero kagum
  5: [w('mom', -0.55, -1.15, 'grin', 0.08, { ry: 0.3, tremble: true, handAmp: 0.012 }),
    hero(0.66, -0.6, 'wow', 0.32, { lookAmp: 0.85 }),
    w('sam', -0.05, -3.15, 'smile', 0.08)],
  // 6 polisi (dad+rompi props) TERPISAH dari warga lain,
  // tangan tegak mengatur; rambu kecil di antara polisi-anak
  // (props x0,28) tidak menutup wajah siapa pun; leo kanan jauh
  6: [w('dad', -0.32, -1.6, 'grin', 0.04, { ry: 0.25, handAmp: 0.012 }),
    hero(-0.74, -0.55, 'wow', 0.18, { lookAmp: 0.8 }),
    w('leo', 0.95, -2.35, 'smile', 0.14)],
  // 7 papan aturan JANGAN TURUNKAN TANGAN!
  7: [hero(-0.58, -0.55, 'wow', 0.3, { lookAmp: 0.6 }),
    w('leo', -0.09, -1.45, 'grin', 0.12),
    w('maya', 1.02, -2.95, 'smile', 0.06)],
  // 8 hero mencoba angkat: tangan naik tegak lalu TURUN
  // SENDIRI ke posisi bebas diagonal (droop interpolasi)
  8: [c('kid', -0.35, -0.65, 'sad', 0.05, { droop: true, lookAmp: 0.9, handAmp: 0.012,
      hands: upHands('kid') }),
    w('leo', 0.18, -1.75, 'wow', 0.06),
    w('maya', 0.81, -2.5, 'wow', 0.05)],
  // 9 sekolah REVISI: dua teman tertawa renggang kiri-kanan,
  // wajah semua terpisah layar, anak kiri bebas lengan hero
  9: [w('leo', -1.12, -1.85, 'laugh', 0.05, { ry: 0.35, handAmp: 0.012 }),
    w('maya', 1.02, -1.7, 'laugh', 0.05, { ry: -0.35, handAmp: 0.012 }),
    hero(-0.22, -0.42, 'sad', 0.28, { lookAmp: 0.9 })],
  // 10 ibu tangan tegak kalimat tanaman, senja teras
  10: [w('mom', -0.58, -1.25, 'smile', 0.05, { ry: 0.35, handAmp: 0.03 }),
    hero(0.52, -0.65, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: balon kanan terikat pasak kanan-depan,
  // warga tengah-kiri tangan tegak, hero kiri tangan bebas
  11: [hero(-0.8, -0.55, 'wow', 0.32, { lookAmp: 0.9, nod: -0.25 }),
    w('maya', 0.35, -1.5, 'grin', 0.1, { handAmp: 0.012 }),
    w('sam', -0.25, -2.7, 'smile', 0.14),
    w('leo', 1.05, -3.1, 'grin', 0.06)],
  // 12 tali putus: balon meluncur turun, gondola tetap jauh
  // di atas/samping kepala polisi (tidak duduk di kepala)
  12: [hero(-0.74, -0.55, 'wow', 0.18, { lookAmp: 0.9, nod: -0.3 }),
    w('dad', 0.16, -1.5, 'scared', 0.03, { ry: -0.25, tremble: true, handAmp: 0.012 }),
    w('leo', 0.7, -2.75, 'scared', 0.12)],
  // 13 ujung tali RENDAH meluncur di depan kaki warga tangan
  // tegak; tali polyline gondola->sag->ujung menyambung penuh
  13: [w('maya', -0.42, -1.4, 'scared', 0.06, { ry: 0.25, handAmp: 0.012 }),
    w('sam', 0.42, -1.5, 'scared', 0.06, { ry: -0.25, handAmp: 0.012 }),
    w('dad', 0.15, -3.4, 'worried', 0.06, { ry: -0.35 }),
    hero(-0.86, -0.5, 'worried', 0.16, { lookAmp: 0.9 })],
  // 14 polisi MELOMPAT tangan tegak (hover parabola 0,34,
  // kedua frame still melayang di atas bayangan kontak),
  // tali rendah di depan kakinya tetap tak teraih
  14: [w('dad', 0.22, -1.45, 'angry', 0.03, { ry: -0.15, tremble: true,
      handAmp: 0.012, hover: 0.34, hopPhase: 0.078, pitch: 0.08 }),
    w('nina', -0.35, -2.35, 'scared', 0.08, { ry: 0.35 }),
    hero(-0.86, -0.52, 'worried', 0.16, { lookAmp: 0.85 })],
  // 15 nenek + warga berbaris tangan tegak, tali lewat kaki
  15: [w('mom', -0.45, -1.4, 'scared', 0.06, { ry: 0.25, tremble: true, handAmp: 0.012 }),
    w('maya', 0.3, -1.45, 'scared', 0.06, { ry: -0.25, handAmp: 0.012 }),
    w('sam', 0.95, -2.9, 'worried', 0.06, { ry: -0.4 }),
    hero(-0.86, -0.5, 'worried', 0.14, { lookAmp: 0.9 })],
  // 16 festival berhenti: semua sedih tangan tetap tegak
  16: [w('dad', 0.3, -1.55, 'sad', 0.04, { handAmp: 0.015 }),
    w('maya', -0.5, -1.6, 'sad', 0.04, { handAmp: 0.015 }),
    hero(-0.88, -0.52, 'sad', 0.16, { lookAmp: 0.9 })],
  // 17 hero sadar: satu tangan diagonal menunjuk tali rendah,
  // lampu ide bertiang di kiri (props), tangan lain bebas
  17: [c('kid', -0.48, -0.65, 'wow', 0.16, { lookAmp: 0.95, nod: -0.15, handAmp: 0.03,
      hands: { l: [0.5, 0.78, 0.36], r: [-0.465, 0.54, 0.16] } }),
    w('leo', 0.72, -2.35, 'scared', 0.05),
    w('maya', 0.3, -3.25, 'worried', 0.05)],
  // 18 KLIMAKS PROFIL: hero menapak tanah profil ry1,25,
  // KEDUA tangan asli IK vertex polyline tali gondola->
  // tangan->tangan->pasak kanan-depan; warga saksi renggang
  // kiri-latar + kanan-latar, wajah semua terbaca
  18: [c('kid', -0.55, -1.15, 'grin', 0.01, { ry: 1.25, lookAmp: 0.2, nod: -0.1,
      handAmp: 0.01, hands: { l: [0.22, 0.98, 0.38], r: [-0.22, 0.9, 0.38] } }),
    w('maya', 0.72, -2.85, 'wow', 0.05, { ry: -0.4, handAmp: 0.012 }),
    w('sam', -1.18, -2.4, 'wow', 0.05, { ry: 0.4, handAmp: 0.012 })],
  // 19 balon naik lagi terikat pasak: sorak tangan tegak,
  // hero satu tangan diagonal naik, papan penutup 2 baris kiri
  19: [c('kid', -0.66, -0.6, 'grin', 0.3, { lookAmp: 0.5, handAmp: 0.012,
      hands: { l: [0.52, 1.28, 0.28], r: [-0.465, 0.54, 0.16] } }),
    w('leo', 0.25, -1.4, 'grin', 0.14, { ry: -0.3, handAmp: 0.012 }),
    w('maya', 0.85, -2.9, 'smile', 0.14, { ry: -0.4, handAmp: 0.012 }),
    w('sam', -0.15, -2.8, 'smile', 0.12, { ry: 0.4, handAmp: 0.012 })],
  // 20 dua kubu: kiri tim angkat (leo+sam), kanan hero tim
  // tangan bebas; dua papan kubu bertingkat bebas balon
  20: [w('leo', -0.88, -1.6, 'grin', 0.16, { handAmp: 0.012 }),
    w('sam', -0.52, -2.65, 'smile', 0.16, { handAmp: 0.012 }),
    hero(0.58, -0.72, 'grin', 0.32, { lookAmp: 0.5 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Balon udara festival + tali REVISI 1: balon di KANAN
// (pusat x0,98, r0,68) jauh dari papan kiri; pasak tanah
// kanan-depan [0,82,0,44,-1,12] tertancap (props: tiang +
// kerucut terbenam + gundukan + bayangan kontak). Tali
// SELALU polyline menyambung: terikat gondola->sag->pasak
// (11,19,20), putus gondola->sag->ujung rendah berkain
// merah di depan kaki warga (12-17), klimaks gondola->
// kedua tangan hero->pasak (18). Gondola tidak pernah
// menyentuh kepala (jarak xz / celah vertikal di simulasi).
export const BALLOON_R = 0.68;
export const STAKE: [number, number, number] = [0.82, 0.44, -1.12];
export type Balloon = {
  center: [number, number, number]; gondola: [number, number, number];
  ropeMid: [number, number, number];
  ropeEnd: [number, number, number]; tied: boolean; tilt: number;
};
const sag = (a: [number, number, number], b: [number, number, number],
  k = 0.5, drop = 0.14): [number, number, number] =>
  [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - drop, lerp(a[2], b[2], k)];
export const balloonAt = (shot: number, t: number): Balloon => {
  const sway = Math.sin(t * 1.4) * 0.04;
  switch (shot) {
    case 11: case 19: {
      const g: [number, number, number] = [0.98 + sway, 2.3, -2.65];
      return { center: [0.98 + sway, 3.32, -2.65], gondola: g,
        ropeMid: sag(g, STAKE), ropeEnd: STAKE, tied: true, tilt: sway * 0.6 }; }
    case 20: {
      const g: [number, number, number] = [1.34 + sway, 2.26, -2.65];
      return { center: [1.34 + sway, 3.28, -2.65], gondola: g,
        ropeMid: sag(g, STAKE), ropeEnd: STAKE, tied: true, tilt: sway * 0.6 }; }
    case 12: { const k = smooth(t / 1.6);
      const g: [number, number, number] = [lerp(0.98, 0.9, k) + sway, lerp(2.3, 2.02, k), -2.62];
      const e: [number, number, number] = [lerp(STAKE[0], 0.3, k), lerp(STAKE[1], 0.52, k), lerp(STAKE[2], -0.88, k)];
      return { center: [g[0], g[1] + 1.02, -2.62], gondola: g,
        ropeMid: sag(g, e, 0.55, 0.18), ropeEnd: e, tied: false, tilt: 0.18 * k }; }
    case 13: case 14: case 15: {
      const g: [number, number, number] = [0.9 + sway, 2.03, -2.6];
      const e: [number, number, number] =
        [0.0 + Math.sin(t * 2.2) * 0.12, 0.46, -0.82];
      return { center: [0.9 + sway, 3.05, -2.6], gondola: g,
        ropeMid: [0.05, 0.9, -1.78], ropeEnd: e, tied: false, tilt: 0.16 }; }
    case 16: case 17: {
      const g: [number, number, number] = [0.88 + sway, 1.9, -2.6];
      const e: [number, number, number] =
        [0.0 + Math.sin(t * 1.6) * 0.1, 0.44, -0.82];
      return { center: [0.88 + sway, 2.92, -2.6], gondola: g,
        ropeMid: [0.02, 0.86, -1.78], ropeEnd: e, tied: false, tilt: 0.2 }; }
    case 18: { const k = smooth((t - 0.3) / 1.8);
      const g: [number, number, number] = [lerp(0.9, 0.98, k) + sway, lerp(1.98, 2.28, k), -2.62];
      return { center: [g[0], g[1] + 1.02, -2.62], gondola: g,
        ropeMid: sag(g, STAKE), ropeEnd: STAKE, tied: true, tilt: 0.18 * (1 - k) }; }
    default: {
      const g: [number, number, number] = [0.98, 2.3, -2.65];
      return { center: [0.98, 3.32, -2.65], gondola: g,
        ropeMid: sag(g, STAKE), ropeEnd: STAKE, tied: true, tilt: 0 }; }
  }
};
// Titik genggam tali beat 18 = tengah kedua tangan hero dunia.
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
  const baseY = 0; // semua menapak tanah, tanpa panggung
  // Lompatan parabola (beat 14 polisi): hover = amplitudo,
  // nol persis saat mendarat, bayangan kontak tetap di tanah.
  const hopFreq = 1.25 + cast.speed * 0.55;
  const hopH = (cast.hover ?? 0) > 0
    ? (cast.hover ?? 0) * Math.pow(Math.abs(Math.sin(
        Math.PI * (t * hopFreq + seed * 0.37 + (cast.hopPhase ?? 0)))), 0.85)
    : 0;
  const px = cast.p[0] + vx * tMove;
  const pz = cast.p[2] + cast.speed * tMove;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + dist / stepLen;
  const stride = (hopH > 0.02 ? 0.9
    : (dist > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0))) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const handAmp = cast.handAmp ?? 0;
  // Droop beat 8 REVISI: tangan hero interpolasi posisi tegak
  // -> posisi bebas diagonal turun (pegal), lengan tetap
  // lurus di kedua ujung, bukan mengepal di dada.
  const droopK = cast.droop ? 0.5 + 0.5 * Math.sin(t * 2.6 - 0.6) : 0;
  const droopTo = (h: [number, number, number], side: 'l' | 'r'):
    [number, number, number] => {
    const f = freeHands[side];
    return [lerp(h[0], f[0], droopK), lerp(h[1], f[1], droopK),
      lerp(h[2], f[2], droopK)];
  };
  const liveHands = cast.hands ? {
    l: cast.hands.l ? (() => { const h = droopTo(cast.hands.l, 'l');
      return [h[0] + Math.sin(t * 3.2 + seed) * handAmp,
        h[1] + Math.cos(t * 3.2 + seed) * handAmp, h[2]] as
        [number, number, number]; })() : undefined,
    r: cast.hands.r ? (() => { const h = droopTo(cast.hands.r, 'r');
      return [h[0] + Math.cos(t * 3.2 + seed) * handAmp,
        h[1] + Math.sin(t * 3.2 + seed) * handAmp, h[2]] as
        [number, number, number]; })() : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + swayX + trembleX, baseY + hopH, pz],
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
    hover: cast.hover ?? 0,
    kneel: 0,
    baseY,
    hopH,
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

// Papan teks per beat REVISI 1: festival 11-20 papan
// bertiang KIRI-BAWAH (x-0,88, y2,70, z-2,85) jauh dari
// balon kanan (x0,98) dan pohon tepi (x+-3,0): teks utuh
// terbaca kedua frame pasangan (cek tumpang tindih papan-
// balon-gondola-pohon-wajah di simulasi). Beat 19 papan
// penutup DUA BARIS besar; beat 20 dua papan kubu
// bertingkat (kiri atas, kanan bawah bebas gondola).
// Non-festival bertiang y2,95 seperti semula (lulus QC).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
const fest = (lines: string[], w: number, bg: string, fg: string,
  x = -0.82, y = 2.7): Sign =>
  ({ p: [x, y, -2.85], lines, w, bg, fg, post: true, hang: false });
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.1, 2.95, -3.15], lines: ['SEMUA ANGKAT TANGAN!'], w: 2.5 }],
  2: [{ p: [-0.45, 2.95, -3.15], lines: ['ALARM KOTA!'], w: 1.9, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.22, 2.95, -3.15], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [-0.3, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [-0.25, 2.95, -3.15], lines: ['PASAR PAGI'], w: 1.9, bg: '#b5651d', fg: '#ffffff' }],
  6: [{ p: [-0.35, 2.95, -3.15], lines: ['LALU LINTAS'], w: 2.0, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [-0.05, 2.95, -3.15], lines: ['JANGAN TURUNKAN TANGAN!'], w: 2.6 }],
  8: [{ p: [-0.3, 2.95, -3.15], lines: ['BAHUKU PEGAL!'], w: 2.0, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.35, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0, 2.95, -3.15], lines: ['TANGAN BEBAS BUKAN MALAS'], w: 2.8, bg: '#fff3d6', fg: '#1e8449' }],
  11: [fest(['FESTIVAL BALON!'], 1.75, '#c0392b', '#ffe66d')],
  12: [fest(['TALINYA PUTUS!'], 1.75, '#f7c948', '#7e2418')],
  13: [fest(['TAK TERTANGKAP!'], 1.75, '#5d6d9e', '#ffffff')],
  14: [fest(['TAK TERTANGKAP!'], 1.75, '#2471a3', '#ffffff')],
  15: [fest(['TALI LEWAT KAKI!'], 1.75, '#46538a', '#ffffff')],
  16: [fest(['FESTIVAL BERHENTI…'], 1.75, '#46538a', '#ffffff')],
  17: [fest(['AKU BISA!'], 1.55, '#1e8449', '#ffe66d')],
  18: [fest(['AKU IKAT TALINYA!'], 1.8, '#1e8449', '#ffffff')],
  19: [fest(['SEMUA ANGKAT TANGAN', 'KECUALI RAKA!'], 1.85,
    '#fff3d6', '#1e8449', -0.82, 2.78)],
  20: [fest(['TIM ANGKAT TANGAN'], 1.45, '#2471a3', '#ffffff', -0.64, 2.78),
       fest(['TIM TANGAN BEBAS'], 1.25, '#c0392b', '#ffe66d', 0.12, 2.24)],
};
