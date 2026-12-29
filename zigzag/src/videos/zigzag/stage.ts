// Stage episode 13 "Semua Orang Wajib Jalan Zigzag…
// Kecuali Aku" (Raka). Mekanik: warga WAJIB zigzag
// kiri-kanan terus (osilasi lateral amp 0,26-0,32,
// heading ry berayun -0,57..+0,57, roll miring belok,
// jalur zigzag kuning + kerucut di tanah), hero Raka
// hoodie ungu ransel kuning satu-satunya jalan LURUS
// (x tetap, panah lurus hijau). Krisis: papan sempit
// di atas sungai menuju dermaga anak + gerbang
// festival; warga zigzag melangkah keluar papan
// (berdiri di air dangkal samping papan, tangan
// terangkat menjaga keseimbangan, aman anak), hero
// jalan lurus di atas papan (kaki menapak papan
// baseY=top papan) menyeberang membuka gerbang.
// TANPA balok/garis gerak melayang, TANPA topi/
// aksesori kepala, TANPA prop dipegang tangan, TANPA
// balon kata/mulut overlay, TANPA panggung; semua
// cast menapak tanah/papan/dermaga (p[1] ke kit = 0
// pola revisi ep11), papan/tiang/kerucut berjangkar.
import { SHOT_START, TOTAL_FRAMES, FPS } from './timeline';
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; expr: string; lookAmp?: number;
  tremble?: boolean; baseY?: number; stopAt?: number;
  zigzag?: boolean; zigAmp?: number; wobble?: boolean;
  swing?: boolean; pitch?: number; roll?: number; nod?: number;
  handAmp?: number;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.12, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx,
// sama ep05/ep07-ep12) untuk fase langkah + simulasi.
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
// Tangan rendah di sisi paha berayun normal jalan
// (chord ~0,98x lengan pola hero ep12).
export const lowHands = (who: string): { l: [number, number, number]; r: [number, number, number] } => {
  const d = DIM[who];
  const x = +(d.xo - 0.02).toFixed(3), y = +(d.sh * 0.55).toFixed(3);
  return { l: [x, y, 0.08], r: [-x, y, 0.08] };
};
// Warga zigzag: maju pelan +z sambil osilasi lateral
// (animateCast), tangan rendah berayun, wajah 3/4
// berganti arah belok. Fase seragam sekota agar
// still berpasangan selalu berlawanan sisi (kiri->kanan).
const z = (who: string, x: number, zz: number, expr: string,
  extra: Partial<Cast> = {}): Cast =>
  c(who, x, zz, expr, 0.24, { vx: 0, zigzag: true, zigAmp: 0.26,
    ry: 0, pitch: 0.03, lookAmp: 0, handAmp: 0,
    hands: lowHands(who), swing: true, ...extra });
// Hero lurus: x TETAP (vx=0), jalan normal speed
// 0,38-0,44, tangan rendah berayun, ry 3/4 kecil.
const hero = (x: number, zz: number, expr: string, speed = 0.4, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, zz, expr, speed, { vx: 0, ry: 0.18, pitch: 0.05,
    hands: lowHands('kid'), swing: true, handAmp: 0, ...extra });

// Gerbang festival latar seberang sungai beat 11-20:
// pilar x=+-1,95, jeruji sampai y1,65, lengkung y3,45,
// terkunci 11-18 terbuka 19-20 (pola ep12 lulus QC).
export const GATE = { z: -4.35, pillarX: 1.95, barTop: 1.65,
  archY: 3.45, childX: 1.5, childZ: -2.75,
  bars: [-1.56, -1.2, -0.54, -0.18, 0.18, 0.6, 1.02, 1.44] };
export const gateOpen = (shot: number): boolean => shot >= 19;
// Papan sempit di atas sungai + dermaga dua ujung:
// papan x[-1,35..1,35] z=-2,6 lebar 0,55 top y0,24,
// sungai band z[-3,5..-1,7], dermaga x=+-1,5 top 0,24.
export const PLANK = { z: -2.6, x0: -1.35, x1: 1.35, top: 0.24,
  width: 0.55, dockX: 1.5, riverZ0: -3.5, riverZ1: -1.7 };
// Anak terjebak di dermaga kanan seberang papan,
// menapak dermaga baseY=0,24 menghadap kamera.
const anak = (expr: string, extra: Partial<Cast> = {}): Cast =>
  c('leo', GATE.childX, GATE.childZ, expr, 0, { vx: 0,
    ry: -0.15, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0.01,
    baseY: PLANK.top, hands: lowHands('leo'), ...extra });
// Warga keluar papan: berdiri di air dangkal SAMPING
// papan (z depan papan), tangan terangkat menjaga
// keseimbangan, badan bergoyang wobble, cipratan air
// berjangkar permukaan sungai. Aman anak, tidak jatuh.
const diAir = (who: string, x: number, expr: string,
  extra: Partial<Cast> = {}): Cast =>
  c(who, x, -1.98, expr, 0, { vx: 0, ry: 0.1, pitch: 0,
    tremble: true, wobble: true, lookAmp: 0, handAmp: 0.02,
    hands: { l: [0.52, DIM[who].sh + 0.22, 0.1],
             r: [-0.52, DIM[who].sh + 0.22, 0.1] }, ...extra });
// Monumen zigzag BESAR objek aturan berjangkar tanah
// (beat 1/5): panah zigzag kuning di tiang + kerucut.
export const ZIGOBJ: Record<number, [number, number, number, number]> = {
  1: [1.5, 0, -4.05, 0.72], 5: [-0.15, 0, -4.1, 1.05],
};

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0 sekuat thumbnail: hero BESAR kiri
  // jalan LURUS, dad dewasa zigzag kanan, leo zigzag
  // latar, papan WAJIB JALAN ZIGZAG! + monumen zigzag
  // berjangkar kanan-latar + kerucut jalur zigzag tanah
  1: [hero(-0.72, -0.85, 'wow', 0.42, { lookAmp: 0.5 }),
    z('dad', 0.32, -2.15, 'grin')],
  // 2 harga <10 dtk: lonceng+lampu merah, dad zigzag
  // marah menatap hero lurus yang gemetar
  2: [hero(-0.72, -0.85, 'worried', 0.4, { lookAmp: 0.7, tremble: true }),
    z('dad', 0.42, -2.1, 'angry')],
  // 3 antre roti zigzag: tiga warga zigzag diagonal
  // renggang, hero lurus kanan
  3: [z('leo', -0.92, -2.1, 'smile', { zigAmp: 0.26 }),
    z('maya', -0.22, -2.32, 'grin', { zigAmp: 0.26 }),
    z('sam', 0.56, -2.54, 'smile', { zigAmp: 0.26 }),
    hero(1.08, -0.8, 'wow', 0.42, { lookAmp: 0.65 })],
  // 4 tukang roti zigzag tersenyum celemek, hero lurus
  4: [z('dad', -0.38, -1.95, 'laugh'),
    hero(0.72, -0.9, 'wow', 0.4, { lookAmp: 0.65 })],
  // 5 debat A/B sebelum detik 20: leo zigzag DEKAT
  // kamera + maya zigzag latar + monumen zigzag vs
  // hero lurus kanan panah hijau
  5: [z('leo', -0.5, -1.8, 'grin', { zigAmp: 0.26 }),
    z('maya', 0.12, -2.85, 'smile', { zigAmp: 0.28 }),
    hero(0.88, -0.9, 'wow', 0.38, { lookAmp: 0.6 })],
  // 6 nenek zigzag menyeberang zebra cross, kendaraan
  // menunggu, hero lurus kanan
  6: [z('mrsgreen', -0.35, -2.05, 'grin'),
    hero(0.8, -0.9, 'wow', 0.4, { lookAmp: 0.7 })],
  // 7 polisi berompi zigzag mengatur lalu lintas satu
  // tangan terangkat menunjuk, hero lurus kanan
  7: [z('dad', -0.28, -2.15, 'grin', { swing: false,
      hands: { l: [0.58, 1.42, 0.22], r: [-0.5, 0.67, 0.08] } }),
    hero(0.8, -0.9, 'wow', 0.4, { lookAmp: 0.65 })],
  // 8 hero lurus sendiri BESAR kiri, leo zigzag latar
  // kanan menonton
  8: [hero(-0.55, -0.95, 'worried', 0.4, { lookAmp: 0.45 }),
    z('leo', 0.82, -2.5, 'wow', { zigAmp: 0.28 })],
  // 9 sekolah REVISI 1 veto 2: guru DEWASA mom (BUKAN
  // mrsgreen nenek rambut putih) BESAR tengah menghadap
  // kamera 3/4 zigzag (ry berayun -0,57..+0,57), expr
  // laugh + tangan kanan menunjuk hero + tangan kiri di
  // perut (tertawa keras terbaca), teman leo renggang
  // kanan wajah bebas kedua tangan di perut laugh,
  // hero sedih lurus sendiri kiri; separasi antar
  // badan >=0,87m (fase zigzag sama, jarak tetap)
  9: [z('mom', -0.08, -2.05, 'laugh', { zigAmp: 0.26,
      swing: false, handAmp: 0.03,
      hands: { l: [0.27, 0.74, 0.3], r: [-0.64, 1.04, 0.26] } }),
    z('leo', 0.62, -1.78, 'laugh', { zigAmp: 0.25,
      swing: false, handAmp: 0.03,
      hands: { l: [0.22, 0.5, 0.27], r: [-0.22, 0.5, 0.27] } }),
    hero(-0.92, -0.85, 'sad', 0.4, { lookAmp: 0.45 })],
  // 10 ibu zigzag kalimat tanaman menghadap hero lurus
  10: [z('mom', -0.38, -1.98, 'grin'),
    hero(0.72, -0.9, 'neutral', 0.38, { lookAmp: 0.5 })],
  // 11 festival seberang sungai: gerbang terkunci,
  // papan sempit + sungai, anak di dermaga kanan,
  // maya zigzag di dermaga kiri, hero foreground
  11: [hero(-0.85, -0.9, 'wow', 0.4, { lookAmp: 0.7, nod: -0.12 }),
    z('maya', -0.05, -1.35, 'worried', { zigAmp: 0.25 }),
    anak('scared', { tremble: true })],
  // 12 REVISI 1 veto 1 FOKUS anak dermaga MENANGIS:
  // kamera dekat tx ke anak (takes radius 4,15 follow
  // 0,45, wajah anak >=50px still 432 pola ep12 rev2),
  // hero MUNDUR kiri-belakang tepi sungai (-1,18,-1,52
  // speed 0,18) kecil tidak mendominasi/menutup anak,
  // anak menghadap kamera ry-0,05 sad+tremble+kepalan
  // rapat mengusap pipi (x+-0,27 y0,84 depan wajah)
  // + air mata biru menempel pipi (props), kerucut
  // digeser dari depan anak (props Bridge)
  12: [hero(-0.45, -1.64, 'worried', 0.19, { ry: 0.6, lookAmp: 0.4, nod: -0.15 }),
    anak('sad', { tremble: true, ry: -0.05,
      hands: { l: [0.27, 0.84, 0.27], r: [-0.27, 0.84, 0.27] } })],
  // 13 papan sempit satu-satunya jalan: maya di ujung
  // papan profil tangan menjaga keseimbangan bergoyang,
  // hero + anak dermaga kanan
  // REVISI 1 veto 4: maya 3/4 MENGHADAP KAMERA ry0,32
  // (bukan profil ry1,1 membelakangi), tangan RENDAH
  // lebar y0,76 jauh di bawah dagu, wajah bebas
  // lengan/rambut KEDUA still, hero geser kanan
  13: [c('maya', -0.82, PLANK.z, 'worried', 0, { vx: 0, ry: 0.32,
      baseY: PLANK.top, wobble: true, tremble: true, handAmp: 0.02,
      lookAmp: 0, nod: 0,
      hands: { l: [0.48, 0.76, 0.14], r: [-0.48, 0.76, 0.14] } }),
    hero(0.25, -0.95, 'worried', 0.38, { ry: 0.3, lookAmp: 0.6 }),
    anak('scared', { tremble: true })],
  // 14 warga zigzag KELUAR papan: maya di air dangkal
  // samping papan tangan terangkat bergoyang, hero +
  // anak menonton
  14: [diAir('maya', 0.05, 'scared'),
    hero(-0.85, -0.9, 'worried', 0.38, { lookAmp: 0.7 }),
    anak('scared', { tremble: true })],
  // 15 polisi zigzag hampir jatuh kaki masuk air
  // dangkal samping papan, rompi, hero + anak
  15: [diAir('sam', 0.35, 'scared'),
    hero(-0.85, -0.9, 'worried', 0.38, { lookAmp: 0.7 }),
    anak('sad', { tremble: true })],
  // 16 REVISI 1 veto 3: warga BERDIRI renggang total
  // di air dangkal samping papan (sam -0,48 / nina
  // 0,62, separasi badan 1,10m, stride 0 kaki lurus
  // menapak normal BUKAN menyilang/duduk), pose
  // kebingungan shrug kedua tangan terangkat samping
  // + wobble/tremble, wajah terpisah jelas, cipratan
  // air aman anak tetap; hero kiri, anak kanan
  16: [c('sam', -0.48, -1.98, 'worried', 0, { vx: 0, ry: 0.12,
      wobble: true, tremble: true, lookAmp: 0, handAmp: 0.025,
      hands: { l: [0.58, 1.0, 0.14], r: [-0.58, 1.0, 0.14] } }),
    c('nina', 0.62, -2.05, 'sad', 0, { vx: 0, ry: -0.1,
      wobble: true, tremble: true, lookAmp: 0, handAmp: 0.025,
      hands: { l: [0.58, 1.04, 0.14], r: [-0.58, 1.04, 0.14] } }),
    hero(-1.1, -0.85, 'sad', 0.38, { lookAmp: 0.6, nod: -0.12 }),
    anak('scared', { tremble: true })],
  // 17 hero sadar menunjuk papan sempit, maya zigzag
  // latar seberang, anak dermaga kanan
  17: [c('kid', 0.28, -0.95, 'wow', 0.38, { vx: 0, ry: 0.35,
      pitch: 0.08, lookAmp: 0.7, nod: -0.15, handAmp: 0.015,
      hands: { l: [0.52, 1.05, 0.3], r: [-0.39, 0.53, 0.08] } }),
    z('maya', -0.62, -1.68, 'worried', { zigAmp: 0.25 }),
    anak('scared', { tremble: true })],
  // 18 KLIMAKS hero jalan LURUS di papan sempit profil
  // 3/4 menyeberang kiri->kanan, kaki menapak papan
  // baseY=top, z tetap di tengah papan, anak dermaga
  // kanan menunggu; berhenti di dekat anak
  18: [c('kid', -1.05, PLANK.z, 'grin', 0, { vx: 0.68, ry: 1.22,
      baseY: PLANK.top, lookAmp: 0.12, nod: -0.1, handAmp: 0,
      stopAt: 3.0, hands: lowHands('kid'), swing: true }),
    anak('wow', { tremble: true })],
  // 19 sampai seberang: hero di papan dekat dermaga
  // tangan terangkat, anak senang, ibu zigzag
  // foreground, gerbang TERBUKA + confetti
  19: [c('kid', 0.76, -2.52, 'grin', 0.04, { vx: 0, ry: 0.3,
      baseY: PLANK.top, pitch: 0.05, lookAmp: 0.45, handAmp: 0.015,
      hands: { l: [0.36, 1.28, 0.2], r: [-0.39, 0.53, 0.08] } }),
    anak('grin'),
    z('mom', -0.05, -1.68, 'smile', { zigAmp: 0.25 })],
  // 20 dua kubu: kiri tim zigzag, kanan hero tim lurus,
  // gerbang terbuka + papan + sungai latar
  20: [z('leo', -0.85, -1.7, 'grin', { zigAmp: 0.28 }),
    z('sam', -0.08, -2.45, 'grin', { zigAmp: 0.26 }),
    hero(0.85, -0.9, 'grin', 0.4, { lookAmp: 0.45 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
// Fase zigzag/wobble dituning durasi beat nyata agar
// still berpasangan (awal+8 & akhir-8) selalu di sisi
// berlawanan: theta2 = theta1 + 3pi, sin -0,7 -> +0,7,
// cos -0,71 -> +0,71 (heading belok berganti arah).
export const zigTheta = (shot: number, t: number): number => {
  const dur = ((shot < 20 ? SHOT_START[shot] : TOTAL_FRAMES)
    - SHOT_START[shot - 1]) / FPS;
  const t1 = 8 / FPS, t2 = dur - 8 / FPS;
  const period = Math.max(0.8, (t2 - t1) / 1.5);
  const theta1 = Math.PI + 0.775; // sin=-0,7 cos=-0,71
  return theta1 + (2 * Math.PI * (t - t1)) / period;
};

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number; sit: number; spin: number; zigzag: boolean;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  pitch: number; roll: number; nod: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0, shot = 1): Animated => {
  const vx = cast.vx ?? 0;
  const baseY = cast.baseY ?? 0;
  const tMove = cast.stopAt !== undefined ? Math.min(t, cast.stopAt) : t;
  let px = cast.p[0] + vx * tMove;
  let pz = cast.p[2] + cast.speed * tMove;
  let ry = cast.ry;
  let roll = cast.roll ?? 0;
  const theta = zigTheta(shot, t);
  if (cast.zigzag) {
    // Zigzag nyata: posisi x berosilasi kiri-kanan,
    // heading menghadap arah belok, badan miring belok.
    px += (cast.zigAmp ?? 0.32) * Math.sin(theta);
    ry += 0.8 * Math.cos(theta);
    roll += 0.14 * Math.sin(theta);
  }
  if (cast.wobble) roll += 0.26 * Math.sin(theta);
  const v = Math.hypot(vx, cast.speed) + (cast.zigzag ? 0.3 : 0);
  let stride = v > 0.02 && (cast.speed > 0 || vx !== 0)
    ? smooth(t / 0.3) : 0;
  if (cast.zigzag && cast.speed <= 0.05) stride = smooth(t / 0.3) * 0.7;
  if (cast.stopAt !== undefined && t > cast.stopAt)
    stride *= 1 - smooth((t - cast.stopAt) / 0.4) * 0.85;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + (v * tMove) / stepLen;
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const handAmp = cast.handAmp ?? 0;
  const swingZ = cast.swing ? Math.sin(phase * Math.PI) * 0.08 * stride : 0;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? [cast.hands.l[0] + Math.sin(t * 3.2 + seed) * handAmp,
         cast.hands.l[1] + Math.cos(t * 3.2 + seed) * handAmp,
         cast.hands.l[2] + swingZ] as [number, number, number] : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * 3.2 + seed) * handAmp,
      cast.hands.r[2] - swingZ] as [number, number, number] : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + trembleX, baseY, pz],
    ry,
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen,
    wave: 0,
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall: 0,
    lean: cast.speed > 0.38 || vx > 0.5 ? 0.1 : 0.05,
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit: 0,
    spin: 0,
    zigzag: !!cast.zigzag,
    hands: liveHands,
    pitch: cast.pitch ?? 0,
    roll: roll + (cast.swing ? Math.sin(phase * Math.PI) * 0.03 * stride : 0),
    nod: cast.nod ?? 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: satu-dua baris utuh jauh dari
// tepi, tidak tertutup wajah/gerbang (cek simulasi).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.35, 3.08, -3.95], lines: ['WAJIB JALAN', 'ZIGZAG!'], w: 2.5 }],
  2: [{ p: [-0.55, 2.95, -3.15], lines: ['LONCENG KOTA!'], w: 1.7, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.3], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [0.12, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [0.35, 2.95, -3.3], lines: ['JANGAN JALAN', 'LURUS!'], w: 2.3 }],
  6: [{ p: [0.12, 2.95, -3.3], lines: ['NENEK MENYEBERANG'], w: 2.2, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [0, 2.95, -3.15], lines: ['LALU LINTAS'], w: 1.9, bg: '#2471a3', fg: '#ffffff' }],
  8: [{ p: [-0.4, 2.95, -3.15], lines: ['AKU JALAN', 'LURUS!'], w: 2.1, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.2, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0.25, 3.0, -3.3], lines: ['JALAN LURUS', 'SAMPAI DULUAN'], w: 2.5, bg: '#fff3d6', fg: '#1e8449' }],
  11: [{ p: [-0.7, 2.9, -3.6], lines: ['FESTIVAL DI', 'SEBERANG!'], w: 1.9, bg: '#c0392b', fg: '#ffe66d', hang: true }],
  12: [{ p: [0.72, 2.92, -3.6], lines: ['ANAK DI SEBERANG!'], w: 1.85, bg: '#f7c948', fg: '#7e2418', hang: true }],
  13: [{ p: [-0.05, 2.9, -3.6], lines: ['PAPAN SEMPIT!'], w: 1.8, bg: '#5d6d9e', fg: '#ffffff', hang: true }],
  14: [{ p: [-0.05, 2.9, -3.6], lines: ['KELUAR PAPAN!'], w: 1.75, bg: '#2471a3', fg: '#ffffff', hang: true }],
  15: [{ p: [-0.05, 2.9, -3.6], lines: ['KAKI MASUK AIR!'], w: 1.8, bg: '#46538a', fg: '#ffffff', hang: true }],
  16: [{ p: [-0.35, 2.95, -3.6], lines: ['SEMUA BINGUNG!'], w: 1.6, bg: '#46538a', fg: '#ffffff', hang: true }],
  17: [{ p: [0.05, 2.9, -3.6], lines: ['AKU BISA LURUS!'], w: 1.9, bg: '#1e8449', fg: '#ffe66d', hang: true }],
  18: [],
  19: [{ p: [0.05, 2.95, -3.6], lines: ['GERBANG', 'TERBUKA!'], w: 1.85, bg: '#fff3d6', fg: '#1e8449', hang: true }],
  20: [{ p: [-0.3, 2.95, -3.6], lines: ['TIM ZIGZAG'], w: 1.55, bg: '#2471a3', fg: '#ffffff' },
       { p: [-0.3, 2.35, -3.6], lines: ['TIM LURUS'], w: 1.55, bg: '#c0392b', fg: '#ffe66d' }],
};
