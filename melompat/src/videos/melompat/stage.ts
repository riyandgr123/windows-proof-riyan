// Stage episode 05 "Semua Orang Wajib Melompat… Kecuali Aku" (Raka).
// MEKANIK MELOMPAT: semua warga melompat parabola terus-menerus
// (amplitudo hover=0,55..1,0, frekuensi ~1,35 lompat/detik, fase
// beda per orang). Kaki MENAPAK tanah persis di titik terendah
// parabola (y=0 kontak), lalu terangkat; bayangan selalu di bawah
// pelompat, mengecil+memudar saat tinggi (set.tsx), cincin debu
// di titik tumpu (props.tsx). Hero Raka hover=0 SELALU berjalan
// pelan biasa, fase langkah dari jarak nyata, bayangan menempel.
// Beat 17 hero menunduk masuk kolong panggung (kneel=crouch,
// pitch depan, badan turun), beat 18 bangkit angkat lonceng.
// TANPA balon kata, TANPA mulut overlay (pelajaran veto ep03):
// ekspresi murni kit. Lengan meraih = lengan ASLI kit (arms).
// Anti-tabrakan: lane x berjarak >=0,72 saat z bersilangan.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; hopPhase?: number;
  // Lengan ASLI kit (rotasi bahu): flex=ayun depan, abd=samping, elbow=siku.
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.45, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr,
     hover: who === 'kid' ? 0 : 0.68, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: papan aturan + warga melompat besar, hero jalan pelan
  1: [c('kid', -0.3, -0.25, 'wow', 0.3, { lookAmp: 0.5, wave: 0.55 }),
    c('leo', 0.92, -1.0, 'grin', 0.22, { hover: 1.18, hopPhase: -0.356 }),
    c('maya', 0.22, -2.05, 'smile', 0.25, { hover: 1.05, hopPhase: -0.726 }),
    c('sam', -0.95, -1.05, 'grin', 0.22, { hover: 1.12, hopPhase: -0.096 })],
  // 2 harga: petugas melompat ambil koin hero yang jalan biasa
  2: [c('dad', 0.32, -0.85, 'angry', 0.14, { wave: 0.9, hover: 0.62 }),
    c('kid', -0.88, -1.25, 'worried', 0.32, { lookAmp: 0.8 }),
    c('leo', -1.15, -2.6, 'smile', 0.45)],
  // 3 antre roti melompat di tempat, hero jalan melewati antrean
  3: [c('leo', -0.62, -1.45, 'smile', 0.06, { hover: 0.68, hopPhase: 0.07 }),
    c('maya', -0.62, -2.3, 'grin', 0.06, { hover: 0.78, hopPhase: 0.7 }),
    c('sam', -0.62, -3.15, 'smile', 0.06, { hover: 0.65, hopPhase: 0.33 }),
    c('kid', 0.68, -1.05, 'wow', 0.38, { lookAmp: 0.7 })],
  // 4 tukang roti (leo) melompat bawa nampan, roti menari (props)
  4: [c('leo', -0.55, -1.25, 'grin', 0.3, { hover: 0.52, hopPhase: 0.021, arms: { flex: 0.72, abd: 0, elbow: 0.08 } }),
    c('kid', 0.68, -0.85, 'wow', 0.34, { lookAmp: 0.75 }),
    c('maya', 1.0, -2.3, 'smile', 0.42, { hover: 0.8, hopPhase: 0.266 })],
  // 5 nenek pogo di pasar (mom + tongkat pogo props)
  5: [c('mom', -0.38, -1.75, 'grin', 0.32, { hover: 0.9, arms: { flex: 1.15, abd: 0, elbow: 0.08 } }),
    c('kid', 0.62, -1.0, 'wow', 0.36, { lookAmp: 0.85 }),
    c('sam', 1.08, -2.85, 'smile', 0.45, { hover: 0.7 })],
  // 6 polisi lalu lintas melompat di persimpangan
  6: [c('dad', 0.05, -1.55, 'grin', 0.06, { hover: 0.82, hopPhase: 0.069, wave: 0.95 }),
    c('kid', -0.85, -0.75, 'wow', 0.3, { lookAmp: 0.8 }),
    c('leo', 0.98, -1.95, 'smile', 0.3, { hover: 0.78, hopPhase: 0.27 })],
  // 7 papan aturan JANGAN BERJALAN BIASA
  7: [c('kid', -0.55, -0.9, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    c('leo', 0.62, -2.5, 'grin', 0.45, { hover: 0.85 }),
    c('maya', 0.8, -1.85, 'smile', 0.35, { hover: 0.95 })],
  // 8 hero tak bisa melompat, jalan pelan, jejak kaki (props)
  8: [c('kid', 0, -1.0, 'sad', 0.3, { sway: 0.05, lookAmp: 1.0 }),
    c('leo', -1.0, -1.9, 'wow', 0.4, { hover: 0.88, hopPhase: 0.85 }),
    c('maya', 1.0, -1.9, 'wow', 0.4, { hover: 0.95, hopPhase: 0.48 })],
  // 9 sekolah: teman melompat tinggi menertawakan hero
  9: [c('mrsgreen', 0, -3.05, 'neutral', 0.12, { hover: 0.5 }),
    c('leo', -1.05, -1.65, 'laugh', 0.1, { wave: 0.8, hover: 1.05, hopPhase: 0.7 }),
    c('maya', 1.05, -1.65, 'laugh', 0.1, { wave: 0.8, hover: 1.0, hopPhase: 0.33 }),
    c('nina', -0.55, -2.65, 'grin', 0.1, { hover: 0.95, hopPhase: 0.96 }),
    c('sam', 0.55, -2.65, 'grin', 0.1, { hover: 0.9, hopPhase: 0.59 }),
    c('kid', 0, -0.25, 'sad', 0.32, { lookAmp: 0.9 })],
  // 10 ibu kalimat tanaman, senja teras: ibu lompat kecil lembut
  10: [c('mom', -0.5, -0.5, 'smile', 0.08, { hover: 0.3, wave: 0.45 }),
    c('kid', 0.62, -0.65, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: petugas melompat membawa lonceng emas besar
  11: [c('kid', -0.85, -0.6, 'wow', 0.34, { lookAmp: 0.9 }),
    c('dad', 0.12, -1.35, 'grin', 0.18, { hover: 0.55, hopPhase: -0.327, arms: { flex: 1.25, abd: 0.05, elbow: 0.08 } }),
    c('leo', -1.05, -1.6, 'grin', 0.35, { wave: 0.7, hover: 0.85, hopPhase: 0.279 }),
    c('maya', 1.05, -1.6, 'grin', 0.32, { wave: 0.7, hover: 0.9, hopPhase: -0.085 })],
  // 12 lonceng jatuh menggelinding ke kolong panggung (props)
  12: [c('kid', -0.84, -0.65, 'wow', 0.16, { lookAmp: 0.9 }),
    c('dad', 0.48, -1.2, 'scared', 0.04, { hover: 0.35, hopPhase: -0.294, tremble: true, arms: { flex: 1.25, abd: 0.05, elbow: 0.08 } }),
    c('leo', 1.18, -2.05, 'scared', 0.25, { hover: 0.7, hopPhase: 0.297 })],
  // 13 warga melompat mencoba masuk kolong, kepala mentok atap
  13: [c('leo', -0.38, -2.1, 'scared', 0.02, { hover: 0.32, hopPhase: 0.078, tremble: true, pitch: 0.5, arms: { flex: 1.2, abd: 0.05, elbow: 0.08 } }),
    c('maya', 0.82, -1.5, 'scared', 0.02, { hover: 0, tremble: true, arms: { flex: 0.9, abd: 0.05, elbow: 0.08 } }),
    c('kid', -0.82, -0.35, 'worried', 0.22, { lookAmp: 0.9 })],
  // 14 petugas melompat berputar-putar, tak bisa menunduk masuk
  14: [c('dad', 0.3, -1.5, 'angry', 0.04, { hover: 0.6, hopPhase: 0.076, kneel: 0.12, tremble: true, spin: 1, pitch: 0.18, arms: { flex: 1.1, abd: 0.05, elbow: 0.08 } }),
    c('kid', -0.82, -0.5, 'worried', 0.22, { lookAmp: 0.85 }),
    c('leo', 1.12, -2.0, 'scared', 0.2, { hover: 0.7, hopPhase: 0.297 })],
  // 15 adik menunggu DI ATAS panggung (baseY=deck), lompat kecil sedih
  15: [c('nina', -0.9, -1.95, 'sad', 0.05, { hover: 0.12, hopPhase: -0.35, baseY: 1.64, tremble: true }),
    c('sam', 0.85, -1.95, 'scared', 0.05, { hover: 0.14, hopPhase: -0.72, baseY: 1.64, tremble: true }),
    c('kid', -0.85, -0.5, 'scared', 0.3, { lookAmp: 0.95 })],
  // 16 hero sadar di depan kolong panggung
  16: [c('kid', -0.45, -0.8, 'wow', 0.24, { lookAmp: 0.95, pitch: 0.16, arms: { flex: 0.95, abd: 0.12, elbow: 0.08 } }),
    c('leo', 1.0, -1.25, 'scared', 0.15, { hover: 0.75 })],
  // 17 KLIMAKS: hero menunduk jalan pelan masuk kolong, meraih lonceng
  17: [c('kid', -0.35, -1.72, 'smile', 0.04, { kneel: 0.25, lookAmp: 0.25, pitch: 0.22, arms: { flex: 1.45, abd: 0.05, elbow: 0.05 } }),
    c('leo', -0.82, -2.45, 'wow', 0.03, { hover: 0.16, hopPhase: -0.296, baseY: 1.64, wave: 0.6 }),
    c('maya', 0.82, -2.45, 'wow', 0.03, { hover: 0, baseY: 1.64, wave: 0.6 })],
  // 18 lonceng berbunyi: hero bangkit angkat lonceng, semua bersorak
  18: [c('kid', 0.05, -1.05, 'grin', 0.24, { armLift: true, lookAmp: 0.3 }),
    c('nina', -0.82, -1.95, 'laugh', 0.06, { wave: 0.9, hover: 0.22, hopPhase: -0.298, baseY: 1.64 }),
    c('sam', 1.15, -2.1, 'smile', 0.18, { wave: 0.9, hover: 0.85, hopPhase: 0.303 }),
    c('leo', -1.02, -1.5, 'smile', 0.18, { wave: 0.9, hover: 0.85, hopPhase: -0.067 })],
  // 19 papan kecuali Raka
  19: [c('kid', -0.55, -0.9, 'grin', 0.38, { wave: 0.85, lookAmp: 0.5 }),
    c('leo', 0.98, -1.95, 'grin', 0.45, { wave: 0.6, hover: 0.9 }),
    c('maya', 0.7, -3.0, 'smile', 0.45, { wave: 0.6, hover: 0.85 })],
  // 20 dua kubu: kiri tim melompat tinggi, kanan hero jalan pelan
  20: [c('leo', -1.0, -1.7, 'grin', 0.3, { wave: 0.7, hover: 1.0 }),
    c('sam', -0.45, -2.7, 'smile', 0.3, { wave: 0.7, hover: 0.95 }),
    c('kid', 0.55, -1.0, 'grin', 0.38, { wave: 0.85 }),
    c('nina', 1.08, -2.05, 'smile', 0.3, { wave: 0.7, hover: 0.85 })],
};
const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number;
  arms?: { flex: number; abd: number; elbow: number };
  pitch: number; roll: number;
};
// Pose angkat lonceng beat 18 (dipakai stage + props agar lonceng
// persis di tangan asli hero): dari menunduk meraih -> berdiri angkat.
export const liftPose = (t: number) => {
  const k = smooth(t / 1.1);
  return { k, flex: 1.3 + (1.75 - 1.3) * k, pitch: 0.2 * (1 - k), drop: 0 };
};

export const animateCast = (cast: Cast, t: number, seed = 0): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const dist = v * tMove;
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const hover = cast.hover ?? 0; // amplitudo lompatan warga
  const baseY = cast.baseY ?? 0;
  const kneel = cast.kneel ?? 0;
  // Lompatan parabola: y = amp * |sin| — nol persis saat mendarat
  // (kontak kaki-tanah), puncak di tengah. Frekuensi naik sedikit
  // dengan kecepatan maju; fase beda tiap orang (seed).
  const hopFreq = 1.25 + cast.speed * 0.55;
  const hopH = hover > 0
    ? hover * Math.pow(Math.abs(Math.sin(Math.PI * (t * hopFreq + seed * 0.37 + (cast.hopPhase ?? 0)))), 0.85)
    : 0;
  // Kaki pelompat menekuk/mengayuh di udara (stride tinggi);
  // hero stride dari gerak jalan nyata; menunduk stride kecil.
  const stride = kneel ? 0.4
    : hover > 0 ? 0.9
    : (v > 0.02 ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  const tx = cast.meet !== undefined && t > cast.meet ? 2 * cast.meet - t
    : cast.startAt !== undefined ? Math.max(0, t - cast.startAt) : t;
  const lookAmp = cast.lookAmp ?? 0.32;
  const lift = cast.armLift ? liftPose(t) : null;
  const arms = lift ? { flex: lift.flex, abd: 0.1, elbow: 0.08 }
    : cast.arms ? { ...cast.arms, flex: cast.arms.flex + Math.sin(t * 2.4 + seed * 2.0) * 0.07 }
    : undefined;
  return {
    who: cast.who,
    p: [cast.p[0] + vx * tx + swayX + trembleX,
        baseY + hopH + (lift ? lift.drop : 0),
        cast.p[2] + cast.speed * tMove],
    ry: cast.ry + (cast.spin ? Math.sin(t * 2.4) * 0.6 * cast.spin : 0)
      + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 * (1 - fall) : 0),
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
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 && !kneel && !lift ? 0.05 : 0,
    hover,
    kneel,
    baseY,
    hopH,
    arms,
    pitch: lift ? lift.pitch : (cast.pitch ?? 0),
    roll: cast.roll ?? 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
