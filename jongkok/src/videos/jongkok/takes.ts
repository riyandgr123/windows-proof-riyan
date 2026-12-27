// SINEMATOGRAFI episode 07: tiap beat shot sendiri, kamera
// selalu bergerak, |az| kecil agar wajah + papan + pose
// jongkok utuh dalam frame. REVISI1 kamera rapat/rendah: radius 4,5-5,2 camY 1,6-2,1 tanah kosong bawah jauh berkurang, subjek besar. ty 1,05-1,18 (warga jongkok rendah,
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
  fov: 50, roll: 0, follow: 1, tx: 0, ty: 1.27, tz: -0.4, shake: 1, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-5, 3, 5.0, 4.7, 1.85, 1.65, 'crane', { fov: 52, ty: 1.19, follow: 0.65, tx: 0.05 }),
  2: t(5, 0, 5.1, 4.8, 1.7, 1.8, 'dolly', { fov: 50, ty: 1.25, tz: -0.4, tx: 0.05 }),
  3: t(-4, 0, 4.9, 4.6, 1.85, 1.95, 'truck', { fov: 50, ty: 1.17, tx: -0.05 }),
  4: t(3, -2, 4.6, 4.8, 1.6, 1.75, 'dolly', { fov: 52, ty: 1.12, tz: -0.5, tx: 0.05, shake: 0.9 }),
  5: t(-4, 3, 4.8, 4.6, 1.8, 1.9, 'truck', { fov: 50, ty: 1.17 }),
  6: t(-3, -1, 5.2, 4.9, 1.9, 1.75, 'whip', { fov: 50, roll: 4, ty: 1.22, tz: -0.7 }),
  7: t(5, -4, 5.2, 4.9, 1.95, 1.7, 'orbit', { fov: 50, ty: 1.19, tz: -0.1 }),
  8: t(4, -4, 4.8, 4.5, 1.85, 1.7, 'orbit', { fov: 52, ty: 1.12, tz: -0.6 }),
  9: t(-5, 4, 5.2, 4.9, 1.8, 1.95, 'truck', { fov: 50, ty: 1.19, tx: -0.05, shake: 0.7 }),
  10: t(-5, 4, 4.8, 4.5, 1.85, 2.05, 'crane', { fov: 52, ty: 1.17, tz: -0.7 }),
  11: t(-4, 2, 5.3, 5.0, 1.95, 2.05, 'dolly', { fov: 52, ty: 1.25, tz: -0.7, shake: 0.9 }),
  12: t(4, -3, 5.1, 4.8, 2.05, 1.95, 'orbit', { fov: 52, roll: -2, ty: 1.25, tz: -0.7, tx: -0.05, shake: 1.1 }),
  13: t(3, -3, 5.4, 5.1, 2.0, 2.05, 'push', { fov: 51, ty: 1.22, tz: -0.8, tx: -0.05 }),
  14: t(-3, 2, 5.4, 5.1, 1.95, 1.85, 'orbit', { fov: 50, ty: 1.25, tz: -0.7, tx: 0.05 }),
  15: t(-2, 1, 5.5, 5.2, 2.0, 1.9, 'dolly', { fov: 50, ty: 1.22, tz: -0.8, tx: -0.05 }),
  16: t(3, -3, 5.0, 4.7, 2.05, 2.1, 'dolly', { fov: 52, ty: 1.22, tz: -0.8, tx: -0.05 }),
  17: t(3, -3, 4.8, 4.5, 1.75, 1.85, 'dolly', { fov: 52, ty: 1.22, tz: -0.6, tx: -0.05, shake: 0.8 }),
  18: t(-4, -2, 4.9, 4.6, 1.8, 1.75, 'dolly', { fov: 52, ty: 1.19, tz: -0.5, tx: 0.02, follow: 0.92, shake: 0.6 }),
  19: t(4, -2, 5.0, 4.7, 2.0, 1.9, 'push', { fov: 50, ty: 1.25, tz: -0.7, shake: 0.7 }),
  20: t(0, 0, 5.6, 5.2, 2.5, 2.2, 'crane', { fov: 52, ty: 1.22, tz: -0.6, shake: 0.6 }),
};
