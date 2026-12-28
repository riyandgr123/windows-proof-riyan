// Stage episode 10 "Semua Orang Wajib Bergerak Sangat
// Pelan… Kecuali Aku" (Raka). MEKANIK SLOW-MOTION: semua
// warga bergerak SANGAT PELAN (speed 0,04-0,06, siklus jalan
// asli kit dengan fase langkah dari jarak nyata sehingga
// langkah + ayunan lengan benar-benar lambat; gerak warga
// diease tanh agar perpindahan antar frame still berpasangan
// <=0,15 walau beat panjang). Hero Raka (hoodie ungu,
// ransel kuning) satu-satunya bergerak NORMAL (speed
// 0,38-0,45; posisi berubah >=0,55 antar still).
// TANPA topi/aksesori kepala, TANPA prop dipegang tangan
// kecuali tali balon klimaks (kontak IK terukur), TANPA
// mulut overlay, TANPA balon kata, SEMUA menapak baseY=0 +
// bayangan kontak, TANPA panggung, staging renggang, wajah
// bebas oklusi (cek ray simulasi), tidak terpotong tepi.
// Balon merah selalu bertali ke tanah/tangan/tiang, tidak
// pernah melayang tanpa jangkar.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; hopPhase?: number;
  slow?: boolean;     // warga slow-motion: look/tangan ikut lambat
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.05, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx, sama
// ep05/ep07/ep08/ep09) untuk fase langkah dan simulasi kontak.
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
// Warga slow-motion: speed sangat rendah, nod kecil, look
// lambat; easing tanh di animateCast menahan perpindahan
// antar still <=0,15.
const w = (who: string, x: number, z: number, expr: string, speed = 0.05, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, speed, { vx: 0, slow: true, nod: -0.05, lookAmp: 0.3, ...extra });
// Hero bergerak normal (satu-satunya yang tidak slow-mo).
const hero = (x: number, z: number, expr: string, speed = 0.4, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { vx: 0, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0: papan aturan kayu besar + jam pasir
  // raksasa kanan, hero BESAR kiri bergerak normal, warga
  // kanan slow-motion nyaris diam antar still
  1: [hero(-0.68, -0.85, 'wow', 0.42, { lookAmp: 0.5 }),
    w('leo', 0.28, -1.7, 'grin', 0.05),
    w('maya', 1.12, -2.8, 'smile', 0.045)],
  // 2 harga <10 dtk: lonceng kota + lampu merah menyala,
  // warga slow-mo menatap hero yang bergerak normal
  2: [hero(-0.72, -0.9, 'worried', 0.4, { lookAmp: 0.85, tremble: true }),
    w('dad', 0.62, -1.7, 'angry', 0.05, { ry: -0.18 })],
  // 3 antre roti seperti siput: tiga warga slow-mo berbaris
  // diagonal, siput besar di tanah, hero normal melewati
  3: [w('leo', -0.48, -1.5, 'smile', 0.05),
    w('maya', 0.12, -2.65, 'grin', 0.045),
    w('sam', 1.0, -3.8, 'smile', 0.04),
    hero(-1.3, -0.9, 'wow', 0.42, { lookAmp: 0.75 })],
  // 4 tukang roti (dad, celemek saja TANPA nampan) menguap
  // super pelan: mulut wow + tangan asli menutup mulut
  // sangat lambat, wajah utuh di atas tangan
  4: [c('dad', -0.25, -1.35, 'wow', 0.045, { vx: 0, slow: true, nod: -0.12,
      handAmp: 0.01, hands: { l: [0.3, 1.42, 0.34] } }),
    hero(0.92, -0.95, 'wow', 0.4, { lookAmp: 0.75 })],
  // 5 nenek (mom, TANPA tongkat) menyeberang sangat pelan
  // di zebra cross, kendaraan menunggu di belakang
  5: [w('mom', -0.45, -1.45, 'grin', 0.045),
    hero(0.88, -0.95, 'wow', 0.4, { lookAmp: 0.85 })],
  // 6 debat A/B sebelum detik 20: papan JANGAN BERGERAK
  // CEPAT, warga slow-mo kiri vs hero normal kanan
  6: [w('leo', -0.52, -1.8, 'grin', 0.05),
    w('maya', 0.05, -3.0, 'smile', 0.045),
    hero(0.92, -0.9, 'wow', 0.42, { lookAmp: 0.7 })],
  // 7 polisi (dad+rompi, tanpa topi) mengatur lalu lintas
  // super pelan, satu tangan asli menunjuk kendaraan
  7: [c('dad', -0.42, -1.7, 'grin', 0.045, { vx: 0, slow: true, nod: -0.05,
      handAmp: 0.01, hands: { l: [0.42, 1.18, 0.55] } }),
    hero(0.88, -0.95, 'wow', 0.4, { lookAmp: 0.8 })],
  // 8 hero tidak sabaran: kakinya bergerak normal sendiri,
  // warga slow-mo menonton; garis gerak di samping hero
  8: [hero(-0.55, -0.95, 'worried', 0.45, { lookAmp: 0.9 }),
    w('leo', 0.55, -1.95, 'wow', 0.05)],
  // 9 sekolah: guru + teman tertawa sangat pelan (expr
  // laugh, gerak slow-mo), hero ngebut sendiri di depan
  9: [w('mrsgreen', 0.25, -2.45, 'laugh', 0.045),
    w('leo', 0.65, -1.65, 'laugh', 0.05),
    hero(-0.88, -0.85, 'sad', 0.4, { lookAmp: 0.9 })],
  // 10 ibu slow-mo kalimat tanaman, senja teras; satu
  // tangan asli terulur lambat
  10: [c('mom', -0.5, -1.5, 'smile', 0.045, { vx: 0, slow: true, nod: -0.05,
      handAmp: 0.01, hands: { l: [0.34, 0.92, 0.4] } }),
    hero(0.8, -0.95, 'neutral', 0.38, { lookAmp: 0.55 })],
  // 11 festival: balon merah besar lepas dari anak kecil
  // (leo), tali menjuntai sampai tanah di dekat kakinya
  11: [hero(-1.05, -1.0, 'wow', 0.4, { lookAmp: 0.9, nod: -0.2 }),
    w('leo', 0.55, -1.85, 'scared', 0.05)],
  // 12 balon terbang menjauh di atas gerbang, tali panjang
  // menjuntai ke tanah; hero + maya menatap
  12: [hero(-1.05, -1.0, 'worried', 0.38, { lookAmp: 0.9, nod: -0.25 }),
    w('maya', 0.75, -2.1, 'wow', 0.045)],
  // 13 warga mengejar sangat pelan, balon makin jauh kanan
  13: [w('maya', -0.15, -1.9, 'scared', 0.05),
    w('sam', 0.85, -2.9, 'scared', 0.045),
    hero(-1.15, -0.95, 'worried', 0.38, { lookAmp: 0.9 })],
  // 14 polisi menunjuk balon, langkah tetap siput
  14: [c('dad', -0.35, -1.8, 'angry', 0.04, { vx: 0, slow: true, nod: -0.15,
      handAmp: 0.01, hands: { l: [0.42, 1.35, 0.5] } }),
    hero(-1.08, -0.95, 'worried', 0.38, { lookAmp: 0.85 })],
  // 15 anak kecil menangis, nenek + warga terlalu pelan
  15: [w('leo', 0.15, -1.75, 'sad', 0.05),
    w('mom', 0.85, -2.75, 'scared', 0.04),
    hero(-1.1, -0.95, 'worried', 0.38, { lookAmp: 0.9 })],
  // 16 semua terdiam, balon hampir melewati gerbang sungai
  16: [w('dad', 0.65, -2.2, 'sad', 0.04),
    hero(-0.95, -0.95, 'sad', 0.38, { lookAmp: 0.9, nod: -0.2 })],
  // 17 hero sadar: satu tangan asli menunjuk balon
  17: [c('kid', -0.95, -0.95, 'wow', 0.4, { vx: 0, lookAmp: 0.95, nod: -0.15,
      handAmp: 0.02, hands: { l: [0.32, 1.08, 0.38], r: [-0.42, 0.62, 0.16] } }),
    w('leo', 0.35, -1.95, 'scared', 0.05),
    w('maya', 1.02, -3.0, 'worried', 0.045)],
  // 18 KLIMAKS SOLO profil 3/4: hero berlari normal
  // menangkap tali balon merah sebelum gerbang; tali dari
  // balon PERSIS ke tangan kiri asli hero (kontak IK)
  18: [c('kid', -0.35, -2.35, 'grin', 0.45, { vx: 0, ry: 0.55, lookAmp: 0.25,
      nod: -0.08, handAmp: 0,
      hands: { l: [0.34, 1.15, 0.3] } })],
  // 19 balon kembali tertambat tiang festival, ibu
  // tersenyum callback, hero satu tangan naik, anak senang
  19: [c('kid', -0.85, -0.9, 'grin', 0.4, { vx: 0, lookAmp: 0.5, handAmp: 0.015,
      hands: { l: [0.28, 1.24, 0.26], r: [-0.42, 0.62, 0.16] } }),
    w('leo', 0.05, -1.7, 'grin', 0.05),
    w('mom', 0.8, -2.7, 'smile', 0.045)],
  // 20 dua kubu: kiri tim pelan slow-mo, kanan hero tim
  // normal; balon tertambat tiang tengah-belakang
  20: [w('leo', -0.55, -1.6, 'grin', 0.05),
    w('sam', 0.15, -2.5, 'smile', 0.045),
    hero(1.0, -0.95, 'grin', 0.42, { lookAmp: 0.5 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

// Balon merah per beat festival: pusat dunia [x,y,z], jari,
// ujung tali [x,y,z] (tanah y=0 / tiang). Beat 18 balon
// lokal hero (lihat BALLOON18), tali ke tangan kiri hero.
// Balon tidak pernah tanpa jangkar tali.
export type Balloon = { c: [number, number, number]; r: number; anchor: [number, number, number] };
export const BALLOONS: Record<number, Balloon> = {
  11: { c: [0.75, 2.45, -2.3], r: 0.52, anchor: [0.45, 0, -1.8] },
  12: { c: [0.92, 2.65, -2.9], r: 0.5, anchor: [0.6, 0, -2.2] },
  13: { c: [1.1, 2.7, -3.3], r: 0.48, anchor: [0.82, 0, -2.7] },
  14: { c: [1.02, 2.7, -3.2], r: 0.48, anchor: [0.75, 0, -2.6] },
  15: { c: [1.14, 2.75, -3.5], r: 0.47, anchor: [0.88, 0, -2.9] },
  16: { c: [1.18, 2.8, -3.7], r: 0.46, anchor: [0.92, 0, -3.1] },
  17: { c: [1.05, 2.7, -3.4], r: 0.47, anchor: [0.8, 0, -2.8] },
  19: { c: [0.66, 2.55, -2.15], r: 0.5, anchor: [0.66, 1.15, -2.15] },
  20: { c: [1.05, 2.6, -3.3], r: 0.48, anchor: [1.05, 1.15, -3.3] },
};
// Beat 18 lokal hero: balon besar kanan-atas wajah, tali
// dari bawah balon PERSIS ke tangan kiri [0,34/1,15/0,30].
export const BALLOON18 = { c: [0.94, 2.3, 0.3] as [number, number, number], r: 0.52 };
// Tiang tambat balon beat 19-20 (jangkar tali).
export const BALLOON_POLE: Record<number, [number, number, number]> = {
  19: [0.66, 0, -2.15], 20: [1.05, 0, -3.3],
};
// Jam pasir raksasa objek aturan (beat 1/6/20) + siput.
export const HOURGLASS: Record<number, [number, number, number]> = {
  1: [1.25, 0, -4.0], 6: [-0.78, 0, -4.2], 20: [-0.95, 0, -4.3],
};
export const SNAIL: Record<number, [number, number, number]> = {
  1: [0.62, 0, -2.35], 3: [-0.85, 0, -2.2], 6: [-0.15, 0, -2.55],
  13: [0.35, 0, -1.35], 14: [0.3, 0, -1.6], 20: [-0.25, 0, -2.9],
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
  const baseY = 0; // semua menapak tanah, tanpa panggung
  // Warga slow-mo: waktu gerak diease tanh (mulai speed
  // nominal, makin membeku) agar perpindahan antar still
  // berpasangan <=0,15; fase langkah ikut jarak eased.
  const tMove = cast.slow ? 2.6 * Math.tanh(t / 2.6) : t;
  const px = cast.p[0] + vx * tMove;
  const pz = cast.p[2] + cast.speed * tMove;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + dist / stepLen;
  const stride = dist > 0.02 ? smooth(t / 0.3) : 0;
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const handAmp = cast.handAmp ?? 0;
  const oscF = cast.slow ? 0.45 : 3.2;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? [cast.hands.l[0] + Math.sin(t * oscF + seed) * handAmp,
      cast.hands.l[1] + Math.cos(t * oscF + seed) * handAmp, cast.hands.l[2]] as
      [number, number, number] : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * oscF + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * oscF + seed) * handAmp, cast.hands.r[2]] as
      [number, number, number] : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + trembleX, baseY, pz],
    ry: cast.ry,
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen,
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * (cast.slow ? 0.28 : 1.15) + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall: 0,
    lean: cast.speed > 0.38 ? 0.1 : cast.speed > 0.05 ? 0.05 : 0.015,
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit: 0,
    hands: liveHands,
    arms: undefined,
    pitch: cast.pitch ?? 0,
    roll: cast.roll ?? 0,
    nod: cast.nod ?? 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: satu-dua baris utuh jauh dari tepi,
// tidak tertutup balon/jam pasir/wajah (cek simulasi).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.4, 3.0, -3.3], lines: ['WAJIB BERGERAK', 'SANGAT PELAN!'], w: 2.5 }],
  2: [{ p: [-0.55, 2.95, -3.15], lines: ['LONCENG KOTA!'], w: 1.7, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.3], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [-0.05, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [0, 2.95, -3.3], lines: ['NENEK MENYEBERANG'], w: 2.2, bg: '#2471a3', fg: '#ffffff' }],
  6: [{ p: [0.35, 2.95, -3.3], lines: ['JANGAN BERGERAK CEPAT!'], w: 2.3 }],
  7: [{ p: [0, 2.95, -3.15], lines: ['LALU LINTAS'], w: 1.9, bg: '#2471a3', fg: '#ffffff' }],
  8: [{ p: [-0.4, 2.95, -3.15], lines: ['AKU TIDAK SABARAN!'], w: 2.1, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.2, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0.25, 3.0, -3.3], lines: ['YANG TERBURU-BURU', 'SELALU KETINGGALAN'], w: 2.5, bg: '#fff3d6', fg: '#1e8449' }],
  11: [{ p: [-0.7, 2.9, -3.6], lines: ['FESTIVAL BALON!'], w: 1.85, bg: '#c0392b', fg: '#ffe66d' }],
  12: [{ p: [-0.7, 2.9, -3.6], lines: ['BALON MENJAUH!'], w: 1.8, bg: '#f7c948', fg: '#7e2418' }],
  13: [{ p: [-0.7, 2.9, -3.6], lines: ['TERLALU PELAN!'], w: 1.8, bg: '#5d6d9e', fg: '#ffffff' }],
  14: [{ p: [-0.7, 2.9, -3.6], lines: ['LANGKAH SIPUT!'], w: 1.8, bg: '#2471a3', fg: '#ffffff' }],
  15: [{ p: [-0.7, 2.9, -3.6], lines: ['BALONKU LEPAS!'], w: 1.8, bg: '#46538a', fg: '#ffffff' }],
  16: [{ p: [-0.7, 2.95, -3.6], lines: ['HAMPIR LEWAT', 'GERBANG SUNGAI!'], w: 1.95, bg: '#46538a', fg: '#ffffff' }],
  17: [{ p: [-0.7, 2.9, -3.6], lines: ['AKU BISA MENGEJAR!'], w: 2.0, bg: '#1e8449', fg: '#ffe66d' }],
  18: [{ p: [0.35, 3.05, -4.8], lines: ['AKU TANGKAP TALINYA!'], w: 1.3, bg: '#1e8449', fg: '#ffffff' }],
  19: [{ p: [-0.95, 2.95, -3.6], lines: ['SEMUA PELAN', 'KECUALI RAKA!'], w: 2.0, bg: '#fff3d6', fg: '#1e8449' }],
  20: [{ p: [-0.3, 2.95, -3.6], lines: ['TIM PELAN'], w: 1.45, bg: '#2471a3', fg: '#ffffff' },
       { p: [-0.3, 2.35, -3.6], lines: ['TIM NORMAL'], w: 1.45, bg: '#c0392b', fg: '#ffe66d' }],
};
