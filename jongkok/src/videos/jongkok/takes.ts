// SINEMATOGRAFI episode 07 REVISI2: kamera DEKAT + RENDAH
// (radius 4,2-4,9, camY 1,4-1,75, ty 1,38-1,52) agar subjek
// besar dan tanah kosong bawah <=+-25% frame (zona caption);
// papan satu baris y2,95/3,22 + bintang r0,55 tetap utuh
// (proyeksi simulasi kedua frame still margin <0,92).
// Beat 1 hero besar sekuat thumbnail frame 0; beat 18 hero
// di panggung+bintang+papan satu komposisi rapat.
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
  fov: 52, roll: 0, follow: 1, tx: 0, ty: 1.42, tz: -0.5, shake: 0.8, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-4, 2, 4.6, 4.4, 1.55, 1.45, 'crane', { ty: 1.4, follow: 0.7, tx: 0.3 }),
  2: t(4, 0, 4.7, 4.5, 1.5, 1.6, 'dolly', { ty: 1.44, tx: 0.35 }),
  3: t(-3, 0, 4.8, 4.6, 1.6, 1.7, 'truck', { ty: 1.4, tx: -0.35 }),
  4: t(3, -2, 4.5, 4.7, 1.4, 1.55, 'dolly', { ty: 1.38, tz: -0.55, tx: -0.3, shake: 0.7 }),
  5: t(-3, 2, 4.7, 4.5, 1.55, 1.65, 'truck', { ty: 1.4, tx: -0.35 }),
  6: t(-3, -1, 4.9, 4.7, 1.65, 1.55, 'whip', { roll: 3, ty: 1.42, tz: -0.7, tx: 0.45 }),
  7: t(4, -3, 4.9, 4.7, 1.7, 1.55, 'orbit', { ty: 1.42, tz: -0.3, tx: 0.35 }),
  8: t(3, -3, 4.6, 4.4, 1.6, 1.5, 'orbit', { ty: 1.38, tz: -0.6, tx: 0.15 }),
  9: t(-4, 3, 4.9, 4.7, 1.6, 1.7, 'truck', { ty: 1.42, tx: 0.1, shake: 0.6 }),
  10: t(-4, 3, 4.7, 4.5, 1.6, 1.75, 'crane', { ty: 1.42, tz: -0.7, tx: -0.25 }),
  11: t(-3, 2, 5.1, 4.9, 1.65, 1.75, 'dolly', { ty: 1.46, tz: -0.8, tx: 0.42, shake: 0.7 }),
  12: t(3, -2, 5.0, 4.8, 1.75, 1.65, 'orbit', { roll: -2, ty: 1.46, tz: -0.8, tx: 0.42, shake: 0.9 }),
  13: t(2, -2, 5.3, 5.1, 1.7, 1.75, 'push', { ty: 1.44, tz: -0.85, tx: 0.42 }),
  14: t(-2, 2, 5.3, 5.1, 1.65, 1.6, 'orbit', { ty: 1.46, tz: -0.8, tx: 0.42 }),
  15: t(-2, 1, 5.4, 5.2, 1.7, 1.65, 'dolly', { ty: 1.44, tz: -0.85, tx: 0.42 }),
  16: t(2, -2, 5.2, 5.0, 1.75, 1.8, 'dolly', { ty: 1.44, tz: -0.85, tx: 0.42 }),
  17: t(2, -2, 5.0, 4.8, 1.55, 1.65, 'dolly', { ty: 1.44, tz: -0.65, tx: 0.22, shake: 0.6 }),
  18: t(-3, -1, 4.6, 4.4, 1.6, 1.55, 'dolly', { ty: 1.5, tz: -0.5, tx: 0.02, follow: 0.7, shake: 0.5 }),
  19: t(3, -2, 5.3, 5.1, 1.7, 1.65, 'push', { ty: 1.46, tz: -0.8, tx: 0.25, shake: 0.6 }),
  20: t(0, 0, 5.5, 5.3, 1.9, 1.75, 'crane', { ty: 1.46, tz: -0.7, tx: -0.2, shake: 0.5 }),
};
