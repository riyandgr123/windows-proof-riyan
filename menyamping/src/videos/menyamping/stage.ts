// Stage episode 09 "Semua Orang Wajib Jalan Menyamping…
// Kecuali Aku" (Raka). MEKANIK MENYAMPING: semua warga
// badan+wajah menghadap kamera (ry~0) tetapi BERGERAK
// MENYAMPING kiri-kanan seperti kepiting (vx 0,24-0,34,
// speed z~0,03), siklus jalan asli kit dengan fase langkah
// dari jarak nyata (phase=dist/stepLen) + jejak kaki
// menyamping + panah tanah di props agar terbaca di still
// berpasangan (x warga berubah jelas antar frame pasangan).
// Hero Raka satu-satunya jalan LURUS memanjang (vx=0,
// speed z 0,28-0,42, menghadap arah jalan/kamera), kecuali
// beat 8 mencoba menyamping: oleng + jatuh duduk (sit
// wobble kit ep07) dan beat 18 klimaks profil 3/4 di papan
// sempit menyeberangi sungai membawa bendera emas di tangan
// asli kit (pola profil beat18 ep05/ep08 yang lulus).
// SEMUA menapak tanah baseY=0 + bayangan kontak, TANPA
// panggung, TANPA topi/aksesori kepala (polisi rompi saja),
// TANPA balon kata/mulut overlay, TANPA lengan/kaki prop.
// Papan satu-dua baris utuh jauh dari tepi, staging renggang.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; hopPhase?: number;
  wobble?: boolean;   // hero beat 8: oleng lalu jatuh duduk (sit kit)
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.03, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx, sama
// ep05/ep07/ep08) untuk fase langkah dan simulasi kontak.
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
// Warga menyamping: wajah menghadap kamera, bergerak vx
// menyamping, nod kecil. vx wajib |vx|>=0,22 agar x berubah
// >=0,6 antar frame still berpasangan (terbaca menyamping).
const w = (who: string, x: number, z: number, expr: string, vx: number, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, 0.03, { vx, nod: -0.05, ...extra });
// Hero jalan lurus memanjang menghadap kamera/arah jalan.
const hero = (x: number, z: number, expr: string, speed = 0.32, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { vx: 0, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0: barisan warga menyamping kanan + papan
  // aturan besar, hero BESAR kiri jalan lurus ke kamera
  1: [hero(-0.68, -0.85, 'wow', 0.3, { lookAmp: 0.5 }),
    w('leo', 0.1, -1.6, 'grin', 0.24),
    w('maya', 0.9, -2.7, 'smile', -0.22)],
  // 2 harga <10 dtk: lonceng kota + warga menyamping menatap
  // hero yang jalan lurus (menara alarm kanan jauh di props)
  2: [hero(-0.7, -0.9, 'worried', 0.3, { lookAmp: 0.85, tremble: true }),
    w('dad', 0.55, -1.7, 'angry', -0.24, { ry: -0.18 }),
    w('leo', -0.25, -2.75, 'wow', 0.28, { ry: 0.15 })],
  // 3 antre roti menyamping berbaris: tiga warga sebaris
  // bergeser menyamping searah, hero jalan lurus melewati
  3: [w('leo', -0.55, -1.7, 'smile', 0.22),
    w('maya', -0.08, -2.2, 'grin', 0.22),
    w('sam', 0.58, -3.3, 'smile', 0.22),
    hero(-1.25, -0.9, 'wow', 0.34, { lookAmp: 0.75 })],
  // 4 tukang roti (dad) menyamping bawa nampan di depan dada,
  // tangan asli IK di tepi nampan, wajah utuh di atasnya
  4: [c('dad', -0.65, -1.15, 'grin', 0.03, { vx: 0.27, nod: -0.08, handAmp: 0.01,
      hands: { l: [0.38, 0.95, 0.42], r: [-0.38, 0.95, 0.42] } }),
    hero(0.72, -0.95, 'wow', 0.32, { lookAmp: 0.75 })],
  // 5 nenek (mom) menyamping pelan bertongkat (tongkat props
  // menempel cast, tangan asli ke gagangnya), hero kagum
  5: [c('mom', -0.55, -1.3, 'grin', 0.03, { vx: 0.22, nod: -0.05, handAmp: 0.01,
      hands: { r: [-0.55, 0.85, 0.3] } }),
    hero(0.72, -0.95, 'wow', 0.32, { lookAmp: 0.85 })],
  // 6 debat A/B sebelum detik 20: papan JANGAN JALAN LURUS,
  // warga menyamping kiri vs hero jalan lurus kanan
  6: [w('leo', -0.95, -2.0, 'grin', 0.22),
    w('maya', -0.5, -2.9, 'smile', 0.22),
    hero(0.85, -0.9, 'wow', 0.3, { lookAmp: 0.7 })],
  // 7 polisi (dad+rompi props, tanpa topi) menyamping atur
  // lalu lintas, satu tangan asli menunjuk kendaraan
  7: [c('dad', -0.95, -1.65, 'grin', 0.03, { vx: 0.26, nod: -0.05, handAmp: 0.015,
      hands: { l: [0.42, 1.18, 0.55] } }),
    hero(0.72, -0.95, 'wow', 0.3, { lookAmp: 0.8 })],
  // 8 hero mencoba menyamping: oleng + jatuh duduk (sit
  // wobble), tangan asli melebar menjaga seimbang
  8: [c('kid', -0.4, -0.95, 'sad', 0.02, { vx: 0.1, wobble: true, lookAmp: 0.9,
      handAmp: 0.03, hands: { l: [0.62, 0.95, 0.1], r: [-0.62, 0.95, 0.1] } }),
    w('leo', 0.35, -1.95, 'wow', 0.22)],
  // 9 sekolah: guru (mrsgreen) + teman menyamping tertawa,
  // hero jalan lurus sendiri di depan
  9: [w('mrsgreen', -0.68, -2.0, 'laugh', -0.22),
    w('leo', 0.95, -1.85, 'laugh', -0.22),
    hero(-0.25, -0.85, 'sad', 0.3, { lookAmp: 0.9 })],
  // 10 ibu menyamping pelan kalimat tanaman, senja teras
  10: [w('mom', -0.95, -1.45, 'smile', 0.22, { handAmp: 0.02,
      hands: { l: [0.34, 0.92, 0.4] } }),
    hero(0.6, -0.95, 'neutral', 0.28, { lookAmp: 0.55 })],
  // 11 festival sungai: bendera emas di seberang (props kanan
  // jauh), warga menyamping di tepi sungai dekat, hero kiri
  11: [hero(-0.82, -0.9, 'wow', 0.3, { lookAmp: 0.9, nod: -0.2 }),
    w('maya', -0.05, -1.55, 'grin', 0.22),
    w('sam', 0.85, -2.35, 'smile', -0.22)],
  // 12 papan sempit memanjang hanya muat jalan lurus: warga
  // menyamping menatap papan, hero di ujung papan dekat
  12: [hero(-0.55, -0.85, 'wow', 0.26, { lookAmp: 0.9, nod: -0.25 }),
    w('dad', 0.35, -1.6, 'worried', 0.24, { ry: -0.15 }),
    w('leo', 1.0, -3.0, 'wow', -0.22)],
  // 13 warga menyamping mencoba menyeberang: maya di awal
  // papan bergeser menyamping kakinya keluar papan, sam
  // antre menyamping di tepi, hero menonton
  13: [c('maya', 0.62, -2.42, 'scared', 0.0, { vx: -0.22, tremble: true, nod: -0.05 }),
    w('sam', 0.0, -1.7, 'scared', -0.22),
    hero(-1.05, -0.8, 'worried', 0.22, { lookAmp: 0.9 })],
  // 14 polisi menyamping berputar-putar di ujung jembatan
  // (spin osilasi, wajah tetap terbaca), tetap tak bisa
  14: [c('dad', 0.15, -1.82, 'angry', 0.0, { vx: 0, spin: 1, sway: 0.06,
      tremble: true, handAmp: 0.015, hands: { l: [0.42, 1.18, 0.55] } }),
    hero(-0.85, -0.8, 'worried', 0.22, { lookAmp: 0.85 })],
  // 15 nenek + warga berbaris menyamping di tepi sungai,
  // festival terancam batal
  15: [c('mom', -0.55, -1.6, 'scared', 0.03, { vx: 0.22, handAmp: 0.01,
      hands: { r: [-0.55, 0.85, 0.3] } }),
    w('maya', 0.35, -1.95, 'scared', 0.22),
    hero(-0.95, -0.75, 'worried', 0.2, { lookAmp: 0.9 })],
  // 16 semua terdiam menatap bendera emas di seberang
  16: [w('dad', 0.55, -1.7, 'sad', -0.22),
    hero(-0.85, -0.8, 'sad', 0.2, { lookAmp: 0.9, nod: -0.2 })],
  // 17 hero sadar: satu tangan asli menunjuk papan/bendera,
  // warga menyamping menoleh
  17: [c('kid', -0.5, -0.9, 'wow', 0.2, { vx: 0, lookAmp: 0.95, nod: -0.15,
      handAmp: 0.02, hands: { l: [0.34, 1.0, 0.42], r: [-0.465, 0.54, 0.16] } }),
    w('leo', 0.75, -1.9, 'scared', -0.24),
    w('maya', -0.15, -2.75, 'worried', 0.22)],
  // 18 KLIMAKS profil 3/4: hero jalan lurus memanjang di
  // papan sempit menyeberangi sungai (z berubah jelas),
  // bendera emas di kedua tangan asli kit, wajah bebas;
  // warga saksi menyamping di tepi dekat kiri-kanan
  18: [c('kid', 0.02, -3.18, 'grin', 0.42, { vx: 0.09, ry: 0.6, lookAmp: 0.25,
      nod: -0.08, handAmp: 0.008,
      hands: { l: [0.14, 1.02, 0.34], r: [-0.12, 0.78, 0.3] } }),
    w('sam', 0.45, -1.9, 'wow', 0.22)],
  // 19 festival dimulai: bendera emas tertancap (props),
  // hero satu tangan naik, warga menyamping bersorak
  19: [c('kid', -0.68, -0.9, 'grin', 0.28, { vx: 0, lookAmp: 0.5, handAmp: 0.015,
      hands: { l: [0.3, 1.32, 0.28], r: [-0.465, 0.54, 0.16] } }),
    w('leo', 0.35, -1.6, 'grin', 0.26),
    w('maya', 1.1, -2.6, 'smile', -0.22)],
  // 20 dua kubu: kiri tim menyamping, kanan hero tim jalan
  // lurus, bendera emas tertancap di tengah (props)
  20: [w('leo', -1.05, -1.65, 'grin', 0.22),
    w('sam', -0.35, -2.7, 'smile', -0.22),
    hero(0.72, -0.95, 'grin', 0.3, { lookAmp: 0.5 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Sungai + papan sempit + bendera emas festival. Sungai
// strip z -3,4..-2,2, papan lebar 0,55 pusat x0,15 dari
// z-3,6..-1,9 (permukaan y0,04, kaki menapak baseY=0,
// bayangan kontak di atas papan). Bendera emas tertancap
// di seberang (1,05,-3,55) beat 11-17, di tangan hero
// beat 18, tertancap tepi dekat (0,42,-1,55) beat 19-20.
export const RIVER = { z0: -3.4, z1: -2.2 };
export const PLANK = { cx: 0.15, w: 0.55, z0: -3.6, z1: -1.9, topY: 0.04 };
export const FLAG_FAR: [number, number, number] = [0.55, 0, -3.55];
export const FLAG_NEAR: [number, number, number] = [0.3, 0, -1.5];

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
  const baseY = 0; // semua menapak tanah/papan, tanpa panggung
  // Jatuh duduk beat 8: sit kit berosilasi (pola wobble ep07)
  const sit = cast.wobble ? 0.38 + 0.52 * (0.5 + 0.5 * Math.sin(t * 2.3 - 1.1)) : 0;
  const px = cast.p[0] + vx * tMove;
  const pz = cast.p[2] + cast.speed * tMove;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  // Fase langkah dari jarak nyata; spin/wobble menambah fase
  // agar kaki tetap bergerak saat berputar/oleng di tempat.
  const phase = seed * 1.7 + dist / stepLen
    + (cast.spin ? t * 0.9 : 0) + (cast.wobble ? t * 0.7 : 0);
  const stride = (dist > 0.02 ? smooth(tMove / 0.3)
    : (cast.sway || cast.spin ? 0.55 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const handAmp = cast.handAmp ?? 0;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? [cast.hands.l[0] + Math.sin(t * 3.2 + seed) * handAmp,
      cast.hands.l[1] + Math.cos(t * 3.2 + seed) * handAmp, cast.hands.l[2]] as
      [number, number, number] : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * 3.2 + seed) * handAmp, cast.hands.r[2]] as
      [number, number, number] : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + swayX + trembleX, baseY, pz],
    // Berputar-putar beat 14: osilasi +-0,85 rad, wajah tetap
    // terbaca di kedua frame still (tidak membelakangi kamera)
    ry: cast.ry + (cast.spin ? Math.sin(t * 3.1) * 0.85 : 0)
      + (cast.wobble ? Math.sin(t * 3.6 + 0.6) * 0.2 : 0)
      + (cast.sway && !cast.spin ? Math.sin(t * 2.6 + seed * 2.1) * 0.1 * (1 - fall) : 0),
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
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 ? 0.05 : 0,
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit,
    hands: liveHands,
    arms: undefined,
    pitch: (cast.pitch ?? 0) + (cast.wobble ? 0.18 : 0),
    roll: (cast.roll ?? 0) + (cast.wobble ? Math.sin(t * 3.6) * 0.3 : 0),
    nod: cast.nod ?? 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: sungai/festival 11-20 bertiang
// KIRI-BAWAH (x-0,85, y2,70, z-2,85) jauh dari bendera emas
// kanan; non-festival bertiang y2,95 z-3,15. Satu-dua baris
// utuh, jauh dari tepi, tidak tertutup objek (simulasi).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
const fest = (lines: string[], w: number, bg: string, fg: string,
  x = -0.85, y = 2.7): Sign =>
  ({ p: [x, y, -2.85], lines, w, bg, fg, post: true, hang: false });
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.05, 2.95, -3.15], lines: ['SEMUA JALAN MENYAMPING!'], w: 2.6 }],
  2: [{ p: [-0.45, 2.95, -3.15], lines: ['LONCENG KOTA!'], w: 1.9, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.22, 2.95, -3.15], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [-0.3, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [-0.25, 2.95, -3.15], lines: ['PASAR PAGI'], w: 1.9, bg: '#b5651d', fg: '#ffffff' }],
  6: [{ p: [-0.05, 2.95, -3.15], lines: ['JANGAN JALAN LURUS!'], w: 2.2 }],
  7: [{ p: [-0.15, 2.95, -3.15], lines: ['LALU LINTAS'], w: 2.0, bg: '#2471a3', fg: '#ffffff' }],
  8: [{ p: [-0.3, 2.95, -3.15], lines: ['AKU OLENG!'], w: 1.9, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.35, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0, 2.95, -3.15], lines: ['BUKAN MEMBANGKANG, NAK'], w: 2.7, bg: '#fff3d6', fg: '#1e8449' }],
  11: [fest(['FESTIVAL SUNGAI!'], 1.8, '#c0392b', '#ffe66d')],
  12: [fest(['PAPAN SEMPIT!'], 1.75, '#f7c948', '#7e2418')],
  13: [fest(['KAKI KELUAR PAPAN!'], 1.85, '#5d6d9e', '#ffffff')],
  14: [fest(['BERPUTAR-PUTAR!'], 1.8, '#2471a3', '#ffffff')],
  15: [fest(['TERANCAM BATAL!'], 1.8, '#46538a', '#ffffff')],
  16: [fest(['BENDERA DI SEBERANG!'], 1.9, '#46538a', '#ffffff')],
  17: [fest(['AKU BISA LURUS!'], 1.75, '#1e8449', '#ffe66d')],
  18: [fest(['AKU BAWA BENDERANYA!'], 1.7, '#1e8449', '#ffffff', -0.4, 2.7)],
  19: [fest(['SEMUA MENYAMPING', 'KECUALI RAKA!'], 1.85,
    '#fff3d6', '#1e8449', -0.85, 2.78)],
  20: [fest(['TIM MENYAMPING'], 1.25, '#2471a3', '#ffffff', -0.62, 2.82),
       fest(['TIM JALAN LURUS'], 1.25, '#c0392b', '#ffe66d', -0.62, 2.22)],
};
