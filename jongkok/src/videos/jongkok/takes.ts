// SINEMATOGRAFI episode 07: tiap beat shot sendiri, kamera
// selalu bergerak, |az| kecil agar wajah + papan + pose
// jongkok utuh dalam frame. ty 1,1-1,3 (warga jongkok rendah,
// hero tegak 1,54) radius >=5,2 agar papan y<=3,1 dan
// lingkaran titik jongkok di tanah sama-sama terbaca.
// Beat 1 crane agar warga jongkok massal vs hero tegak besar
// terbaca frame awal. Beat 18 profil samping hero-bintang.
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
  fov: 50, roll: 0, follow: 1, tx: 0, ty: 1.2, tz: -0.4, shake: 1, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-7, 4, 6.1, 5.6, 2.9, 2.3, 'crane', { fov: 50, ty: 1.2, follow: 0.65, tx: 0.1 }),
  2: t(7, 0, 5.6, 5.2, 1.9, 2.0, 'dolly', { fov: 48, ty: 1.25, tz: -0.4, tx: 0.15 }),
  3: t(-8, -2, 5.8, 5.5, 2.2, 2.4, 'truck', { fov: 48, ty: 1.15, tx: 0.05 }),
  4: t(4, -3, 5.4, 5.6, 1.8, 2.0, 'dolly', { fov: 50, ty: 1.1, tz: -0.5, tx: 0.2, shake: 0.9 }),
  5: t(-8, 5, 5.7, 5.4, 2.1, 2.3, 'truck', { fov: 48, ty: 1.15 }),
  6: t(-5, -3, 6.3, 5.9, 2.2, 2.0, 'whip', { fov: 48, roll: 4, ty: 1.25, tz: -0.7 }),
  7: t(7, -6, 5.7, 5.4, 2.3, 1.9, 'orbit', { fov: 48, ty: 1.2, tz: -0.1 }),
  8: t(6, -6, 5.6, 5.3, 2.2, 2.0, 'orbit', { fov: 50, ty: 1.15, tz: -0.6 }),
  9: t(-8, 6, 5.8, 5.5, 2.1, 2.3, 'truck', { fov: 47, ty: 1.2, tx: -0.05, shake: 0.7 }),
  10: t(-9, 7, 5.6, 5.2, 2.2, 2.5, 'crane', { fov: 50, ty: 1.15, tz: -0.7 }),
  11: t(-6, 3, 5.9, 5.6, 2.3, 2.45, 'dolly', { fov: 50, ty: 1.25, tz: -0.7, shake: 0.9 }),
  12: t(6, -5, 6.0, 5.7, 2.5, 2.35, 'orbit', { fov: 50, roll: -2, ty: 1.25, tz: -0.7, tx: -0.1, shake: 1.1 }),
  13: t(5, -4, 6.0, 5.7, 2.4, 2.5, 'push', { fov: 49, ty: 1.2, tz: -0.8, tx: -0.05 }),
  14: t(-4, 3, 6.1, 5.8, 2.3, 2.2, 'orbit', { fov: 48, ty: 1.25, tz: -0.7, tx: 0.1 }),
  15: t(-3, 2, 6.2, 5.9, 2.4, 2.3, 'dolly', { fov: 48, ty: 1.2, tz: -0.8, tx: -0.05 }),
  16: t(5, -4, 5.9, 5.6, 2.5, 2.6, 'dolly', { fov: 50, ty: 1.2, tz: -0.8, tx: -0.1 }),
  17: t(5, -4, 5.5, 5.2, 2.0, 2.15, 'dolly', { fov: 50, ty: 1.2, tz: -0.6, tx: -0.05, shake: 0.8 }),
  18: t(-12, -9, 5.9, 5.6, 1.95, 1.85, 'dolly', { fov: 50, ty: 1.1, tz: -0.1, tx: 0.15, follow: 0.92, shake: 0.6 }),
  19: t(6, -3, 6.0, 5.6, 2.4, 2.2, 'push', { fov: 48, ty: 1.25, tz: -0.7, shake: 0.7 }),
  20: t(0, 0, 6.8, 6.3, 3.1, 2.6, 'crane', { fov: 50, ty: 1.2, tz: -0.6, shake: 0.6 }),
};
