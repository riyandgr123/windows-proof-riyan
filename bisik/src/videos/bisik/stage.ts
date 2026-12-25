// Stage episode 03 "Semua Wajib Berbisik… Kecuali Aku" (Raka).
// MEKANIK BISIK: karakter kit menghadap +z (wajah ke kamera), semua
// warga jalan NORMAL maju +z (speed positif) sambil balon kata kecil
// "..." (props). Hero Raka suaranya keras: balon katanya RAKSASA.
// Klimaks beat 16 hero berteriak "AWAS! MINGGIR!", warga di jalur
// gerobak minggir MENYAMPING (vx aktif setelah startAt = sesudah
// teriakan terdengar), bukan tabrakan. Walk phase dari jarak nyata
// |v|*t sehingga kaki/lengan benar-benar melangkah.
// Anti-tabrakan: lane x berjarak >=0,72 saat z bersilangan, baris
// cast di-stagger kedalaman, |x| cast <= 1,10 (minggir klimaks
// maks ~1,95 di tepi frame = memang menyingkir dari jalur gerobak).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.45, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // Revisi QC 24 Des: cast digeser agar papan/balon tidak saling
  // menimpa (simulasi proyeksi), hero lebih depan di beat 1/8/10/12.
  1: [c('kid', -0.2, -0.7, 'grin', 0.5, { lookAmp: 0.5, wave: 0.55 }),
    c('leo', 0.75, -1.9, 'smile', 0.45), c('maya', 1.05, -1.15, 'smile', 0.45),
    c('sam', 0.5, -2.7, 'smile', 0.45)],
  2: [c('dad', 0.55, -0.55, 'angry', 0, { wave: 0.9 }),
    c('kid', -0.58, -1.3, 'worried', 0.34, { lookAmp: 0.8 }),
    c('leo', -1.0, -2.3, 'smile', 0.45)],
  3: [c('dad', -0.8, -1.9, 'smile', 0.55),
    c('kid', 0.55, -1.2, 'smile', 0.45, { lookAmp: 0.6 }),
    c('maya', 0.95, -2.6, 'smile', 0.5)],
  4: [c('leo', -0.95, -1.9, 'grin', 0.5, { wave: 0.85 }),
    c('maya', 0, -2.5, 'laugh', 0.5, { wave: 0.85 }),
    c('sam', 0.95, -3.0, 'grin', 0.5, { wave: 0.85 }),
    c('kid', 0, -0.7, 'wow', 0.35, { lookAmp: 0.7 })],
  5: [c('mom', -0.65, -2.4, 'smile', 0.65),
    c('kid', 0.5, -1.2, 'worried', 0.38, { lookAmp: 0.85 })],
  6: [c('kid', -0.55, -0.9, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    c('leo', 0.75, -2.0, 'smile', 0.45), c('sam', 1.0, -1.05, 'smile', 0.45)],
  7: [c('kid', 0, -1.0, 'scared', 0.28, { sway: 0.1, lookAmp: 1.0 }),
    c('leo', -0.98, -1.8, 'wow', 0.4), c('maya', 0.98, -1.8, 'wow', 0.4)],
  8: [c('mrsgreen', 0, -2.85, 'neutral', 0.35),
    c('leo', -0.85, -1.35, 'laugh', 0.4, { wave: 0.8 }),
    c('maya', 0.85, -1.35, 'laugh', 0.4, { wave: 0.8 }),
    c('nina', -0.85, -2.3, 'grin', 0.4), c('sam', 0.85, -2.3, 'grin', 0.4),
    c('kid', 0, -0.35, 'sad', 0.38, { lookAmp: 0.9 })],
  9: [c('dad', -0.48, -0.35, 'smile', 0, { wave: 0.4 }),
    c('kid', 0.65, -0.55, 'neutral', 0.25, { lookAmp: 0.55 })],
  10: [c('kid', 0, -1.0, 'wow', 0.45, { lookAmp: 0.9 }),
    c('leo', -1.0, -2.0, 'grin', 0.45, { wave: 0.7 }),
    c('maya', 0.95, -2.1, 'grin', 0.45, { wave: 0.7 }),
    c('dad', -0.95, -3.0, 'smile', 0.45), c('mom', -0.15, -3.0, 'smile', 0.45)],
  11: [c('kid', -0.75, -1.8, 'scared', 0.75, { lookAmp: 0.85 }),
    c('leo', -1.34, -2.4, 'scared', 0.45, { sway: 0.06 }),
    c('sam', -0.15, -3.4, 'scared', 0.5, { sway: 0.06 })],
  12: [c('leo', -1.0, -1.9, 'scared', 0.5, { sway: 0.07, tremble: true, wave: 0.9 }),
    c('maya', -0.1, -2.6, 'scared', 0.5, { sway: 0.07, tremble: true, wave: 0.9 }),
    c('sam', 0.85, -2.0, 'scared', 0.5, { sway: 0.07, tremble: true, wave: 0.9 }),
    c('kid', 0.45, -0.7, 'worried', 0.35, { sway: 0.08, lookAmp: 0.9 })],
  13: [c('dad', -0.28, -1.6, 'angry', 0, { wave: 0.9 }),
    c('kid', 0.6, -1.3, 'worried', 0.4, { lookAmp: 0.8 }),
    c('leo', -1.05, -2.5, 'scared', 0.45, { sway: 0.07, tremble: true }),
    c('maya', 1.0, -2.3, 'scared', 0.45, { sway: 0.07, tremble: true })],
  14: [c('nina', -0.35, -1.35, 'sad', 0.15, { vx: 0.18, wave: 0.9, tremble: true }),
    c('sam', -0.95, -2.15, 'scared', 0.15, { vx: 0.16, tremble: true }),
    c('kid', -1.0, 0.0, 'scared', 0.22, { lookAmp: 0.95 })],
  15: [c('kid', -0.55, -1.0, 'wow', 0.3, { wave: 0.75, lookAmp: 0.95 })],
  16: [c('kid', -0.45, -0.8, 'wow', 0.22, { wave: 1, lookAmp: 0.5 }),
    c('leo', 0.2, -2.15, 'scared', 0.32, { vx: -0.32, startAt: 1.0 }),
    c('maya', 0.55, -1.35, 'scared', 0.2, { vx: 0.09, startAt: 1.0 }),
    c('nina', 0, -2.85, 'scared', 0.3, { vx: -0.26, startAt: 1.1 })],
  17: [c('kid', -0.35, -0.4, 'grin', 0.25, { wave: 0.95 }),
    c('leo', -1.05, -1.6, 'smile', 0.3, { wave: 0.9 }),
    c('maya', -0.75, -2.5, 'smile', 0.3, { wave: 0.9 }),
    c('nina', 0.3, -2.6, 'smile', 0.25, { wave: 0.9 })],
  18: [c('kid', -0.55, -0.9, 'grin', 0.4, { wave: 0.85, lookAmp: 0.5 }),
    c('leo', 0.75, -1.9, 'smile', 0.45, { wave: 0.6 }),
    c('maya', 0.7, -3.0, 'smile', 0.45, { wave: 0.6 })],
  19: [c('leo', -1.05, -1.7, 'smile', 0.45, { wave: 0.7 }),
    c('sam', -0.5, -2.7, 'smile', 0.45, { wave: 0.7 }),
    c('kid', 0.35, -1.1, 'grin', 0.5, { wave: 0.85 }),
    c('nina', 1.05, -1.8, 'smile', 0.5, { wave: 0.7 })],
};
const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  // Jatuh: gerak berhenti di fallAt, fase langkah membeku di titik itu.
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const dist = v * tMove;
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const moving = v > 0.02;
  const stride = (moving ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  // Pantulan (meet) atau minggir menyamping yang baru aktif setelah
  // startAt (klimaks teriakan): vx hanya bekerja sesudah startAt.
  const tx = cast.meet !== undefined && t > cast.meet ? 2 * cast.meet - t
    : cast.startAt !== undefined ? Math.max(0, t - cast.startAt) : t;
  const lookAmp = cast.lookAmp ?? 0.32;
  return {
    who: cast.who,
    p: [cast.p[0] + vx * tx + swayX + trembleX, 0, cast.p[2] + cast.speed * tMove],
    ry: cast.ry + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 * (1 - fall) : 0),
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
    // Jalan maju condong ringan ke depan, lari lebih condong.
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 ? 0.05 : 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
