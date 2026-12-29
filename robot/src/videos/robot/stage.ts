// Stage episode 12 "Semua Berjalan Seperti Robot…
// Kecuali Aku" (Raka). Mekanik ROBOT: semua warga
// wajib berjalan seperti robot kaku — KEDUA lengan
// lurus ke depan sejajar dada (hands target l/r pola
// ep11, IK ~0,75x lengan), badan tegak pitch 0,
// kepala tidak menunduk/menoleh (nod 0, look 0),
// langkah patah-patah (fase langkah dikuantisasi
// 0,5 di animateCast, posisi maju pelan-sedang antar
// still berpasangan, TIDAK membeku patung). Hero Raka
// (hoodie ungu, ransel kuning) badannya LENTUR: jalan
// normal speed 0,38-0,45, bisa membungkuk/menoleh.
// Krisis festival: gerbang terkunci, tombol merah
// pembuka gerbang RENDAH cy 0,50 di pos berjangkar
// tanah; tangan warga robot setinggi dada selalu
// melewati DI ATAS tombol (terukur simulasi), anak
// kecil menunggu di balik gerbang, hero membungkuk
// lentur menekan tombol rendah di klimaks beat 18
// SOLO profil 3/4 (pitch membungkuk terbaca, tangan
// asli kontak permukaan tombol still akhir terukur).
// TANPA balok/garis gerak melayang, TANPA topi/
// aksesori kepala, TANPA prop dipegang tangan kecuali
// kontak klimaks tombol, TANPA balon kata, TANPA
// mulut overlay, TANPA panggung, SEMUA cast menapak
// baseY=0 + bayangan kontak (anak di balik gerbang
// juga baseY=0, p[1] ke kit = 0 pola revisi ep11).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; spinPhase?: number; hopPhase?: number;
  orbit?: { cx: number; cz: number; r: number; phase: number; speed: number };
  stopAt?: number; robot?: boolean; bend?: number; bendAt?: number;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.12, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx, sama
// ep05/ep07-ep11) untuk fase langkah dan simulasi kontak.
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
// Kecepatan robot per beat dituning durasi beat VO nyata
// agar posisi berubah ~0,45 antar still berpasangan
// (langkah patah terbaca, tidak membeku, tidak menabrak
// kamera) — pola tuning SPIN ep11.
export const ROBOT_SPEED: Record<number, number> = {
  1: 0.127, 2: 0.127, 3: 0.127, 4: 0.15, 5: 0.1, 6: 0.127,
  7: 0.15, 8: 0.127, 9: 0.146, 10: 0.142, 11: 0.138, 12: 0.161,
  13: 0.174, 14: 0.157, 15: 0.166, 16: 0.157, 17: 0.161,
  19: 0.127, 20: 0.196,
};
// Pose robot kaku: KEDUA tangan lurus ke depan setinggi
// dada. Target lokal per dimensi kit: x = +-(xo-0,04),
// y = sh+0,04 (sejajar dada atas/bahu), z = 0,75x panjang
// lengan -> IK ~0,75x lengan (<=0,85), lengan terbaca
// lurus ke depan, kepalan tidak menutup wajah sendiri.
export const robotHands = (who: string): { l: [number, number, number]; r: [number, number, number] } => {
  const d = DIM[who];
  const x = +(d.xo - 0.04).toFixed(3), y = +(d.sh + 0.04).toFixed(3),
    z = +(0.75 * d.arm).toFixed(3);
  return { l: [x, y, z], r: [-x, y, z] };
};
// Warga robot: tegak pitch 0, kepala diam menghadap
// arah jalan/kamera 3/4 (ry tetap kecil), tangan kaku
// lurus ke depan (handAmp 0), langkah patah-patah.
const w = (who: string, x: number, z: number, expr: string, beat: number,
  extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, ROBOT_SPEED[beat] ?? 0.14, { vx: 0, robot: true,
    ry: -0.1, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0,
    hands: robotHands(who), ...extra });
// Hero lentur jalan normal (satu-satunya yang tidak kaku).
const hero = (x: number, z: number, expr: string, speed = 0.4, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { vx: 0, ...extra });

// Gerbang festival terkunci beat 11-18, terbuka 19-20:
// pilar x=+-1,95, jeruji vertikal sampai y1,65 dengan
// celah berpusat di anak (x=-1,29 kiri, jeruji di
// -1,5..1,44 langkah 0,42), lengkung atas y3,45 jauh
// di atas papan. Anak kecil (leo) menunggu DI BALIK
// gerbang z=-4,8 menapak tanah baseY=0, pose robot
// kaku tangan lurus ke depan, wajah di celah jeruji.
export const GATE = { z: -4.35, pillarX: 1.95, barTop: 1.65,
  archY: 3.45, childX: -1.29, childZ: -4.8,
  bars: [-1.5, -1.08, -0.66, -0.24, 0.18, 0.6, 1.02, 1.44] };
export const gateOpen = (shot: number): boolean => shot >= 19;
const anak = (expr: string, extra: Partial<Cast> = {}): Cast =>
  c('leo', GATE.childX, GATE.childZ, expr, 0, { vx: 0, robot: true,
    ry: 0, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0,
    hands: robotHands('leo'), ...extra });
// Pos tombol merah RENDAH berjangkar tanah: pusat tombol
// cy 0,50 (di bawah pinggang hero, jauh di bawah tangan
// robot setinggi dada 0,89-1,27), panel 0,66x0,66 atas
// 0,83, ring r0,30. Beat 18 panel menghadap hero profil.
export const BUTTON_POS: Record<number, [number, number]> = {
  11: [0.92, -1.8], 12: [0.92, -1.8], 13: [0.92, -1.8],
  14: [0.92, -1.8], 15: [0.92, -1.8], 16: [0.92, -1.8],
  17: [0.92, -1.8], 18: [1.05, -0.91], 19: [0.92, -1.8],
};
export const buttonGeom = (_shot: number) => ({ cy: 0.5, top: 0.83 });
// Gigi roda BESAR objek aturan menapak tanah (beat 1/5).
export const GEARS: Record<number, [number, number, number]> = {
  1: [1.05, 0, -4.2], 5: [-0.7, 0, -4.5],
};

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0: papan WAJIB JALAN SEPERTI ROBOT +
  // gigi roda raksasa kanan, hero BESAR kiri lentur,
  // warga kanan kaku lengan lurus ke depan
  1: [hero(-0.58, -0.85, 'wow', 0.42, { lookAmp: 0.5 }),
    w('leo', 0.22, -1.8, 'grin', 1),
    w('maya', 0.82, -3.0, 'smile', 1)],
  // 2 harga <10 dtk: lonceng kota + lampu merah menyala,
  // warga robot kaku menatap hero lentur
  2: [hero(-0.62, -0.9, 'worried', 0.4, { lookAmp: 0.85, tremble: true }),
    w('dad', 0.38, -1.95, 'angry', 2)],
  // 3 antre roti: tiga warga robot kaku berbaris diagonal
  // lengan lurus ke depan, hero lentur melewati
  3: [w('leo', -0.22, -1.45, 'smile', 3),
    w('maya', 0.35, -2.85, 'grin', 3),
    w('sam', 1.08, -4.35, 'smile', 3),
    hero(-0.95, -0.9, 'wow', 0.42, { lookAmp: 0.75 })],
  // 4 tukang roti (dad, celemek saja TANPA nampan) kaku
  // tersenyum, kedua tangan lurus ke depan, wajah utuh
  4: [w('dad', -0.05, -1.75, 'grin', 4),
    hero(0.78, -0.95, 'wow', 0.4, { lookAmp: 0.75 })],
  // 5 debat A/B sebelum detik 20: papan JANGAN JALAN
  // LENTUR, warga robot kiri + gigi roda vs hero lentur kanan
  5: [w('leo', -0.42, -1.9, 'grin', 5),
    w('maya', 0.02, -3.1, 'smile', 5),
    hero(0.8, -0.9, 'wow', 0.34, { lookAmp: 0.7 })],
  // 6 nenek (mrsgreen rambut abu/putih + kacamata, TANPA
  // tongkat, tegak kaku robot) menyeberang di zebra
  // cross, kendaraan menunggu jelas di belakang
  6: [w('mrsgreen', -0.3, -1.6, 'grin', 6),
    hero(0.75, -0.95, 'wow', 0.4, { lookAmp: 0.85 })],
  // 7 polisi (dad+rompi, tanpa topi) mengatur lalu lintas
  // kaku, kedua lengan lurus ke depan, kepala tak menoleh
  7: [w('dad', -0.2, -1.95, 'grin', 7),
    hero(0.75, -0.95, 'wow', 0.4, { lookAmp: 0.8 })],
  // 8 hero lentur: MEMBUNGKUK (pitch 0,28) + menoleh
  // (lookAmp besar) sambil jalan normal, warga robot menonton
  8: [hero(-0.48, -0.95, 'worried', 0.45, { lookAmp: 0.9, pitch: 0.28, nod: 0.1 }),
    w('leo', 0.45, -2.05, 'wow', 8)],
  // 9 sekolah: guru + teman TERTAWA kaku (laugh, badan
  // tegak, lengan robot lurus ke depan, kepala diam),
  // hero lentur sendiri di depan
  9: [w('mrsgreen', 0.05, -2.7, 'laugh', 9),
    w('leo', 0.5, -1.75, 'laugh', 9),
    hero(-0.75, -0.85, 'sad', 0.4, { lookAmp: 0.5 })],
  // 10 ibu robot kaku kalimat tanaman, senja teras
  10: [w('mom', -0.3, -1.7, 'smile', 10),
    hero(0.7, -0.95, 'neutral', 0.38, { lookAmp: 0.55 })],
  // 11 festival: gerbang terkunci, anak di balik gerbang,
  // warga robot + tombol rendah, hero menatap
  11: [hero(-0.28, -1.0, 'wow', 0.4, { lookAmp: 0.9, nod: -0.2 }),
    w('maya', 0.42, -1.9, 'worried', 11),
    anak('grin')],
  // 12 anak kecil menunggu di balik gerbang menangis
  // minta masuk (sad+tremble, tangan robot lurus),
  // warga robot + hero menatap
  12: [hero(-0.28, -1.0, 'worried', 0.38, { lookAmp: 0.9, nod: -0.25 }),
    w('sam', 0.55, -2.05, 'wow', 12),
    anak('sad', { tremble: true })],
  // 13 warga robot mencoba menekan tombol RENDAH: maya
  // di samping pos tombol, kedua tangan lurus setinggi
  // dada melewati DI ATAS tombol rendah (terukur)
  13: [w('maya', 0.42, -2.15, 'worried', 13),
    hero(-0.3, -0.95, 'worried', 0.38, { lookAmp: 0.9 }),
    anak('scared', { tremble: true })],
  // 14 polisi robot kaku tangannya lurus selalu melewati
  // di atas tombol rendah
  14: [w('sam', 0.42, -2.05, 'angry', 14),
    hero(-0.3, -0.95, 'worried', 0.38, { lookAmp: 0.85 }),
    anak('scared', { tremble: true })],
  // 15 nenek robot tak bisa menunduk, tombol rendah tak
  // terjangkau tangannya yang lurus setinggi dada
  15: [w('mrsgreen', 0.42, -2.05, 'scared', 15),
    hero(-0.3, -0.95, 'worried', 0.38, { lookAmp: 0.9 }),
    anak('sad', { tremble: true })],
  // 16 semua warga kaku kebingungan, gerbang tetap
  // terkunci: dua warga robot + hero + anak di balik gerbang
  16: [w('sam', 0.14, -1.3, 'sad', 16),
    w('nina', 0.95, -2.85, 'sad', 16),
    hero(-0.52, -0.95, 'sad', 0.38, { lookAmp: 0.9, nod: -0.2 }),
    anak('scared', { tremble: true })],
  // 17 hero sadar: satu tangan asli menunjuk KE BAWAH ke
  // tombol rendah; hanya dia bisa membungkuk ke sana
  17: [c('kid', -0.3, -0.95, 'wow', 0.4, { vx: 0, lookAmp: 0.95, nod: -0.15,
      handAmp: 0.02, hands: { l: [0.44, 0.72, 0.3], r: [-0.38, 0.62, 0.16] } }),
    w('maya', 0.42, -2.05, 'worried', 17),
    anak('scared', { tremble: true })],
  // 18 KLIMAKS SOLO profil 3/4: hero berlari diagonal
  // lalu MEMBUNGKUK lentur (bend 0,68 ramp dari 1,55 dtk)
  // menekan tombol merah RENDAH cy 0,50 di pos berjangkar
  // tanah (stopAt 2,45: tangan kiri asli kontak permukaan
  // tombol di still akhir), gerbang latar kanan.
  18: [c('kid', -0.35, -2.0, 'grin', 0.445, { vx: 0.237, ry: 0.55,
      lookAmp: 0.25, nod: -0.08, handAmp: 0, stopAt: 2.45,
      bend: 0.68, bendAt: 1.55,
      hands: { l: [0.46, 0.5, 0.26] } })],
  // 19 gerbang terbuka confetti, anak keluar senang robot,
  // ibu robot tersenyum callback, hero satu tangan naik
  19: [c('kid', -0.72, -0.9, 'grin', 0.36, { vx: 0, lookAmp: 0.5, handAmp: 0.015,
      hands: { l: [0.3, 1.2, 0.24], r: [-0.38, 0.62, 0.16] } }),
    w('leo', -0.1, -1.75, 'grin', 19),
    w('mom', 0.34, -2.85, 'smile', 19)],
  // 20 dua kubu: kiri tim robot kaku, kanan hero tim
  // lentur; gerbang terbuka latar
  20: [w('leo', -0.48, -1.7, 'grin', 20),
    w('sam', 0.08, -2.6, 'smile', 20),
    hero(0.62, -0.95, 'grin', 0.42, { lookAmp: 0.5 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number; sit: number; spin: number; robot: boolean;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch: number; roll: number; nod: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0, shot = 1): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const baseY = cast.baseY ?? 0;
  // Hero klimaks berhenti di tombol (stopAt): posisi + fase
  // langkah membeku sesudah kontak, stride kembali sejajar.
  const tMove = cast.stopAt !== undefined ? Math.min(t, cast.stopAt) : t;
  let px = cast.p[0] + vx * tMove;
  let pz = cast.p[2] + cast.speed * tMove;
  let ry = cast.ry;
  let stride = v > 0.02 ? smooth(t / 0.3) : 0;
  if (cast.stopAt !== undefined && t > cast.stopAt)
    stride *= 1 - smooth((t - cast.stopAt) / 0.4) * 0.85;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  // Langkah robot PATAH-PATAH: fase langkah dikuantisasi
  // ke kelipatan 0,5 (kaki menyentak antar pose, bukan
  // ayunan mulus); posisi tetap maju pelan-sedang.
  const phaseRaw = seed * 1.7 + dist / stepLen;
  const phase = cast.robot ? Math.floor(phaseRaw * 2) / 2 : phaseRaw;
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const lookAmp = cast.robot ? 0 : (cast.lookAmp ?? 0.32);
  const handAmp = cast.robot ? 0 : (cast.handAmp ?? 0);
  // Membungkuk lentur klimaks: pitch ramp halus, tangan
  // kiri turun dari dada ke tombol rendah mengikuti bend.
  const bendK = cast.bend ? smooth((t - (cast.bendAt ?? 0)) / 0.55) : 0;
  const pitch = (cast.pitch ?? 0) + (cast.bend ?? 0) * bendK;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? (cast.bend
      ? [0.4 + (cast.hands.l[0] - 0.4) * bendK,
         0.98 + (cast.hands.l[1] - 0.98) * bendK,
         0.22 + (cast.hands.l[2] - 0.22) * bendK] as [number, number, number]
      : [cast.hands.l[0] + Math.sin(t * 3.2 + seed) * handAmp,
         cast.hands.l[1] + Math.cos(t * 3.2 + seed) * handAmp, cast.hands.l[2]] as
        [number, number, number]) : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * 3.2 + seed) * handAmp, cast.hands.r[2]] as
      [number, number, number] : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + trembleX, baseY, pz],
    ry,
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen,
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall: 0,
    // Robot tegak mutlak (lean 0); hero lentur condong normal.
    lean: cast.robot ? 0 : (cast.speed > 0.38 ? 0.1 : 0.05),
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit: 0,
    spin: 0,
    robot: !!cast.robot,
    hands: liveHands,
    arms: undefined,
    pitch: cast.robot ? 0 : pitch,
    roll: cast.robot ? 0 : (cast.roll ?? 0),
    nod: cast.robot ? 0 : (cast.nod ?? 0),
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: satu-dua baris utuh jauh dari tepi,
// tidak tertutup gerbang/gigi roda/wajah (cek simulasi).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.4, 3.0, -3.3], lines: ['WAJIB JALAN', 'SEPERTI ROBOT!'], w: 2.5 }],
  2: [{ p: [-0.55, 2.95, -3.15], lines: ['LONCENG KOTA!'], w: 1.7, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.3], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [0.12, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [0.35, 2.95, -3.3], lines: ['JANGAN JALAN', 'LENTUR!'], w: 2.3 }],
  6: [{ p: [0, 2.95, -3.3], lines: ['NENEK MENYEBERANG'], w: 2.2, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [0, 2.95, -3.15], lines: ['LALU LINTAS'], w: 1.9, bg: '#2471a3', fg: '#ffffff' }],
  8: [{ p: [-0.4, 2.95, -3.15], lines: ['AKU BISA', 'MEMBUNGKUK!'], w: 2.1, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.2, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0.25, 3.0, -3.3], lines: ['YANG LENTUR', 'TAK MUDAH PATAH'], w: 2.5, bg: '#fff3d6', fg: '#1e8449' }],
  11: [{ p: [-0.7, 2.9, -3.6], lines: ['FESTIVAL TERKUNCI!'], w: 1.9, bg: '#c0392b', fg: '#ffe66d', hang: true }],
  12: [{ p: [-0.7, 2.9, -3.6], lines: ['GERBANG TERKUNCI!'], w: 1.9, bg: '#f7c948', fg: '#7e2418', hang: true }],
  13: [{ p: [-0.7, 2.9, -3.6], lines: ['TOMBOLNYA RENDAH!'], w: 1.9, bg: '#5d6d9e', fg: '#ffffff', hang: true }],
  14: [{ p: [-0.7, 2.9, -3.6], lines: ['MELEWATI TOMBOL!'], w: 1.85, bg: '#2471a3', fg: '#ffffff', hang: true }],
  15: [{ p: [-0.7, 2.9, -3.6], lines: ['TAK BISA MENUNDUK!'], w: 1.9, bg: '#46538a', fg: '#ffffff', hang: true }],
  16: [{ p: [-0.85, 2.95, -3.6], lines: ['SEMUA KAKU!'], w: 1.6, bg: '#46538a', fg: '#ffffff', hang: true }],
  17: [{ p: [-0.62, 2.9, -3.6], lines: ['AKU BISA LENTUR!'], w: 1.9, bg: '#1e8449', fg: '#ffe66d', hang: true }],
  18: [],
  19: [{ p: [-1.12, 2.92, -3.6], lines: ['SEMUA ROBOT', 'KECUALI RAKA!'], w: 1.72, bg: '#fff3d6', fg: '#1e8449', hang: true }],
  20: [{ p: [-0.3, 2.95, -3.6], lines: ['TIM ROBOT'], w: 1.55, bg: '#2471a3', fg: '#ffffff' },
       { p: [-0.3, 2.35, -3.6], lines: ['TIM LENTUR'], w: 1.55, bg: '#c0392b', fg: '#ffe66d' }],
};
