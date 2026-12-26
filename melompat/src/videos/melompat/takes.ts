// SINEMATOGRAFI episode 04 (standar ep03: tiap beat shot sendiri,
// kamera selalu bergerak, |az| kecil agar wajah + papan utuh).
// Beat celah kunci (11-13,16) kamera rendah ty kecil agar celah
// batu + kunci emas + jarak tangan warga terbaca; beat 14 gerbang
// terkunci; beat 16 dolly dekat berlutut; 17 crane gerbang terbuka.
export type Move = 'orbit' | 'dolly' | 'crane' | 'truck' | 'whip' | 'push' | 'handheld';
export type Take = {
  az: number; azEnd: number; radius: number; radiusEnd: number;
  camY: number; camYEnd: number; fov: number; move: Move;
  roll: number; follow: number; tx: number; ty: number; tz: number;
  shake: number;
};
const t = (az: number, azEnd: number, radius: number, radiusEnd: number,
  camY: number, camYEnd: number, move: Move, o: Partial<Take> = {}): Take => ({
  az, azEnd, radius, radiusEnd, camY, camYEnd, move,
  fov: 50, roll: 0, follow: 1, tx: 0, ty: 1.02, tz: -0.3, shake: 1, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-8, 4, 5.4, 4.7, 2.7, 2.05, 'crane', { fov: 50, ty: 1.28, follow: 0.7 }),
  2: t(8, 0, 5.2, 4.6, 0.9, 1.15, 'dolly', { fov: 48, tx: -0.05, ty: 1.35, tz: -0.2 }),
  3: t(-8, -2, 5.6, 5.3, 1.8, 2.0, 'truck', { fov: 48, tx: -0.1, ty: 1.2 }),
  4: t(5, -4, 4.8, 5.4, 0.7, 1.0, 'dolly', { fov: 52, ty: 1.15, tz: -0.55, shake: 1.4 }),
  5: t(-8, 6, 5.5, 5.1, 1.8, 2.0, 'truck', { fov: 48, tx: -0.05, ty: 1.2 }),
  6: t(-5, -3, 5.9, 5.4, 1.8, 1.6, 'whip', { fov: 48, roll: 4.5, ty: 1.35, tz: -0.7 }),
  7: t(8, -7, 5.5, 5.1, 2.0, 1.6, 'orbit', { fov: 48, ty: 1.15, tz: 0.1 }),
  8: t(7, -6, 6.1, 5.7, 3.6, 3.2, 'orbit', { fov: 50, ty: 1.5, tz: -0.7 }),
  9: t(-9, 7, 5.15, 4.85, 1.7, 1.9, 'truck', { fov: 47, tx: -0.22, ty: 1.12, shake: 0.7 }),
  10: t(-10, 8, 5.8, 6.2, 2.2, 3.6, 'crane', { fov: 51, ty: 1.25, tz: -0.8 }),
  11: t(-6, 3, 5.0, 4.8, 0.75, 0.95, 'dolly', { fov: 50, tx: 0.15, ty: 1.06, tz: -0.5, shake: 1.3 }),
  12: t(8, -6, 5.3, 5.0, 1.7, 1.45, 'orbit', { fov: 51, roll: -2.5, tx: 0.12, ty: 1.18, tz: -0.6, shake: 1.8 }),
  13: t(6, -5, 5.55, 5.2, 0.85, 1.1, 'push', { fov: 49, tx: 0.1, ty: 1.16, tz: -0.8 }),
  14: t(-6, 4, 5.6, 5.2, 1.7, 1.5, 'orbit', { fov: 48, tx: 0.05, ty: 1.25, tz: -0.9 }),
  15: t(-8, -4, 5.2, 4.6, 0.75, 1.0, 'dolly', { fov: 47, tx: 0.15, ty: 1.05, tz: -0.5 }),
  16: t(5, -4, 4.25, 3.95, 0.9, 1.0, 'dolly', { fov: 50, tx: 0.28, ty: 0.92, tz: -0.5, shake: 0.8 }),
  17: t(5, -4, 4.6, 4.3, 0.95, 1.05, 'dolly', { fov: 50, tx: 0.25, ty: 0.95, tz: -0.9, shake: 0.8 }),
  18: t(-8, 7, 5.2, 5.9, 1.35, 2.6, 'crane', { fov: 50, tx: 0.08, ty: 1.3, tz: -0.55 }),
  19: t(6, -3, 5.7, 5.2, 1.9, 1.7, 'push', { fov: 48, ty: 1.3, tz: -0.6, shake: 0.7 }),
  20: t(0, 0, 6.7, 6.1, 3.0, 2.45, 'crane', { fov: 50, ty: 1.15, tz: -0.55, shake: 0.6 }),
};
