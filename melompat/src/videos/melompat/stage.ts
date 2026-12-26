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
  baseY?: number; spin?: number;
  // Lengan ASLI kit (rotasi bahu): flex=ayun depan, abd=samping, elbow=siku.
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.45, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr,
     hover: who === 'kid' ? 0 : 0.68, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook: papan aturan + warga melompat besar, hero jalan pelan
  1: [c('kid', -0.35, -0.35, 'wow', 0.36, { lookAmp: 0.5, wave: 0.55 }),
    c('leo', 0.75, -1.7, 'grin', 0.4, { hover: 0.9 }),
    c('maya', 1.08, -0.95, 'smile', 0.4, { hover: 1.0 }),
    c('sam', 0.3, -2.75, 'grin', 0.4, { hover: 0.85 })],
  // 2 harga: petugas melompat ambil koin hero yang jalan biasa
  2: [c('dad', 0.55, -0.6, 'angry', 0.14, { wave: 0.9, hover: 0.62 }),
    c('kid', -0.58, -1.3, 'worried', 0.32, { lookAmp: 0.8 }),
    c('leo', -1.08, -2.4, 'smile', 0.45)],
  // 3 antre roti melompat di tempat, hero jalan melewati antrean
  3: [c('leo', -0.85, -1.5, 'smile', 0.06, { hover: 0.6 }),
    c('maya', -0.85, -2.35, 'grin', 0.06, { hover: 0.72 }),
    c('sam', -0.85, -3.2, 'smile', 0.06, { hover: 0.58 }),
    c('kid', 0.55, -1.1, 'wow', 0.38, { lookAmp: 0.7 })],
  // 4 tukang roti (leo) melompat bawa nampan, roti menari (props)
  4: [c('leo', -0.55, -1.7, 'grin', 0.42, { hover: 0.78, arms: { flex: 1.35, abd: 0.2, elbow: 0.15 } }),
    c('kid', 0.62, -0.95, 'wow', 0.36, { lookAmp: 0.75 }),
    c('maya', 1.05, -2.6, 'smile', 0.45, { hover: 0.8 })],
  // 5 nenek pogo di pasar (mom + tongkat pogo props)
  5: [c('mom', -0.6, -1.9, 'grin', 0.34, { hover: 0.95, arms: { flex: 1.15, abd: 0.1, elbow: 0.1 } }),
    c('kid', 0.55, -1.05, 'wow', 0.36, { lookAmp: 0.85 }),
    c('sam', 1.05, -2.9, 'smile', 0.45, { hover: 0.7 })],
  // 6 polisi lalu lintas melompat di persimpangan
  6: [c('dad', 0.1, -1.9, 'grin', 0.1, { hover: 0.85, wave: 0.95 }),
    c('kid', -0.85, -0.8, 'wow', 0.34, { lookAmp: 0.8 }),
    c('leo', 1.05, -2.7, 'smile', 0.45, { hover: 0.75 })],
  // 7 papan aturan JANGAN BERJALAN BIASA
  7: [c('kid', -0.55, -0.9, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    c('leo', 0.8, -2.1, 'grin', 0.45, { hover: 0.85 }),
    c('maya', 1.1, -1.15, 'smile', 0.45, { hover: 0.95 })],
  // 8 hero tak bisa melompat, jalan pelan, jejak kaki (props)
  8: [c('kid', 0, -1.0, 'sad', 0.3, { sway: 0.05, lookAmp: 1.0 }),
    c('leo', -1.0, -1.9, 'wow', 0.4, { hover: 0.8 }),
    c('maya', 1.0, -1.9, 'wow', 0.4, { hover: 0.9 })],
  // 9 sekolah: teman melompat tinggi menertawakan hero
  9: [c('mrsgreen', 0, -2.95, 'neutral', 0.12, { hover: 0.5 }),
    c('leo', -0.92, -1.55, 'laugh', 0.1, { wave: 0.8, hover: 1.05 }),
    c('maya', 0.92, -1.55, 'laugh', 0.1, { wave: 0.8, hover: 1.0 }),
    c('nina', -0.92, -2.5, 'grin', 0.1, { hover: 0.95 }),
    c('sam', 0.92, -2.5, 'grin', 0.1, { hover: 0.9 }),
    c('kid', 0, -0.25, 'sad', 0.32, { lookAmp: 0.9 })],
  // 10 ibu kalimat tanaman, senja teras: ibu lompat kecil lembut
  10: [c('mom', -0.5, -0.5, 'smile', 0.08, { hover: 0.3, wave: 0.45 }),
    c('kid', 0.62, -0.65, 'neutral', 0.24, { lookAmp: 0.55 })],
  // 11 festival: petugas melompat membawa lonceng emas besar
  11: [c('kid', -0.7, -0.8, 'wow', 0.36, { lookAmp: 0.9 }),
    c('dad', 0.45, -1.55, 'grin', 0.3, { hover: 0.72, arms: { flex: 2.3, abd: 0.15, elbow: 0.1 } }),
    c('leo', -1.08, -2.2, 'grin', 0.4, { wave: 0.7, hover: 0.85 }),
    c('maya', 1.15, -2.95, 'grin', 0.35, { wave: 0.7, hover: 0.9 })],
  // 12 lonceng jatuh menggelinding ke kolong panggung (props)
  12: [c('kid', -0.85, -0.85, 'wow', 0.32, { lookAmp: 0.9 }),
    c('dad', 0.75, -2.15, 'scared', 0.12, { hover: 0.6, tremble: true }),
    c('leo', -1.08, -2.35, 'scared', 0.3, { hover: 0.7 })],
  // 13 warga melompat mencoba masuk kolong, kepala mentok atap
  13: [c('leo', -0.55, -1.3, 'scared', 0.07, { hover: 0.95, tremble: true, pitch: 0.3, arms: { flex: 1.1, abd: 0.1, elbow: 0.08 } }),
    c('maya', 0.95, -1.35, 'scared', 0.07, { hover: 1.0, tremble: true, pitch: 0.3, arms: { flex: 1.1, abd: 0.1, elbow: 0.08 } }),
    c('kid', -1.0, -0.45, 'worried', 0.28, { lookAmp: 0.9 })],
  // 14 petugas melompat berputar-putar, tak bisa menunduk masuk
  14: [c('dad', 0.25, -1.4, 'angry', 0.07, { hover: 0.9, tremble: true, spin: 1, pitch: 0.28, arms: { flex: 1.1, abd: 0.1, elbow: 0.08 } }),
    c('kid', -0.9, -0.6, 'worried', 0.3, { lookAmp: 0.85 }),
    c('leo', -1.08, -2.6, 'scared', 0.25, { hover: 0.7 })],
  // 15 adik menunggu DI ATAS panggung (baseY=deck), lompat kecil sedih
  15: [c('nina', -0.75, -2.4, 'sad', 0.05, { hover: 0.32, baseY: 1.52, tremble: true }),
    c('sam', 0.85, -2.5, 'scared', 0.05, { hover: 0.4, baseY: 1.52, tremble: true }),
    c('kid', -0.85, -0.5, 'scared', 0.3, { lookAmp: 0.95 })],
  // 16 hero sadar di depan kolong panggung
  16: [c('kid', -0.45, -0.8, 'wow', 0.24, { lookAmp: 0.95, pitch: 0.16, arms: { flex: 0.95, abd: 0.12, elbow: 0.08 } }),
    c('leo', 1.0, -2.2, 'scared', 0.15, { hover: 0.8 })],
  // 17 KLIMAKS: hero menunduk jalan pelan masuk kolong, meraih lonceng
  17: [c('kid', 0.15, -2.55, 'smile', 0.1, { kneel: 1, lookAmp: 0.25, pitch: 0.52, arms: { flex: 1.35, abd: 0.08, elbow: 0.05 } }),
    c('leo', -1.08, -2.3, 'wow', 0.12, { hover: 0.85 }),
    c('maya', 1.15, -2.4, 'wow', 0.12, { hover: 0.9 })],
  // 18 lonceng berbunyi: hero bangkit angkat lonceng, semua bersorak
  18: [c('kid', 0.15, -1.3, 'grin', 0.3, { armLift: true, lookAmp: 0.3 }),
    c('nina', -0.85, -2.4, 'laugh', 0.1, { wave: 0.9, hover: 0.7, baseY: 1.52 }),
    c('sam', 1.15, -2.2, 'smile', 0.25, { wave: 0.9, hover: 0.95 }),
    c('leo', -1.15, -1.6, 'smile', 0.25, { wave: 0.9, hover: 0.9 })],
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
  return { k, flex: 1.35 + (2.65 - 1.35) * k, pitch: 0.52 * (1 - k), drop: -0.3 * (1 - k) };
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
    ? hover * Math.pow(Math.abs(Math.sin(Math.PI * (t * hopFreq + seed * 0.37))), 0.85)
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
        baseY + hopH - kneel * 0.3 + (lift ? lift.drop : 0),
        cast.p[2] + cast.speed * tMove],
    ry: cast.ry + (cast.spin ? t * 2.6 : 0)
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
