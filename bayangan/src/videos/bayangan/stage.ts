// Stage per baris naskah — REVISI GERAK (23 Des, teguran Riyan "kok gak gerak").
//
// AKAR MASALAH v1: `walk` diisi ANGKA KONSTAN (6/8/10) dan posisi `p`
// statis per shot. Di kit RobloxP, walk = FASE langkah (distance/stepLen),
// bukan kecepatan — fase konstan = pose mid-stride BEKU sepanjang shot,
// stride=1 hanya menyalakan pose gait-nya. Kamera push 12% pun berhenti
// di detik 3. Hasil: slideshow ber-caption.
//
// REVISI: tiap karakter punya speed (m/detik) menuju kamera (+z, wajah
// terlihat). Posisi z = z0 + speed*t dan fase walk = fase0 + jarak/stepLen
// (stepLen 0.5 kid / 0.55 lain, sama seperti contoh kit 03_roblox_10s agar
// kaki planted tidak skating). IK walk kit lalu menggerakkan kaki, lutut,
// ayunan lengan + siku, bob badan, sway pinggul, counter-rotation dada.
// Kamera mundur mengikuti hero (lihat Bayangan.tsx) sehingga hero tetap
// ter-frame sementara rumah/pohon/lampion bergeser = parallax hidup.
// Bayangan menempel posisi karakter + lengan bayangan berayun mengikuti
// fase langkah (set.tsx). Freeze HANYA beat cerita (warga menginjak
// bayangan / padam) dan tetap bergetar (tremble) + mata melirik (look).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number;
  expr: string;
  wave?: number;
  lookAmp?: number;
  tremble?: boolean;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.9, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  1: [c('leo', -1.6, -0.6, 'smile', 1.05), c('maya', 1.4, -0.2, 'smile', 1.0), c('kid', 0, 1.6, 'worried', 0.85, { lookAmp: 0.5 })],
  2: [c('sam', -0.7, -0.4, 'scared', 0.55, { tremble: true }), c('kid', 1.3, 1.2, 'wow', 0.8, { lookAmp: 0.6 })],
  3: [c('dad', -1.2, -0.5, 'smile', 1.1), c('kid', 1.4, 1.3, 'neutral', 0.85)],
  4: [c('leo', -1.8, -0.6, 'grin', 1.25), c('nina', 0.2, -0.8, 'grin', 1.2), c('maya', 1.9, -0.6, 'laugh', 1.25), c('kid', 0, 1.9, 'worried', 0.9, { lookAmp: 0.55 })],
  5: [c('kid', 0, 0.6, 'smile', 0.7, { lookAmp: 0.4 })],
  6: [c('mrsgreen', -1.5, -0.6, 'neutral', 0.95), c('leo', 1.0, 0.6, 'blank', 0, { tremble: true }), c('nina', 2.0, 0.6, 'blank', 0, { tremble: true }), c('kid', -0.2, 2.0, 'worried', 0.85, { lookAmp: 0.6 })],
  7: [c('kid', 0, 1.0, 'worried', 0.95, { lookAmp: 0.7 }), c('sam', -1.9, 0.2, 'scared', 0.5, { tremble: true })],
  8: [c('leo', -2.0, -1.1, 'grin', 1.05), c('maya', 2.0, -1.1, 'laugh', 1.05), c('kid', 0, 0.8, 'sad', 0.75, { lookAmp: 0.85 })],
  9: [c('leo', -1.7, 0.2, 'laugh', 0.65, { wave: 0.55 }), c('maya', 1.7, 0.2, 'grin', 0.65, { wave: 0.55 }), c('kid', 0, 1.5, 'sad', 0.7, { lookAmp: 0.85 })],
  10: [c('mom', -1.1, 0.2, 'smile', 0.8), c('kid', 0.9, 1.2, 'neutral', 0.8, { lookAmp: 0.45 })],
  11: [c('kid', 0, 1.4, 'wow', 0.85, { lookAmp: 0.65 }), c('leo', -2, -0.4, 'grin', 1.0, { wave: 0.7 }), c('maya', 2, -0.4, 'grin', 1.0, { wave: 0.7 }), c('dad', -1, -1.8, 'smile', 1.05), c('mom', 1.2, -1.8, 'smile', 1.05)],
  12: [c('leo', -2.1, -0.9, 'scared', 0, { tremble: true }), c('maya', 2.1, -0.9, 'scared', 0, { tremble: true }), c('sam', 0, -2.2, 'scared', 0, { tremble: true }), c('kid', 0, 1.2, 'scared', 0.7, { lookAmp: 0.8 })],
  13: [c('leo', -2.2, -1.0, 'scared', 0, { tremble: true }), c('maya', 2.2, -0.8, 'scared', 0, { tremble: true }), c('sam', 0.4, -2.1, 'scared', 0, { tremble: true }), c('kid', 0, 1.3, 'worried', 0.85, { lookAmp: 0.8 })],
  14: [c('dad', -0.6, -1.8, 'angry', 0.45, { tremble: true }), c('kid', 1.2, 1.1, 'worried', 0.8, { lookAmp: 0.7 }), c('leo', -1.9, 0.4, 'scared', 0, { tremble: true })],
  15: [c('nina', -1.0, -1.0, 'sad', 0.35, { tremble: true }), c('kid', 0.8, 1.0, 'scared', 0.95, { lookAmp: 0.75 })],
  16: [c('kid', 0, 0.4, 'wow', 0.55, { lookAmp: 0.9 })],
  17: [c('kid', 0, 0.2, 'grin', 1.05), c('leo', -2, 0.4, 'smile', 0.7, { wave: 0.9 }), c('maya', 2, 0.4, 'smile', 0.7, { wave: 0.9 })],
  18: [c('kid', 0, 0.5, 'smile', 0.8, { lookAmp: 0.5 })],
  19: [c('kid', 0, 0.8, 'grin', 0.9), c('leo', -1.9, 0.4, 'smile', 0.85, { wave: 0.8 }), c('maya', 1.9, 0.4, 'smile', 0.85, { wave: 0.8 })],
};

export const shadowOf = (shot: number, who: string) =>
  who === 'kid' ? { ahead: -10, scale: 0.55 } : { ahead: 10, scale: 1 };

const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number;
  phase: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0): Animated => {
  const dist = cast.speed * t;
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const stride = cast.speed > 0 ? smooth(t / 0.35) : 0;
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  return {
    who: cast.who,
    p: [cast.p[0] + trembleX, 0, cast.p[2] + dist],
    ry: cast.ry,
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen: STEP_LEN(cast.who),
    wave: (cast.wave ?? 0) * smooth((t - 0.4) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
