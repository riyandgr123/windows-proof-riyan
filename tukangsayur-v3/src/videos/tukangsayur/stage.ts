// Stage v3: dua tokoh kit roblox BERAKTING di set 3D (bukan
// berjalan menembus gerobak): ibu 'mom' kiri, tukang 'dad' kanan,
// gerobak 3D di tengah (props.tsx). speed 0 = posisi tetap
// menapak tanah, akting lewat wave (lengan terangkat), look
// (kepala menoleh), expr kit. TANPA mulut overlay (veto ep03).
// animateCast pola episode-04 melayang (terbukti render).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
};
const c = (who: string, x: number, z: number, expr: string, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed: 0, expr, hover: 0, ...extra });

export const IBU_X = -1.02, IBU_Z = -0.82;
export const TUKANG_X = 1.0, TUKANG_Z = -0.95;

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: ibu angkat uang (wave), tukang senyum menyambut
  1: [c('mom', IBU_X, IBU_Z, 'smile', { wave: 0.85, lookAmp: 0.35 }),
    c('dad', TUKANG_X, TUKANG_Z, 'smile', { wave: 0.4, lookAmp: 0.4 })],
  // 2 nawar close: ibu menunjuk ikat kangkung, tukang memegangnya
  2: [c('mom', -0.88, -0.72, 'grin', { wave: 0.95, lookAmp: 0.3 }),
    c('dad', 0.88, -0.85, 'smile', { wave: 0.9, lookAmp: 0.35 })],
  // 3 bonus: ibu shock kantong membesar, tukang grin menambah
  3: [c('mom', IBU_X, IBU_Z, 'wow', { wave: 0.3, lookAmp: 0.55 }),
    c('dad', TUKANG_X, TUKANG_Z, 'grin', { wave: 0.95, lookAmp: 0.35 })],
  // 4 punchline: ibu usaha menyeret (tremble kecil), tukang senyum
  4: [c('mom', IBU_X, IBU_Z, 'worried', { wave: 0.65, tremble: true, lookAmp: 0.3 }),
    c('dad', TUKANG_X, TUKANG_Z, 'smile', { wave: 0.35, lookAmp: 0.45 })],
  // 5 bengong: tukang wow + tanda "?" (props), motor kosong
  5: [c('mom', IBU_X, IBU_Z, 'worried', { wave: 0.65, tremble: true, lookAmp: 0.3 }),
    c('dad', TUKANG_X, TUKANG_Z, 'wow', { wave: 0.15, lookAmp: 0.6 })],
};
const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const phase = seed * 1.7 + (v * t) / STEP_LEN(cast.who);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  return {
    who: cast.who,
    p: [cast.p[0] + vx * t + swayX + trembleX, 0, cast.p[2] + cast.speed * t],
    ry: cast.ry,
    expr: cast.expr,
    walk: phase,
    stride: 0,
    stepLen: STEP_LEN(cast.who),
    wave: (cast.wave ?? 0) * smooth((t - 0.2) / 0.45),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall: 0,
    lean: cast.tremble ? 0.1 : 0.03,
    hover: 0,
    kneel: 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  return animateCast(cast[0], t, 0);
};
