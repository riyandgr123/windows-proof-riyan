// Stage episode 04 "Semua Orang Melayang… Kecuali Aku" (Raka).
// MEKANIK MELAYANG: semua warga hover y=0,55 di atas tanah (setinggi
// lutut), kaki mengayuh udara (stride tinggi walau speed kecil),
// bobbing naik-turun, bayangan terpisah di tanah (set.tsx).
// Hero Raka hover=0 SELALU menapak tanah, bayangan menempel.
// Beat 16 hero kneel (berlutut/merangkak): lean depan + badan turun,
// lutut kontak tanah, tangan meraih celah (props).
// TANPA balon kata, TANPA mulut overlay (pelajaran veto ep03):
// ekspresi murni kit. Walk phase dari jarak nyata |v|*t.
// Anti-tabrakan: lane x berjarak >=0,72 saat z bersilangan.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.45, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr,
     hover: who === 'kid' ? 0 : 0.55, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  1: [c('kid', -0.25, -0.7, 'grin', 0.5, { lookAmp: 0.5, wave: 0.55 }),
    c('leo', 0.8, -1.9, 'smile', 0.45), c('maya', 1.05, -1.1, 'smile', 0.45),
    c('sam', 0.45, -2.8, 'smile', 0.45)],
  2: [c('dad', 0.55, -0.6, 'angry', 0.12, { wave: 0.9 }),
    c('kid', -0.58, -1.3, 'worried', 0.34, { lookAmp: 0.8 }),
    c('leo', -1.05, -2.4, 'smile', 0.45)],
  3: [c('dad', -0.8, -1.9, 'smile', 0.55),
    c('kid', 0.55, -1.2, 'smile', 0.45, { lookAmp: 0.6 }),
    c('maya', 0.95, -2.6, 'smile', 0.5)],
  4: [c('leo', -0.95, -1.9, 'grin', 0.5, { wave: 0.85 }),
    c('maya', 0, -2.5, 'laugh', 0.5, { wave: 0.85 }),
    c('sam', 0.95, -3.0, 'grin', 0.5, { wave: 0.85 }),
    c('kid', 0, -0.7, 'wow', 0.35, { lookAmp: 0.7 })],
  5: [c('mom', -0.65, -2.4, 'smile', 0.5, { sway: 0.06 }),
    c('kid', 0.5, -1.2, 'worried', 0.38, { lookAmp: 0.85 })],
  6: [c('kid', -0.55, -0.9, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    c('leo', 0.75, -2.0, 'smile', 0.45), c('sam', 1.0, -1.05, 'smile', 0.45)],
  7: [c('kid', 0, -1.0, 'sad', 0.28, { sway: 0.05, lookAmp: 1.0 }),
    c('leo', -0.98, -1.8, 'wow', 0.4), c('maya', 0.98, -1.8, 'wow', 0.4)],
  8: [c('mrsgreen', 0, -2.85, 'neutral', 0.3, { hover: 0.7 }),
    c('leo', -0.85, -1.35, 'laugh', 0.35, { wave: 0.8, hover: 0.98 }),
    c('maya', 0.85, -1.35, 'laugh', 0.35, { wave: 0.8, hover: 0.98 }),
    c('nina', -0.85, -2.3, 'grin', 0.35, { hover: 1.08 }),
    c('sam', 0.85, -2.3, 'grin', 0.35, { hover: 1.08 }),
    c('kid', 0, -0.35, 'sad', 0.38, { lookAmp: 0.9 })],
  9: [c('dad', -0.48, -0.35, 'smile', 0.1, { wave: 0.4, hover: 0.45 }),
    c('kid', 0.65, -0.55, 'neutral', 0.25, { lookAmp: 0.55 })],
  // 10 festival: petugas (dad) melayang membawa kunci emas besar
  10: [c('kid', -0.55, -0.8, 'wow', 0.4, { lookAmp: 0.9 }),
    c('dad', 0.55, -1.9, 'smile', 0.3, { wave: 0.85, hover: 0.65 }),
    c('leo', -1.05, -2.2, 'grin', 0.4, { wave: 0.7 }),
    c('maya', 1.15, -2.95, 'grin', 0.35, { wave: 0.7 })],
  // 11 kunci jatuh ke celah (props: celah x=0,55 z=-1,15)
  11: [c('kid', -0.65, -0.9, 'wow', 0.35, { lookAmp: 0.9 }),
    c('dad', 0.55, -2.1, 'scared', 0.15, { hover: 0.65, tremble: true }),
    c('leo', -1.05, -2.3, 'scared', 0.3, { sway: 0.06 })],
  // 12 warga meraih dari atas: hover tinggi, tangan tak sampai celah
  12: [c('leo', -0.15, -1.7, 'scared', 0.12, { hover: 0.88, sway: 0.07, tremble: true }),
    c('maya', 1.0, -1.9, 'scared', 0.12, { hover: 0.88, sway: 0.07, tremble: true }),
    c('kid', -0.85, -0.6, 'worried', 0.3, { lookAmp: 0.9 })],
  // 13 petugas berputar meraih, tetap melayang
  13: [c('dad', 0.35, -1.8, 'angry', 0.1, { hover: 0.85, sway: 0.12, tremble: true }),
    c('kid', -0.75, -0.7, 'worried', 0.3, { lookAmp: 0.85 }),
    c('leo', -1.05, -2.6, 'scared', 0.25, { sway: 0.07 })],
  // 14 adik + warga di balik gerbang terkunci (z=-3,1, gerbang z=-2,55)
  14: [c('nina', -0.4, -3.1, 'sad', 0.08, { wave: 0.9, hover: 0.88, tremble: true }),
    c('sam', 0.45, -3.2, 'scared', 0.08, { hover: 0.95, tremble: true }),
    c('kid', -0.85, -0.55, 'scared', 0.3, { lookAmp: 0.95 })],
  // 15 hero sadar di depan celah
  15: [c('kid', -0.35, -0.9, 'wow', 0.25, { wave: 0.75, lookAmp: 0.95 }),
    c('leo', 0.95, -2.2, 'scared', 0.15, { hover: 0.8, sway: 0.06 })],
  // 16 KLIMAKS berlutut/merangkak: hero kneel, maju pelan ke celah
  16: [c('kid', -0.12, -0.38, 'grin', 0.06, { kneel: 1, lookAmp: 0.4 }),
    c('leo', -1.0, -2.0, 'wow', 0.15, { hover: 0.75, sway: 0.05 }),
    c('maya', 1.05, -2.2, 'wow', 0.15, { hover: 0.75, sway: 0.05 })],
  // 17 gerbang terbuka, adik melayang keluar, hero angkat kunci
  17: [c('kid', -0.45, -0.5, 'grin', 0.25, { wave: 1 }),
    c('nina', 0.3, -1.8, 'laugh', 0.4, { wave: 0.9, hover: 0.85 }),
    c('sam', 1.0, -2.35, 'smile', 0.35, { wave: 0.9, hover: 0.95 }),
    c('leo', -1.05, -1.7, 'smile', 0.3, { wave: 0.9, hover: 0.75 })],
  18: [c('kid', -0.55, -0.9, 'grin', 0.4, { wave: 0.85, lookAmp: 0.5 }),
    c('leo', 0.75, -1.9, 'smile', 0.45, { wave: 0.6 }),
    c('maya', 0.7, -3.0, 'smile', 0.45, { wave: 0.6 })],
  // 19 dua kubu: kiri warga melayang tinggi, kanan hero menapak
  19: [c('leo', -1.0, -1.7, 'smile', 0.3, { wave: 0.7, hover: 0.98 }),
    c('sam', -0.45, -2.7, 'smile', 0.3, { wave: 0.7, hover: 1.08 }),
    c('kid', 0.55, -1.0, 'grin', 0.4, { wave: 0.85 }),
    c('nina', 1.05, -2.05, 'smile', 0.3, { wave: 0.7, hover: 1.0 })],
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
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const dist = v * tMove;
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const hover = cast.hover ?? 0;
  const kneel = cast.kneel ?? 0;
  // Kaki warga mengayuh udara terus (stride tinggi) walau melayang
  // hampir diam; hero stride dari gerak nyata, merangkak stride kecil.
  const stride = kneel ? 0.35
    : hover > 0 ? 0.95
    : (v > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const tx = cast.meet !== undefined && t > cast.meet ? 2 * cast.meet - t
    : cast.startAt !== undefined ? Math.max(0, t - cast.startAt) : t;
  const lookAmp = cast.lookAmp ?? 0.32;
  // Bobbing melayang +-0,07; berlutut badan turun 0,06 (lutut ke tanah)
  const bob = hover > 0 ? Math.sin(t * 2.2 + seed * 1.9) * 0.07 : 0;
  return {
    who: cast.who,
    p: [cast.p[0] + vx * tx + swayX + trembleX,
        hover + bob - kneel * 0.32,
        cast.p[2] + cast.speed * tMove],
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
    // Berlutut condong jauh ke depan meraih celah; jalan condong ringan
    lean: kneel ? 0.3 : cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 ? 0.05 : 0,
    hover,
    kneel,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
