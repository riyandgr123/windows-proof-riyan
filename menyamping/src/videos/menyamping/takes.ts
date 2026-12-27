// SINEMATOGRAFI episode 09: kamera dekat pola ep08 revisi1
// (radius 4,3-5,6, ty naik) hero/subjek besar, tanah kosong
// bawah kecil; papan festival kiri-bawah y2,70 + bendera
// emas kanan utuh bebas tumpang tindih (proyeksi simulasi
// kedua frame still, margin |NDC| <0,92). Beat 1 barisan
// menyamping + papan sekuat thumbnail frame 0; beat 18
// hero profil di papan sempit diikuti kamera (follow).
export type Move = 'orbit' | 'dolly' | 'crane' | 'dolly' | 'whip' | 'push' | 'handheld';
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
  1: t(-4, 2, 4.7, 4.55, 1.58, 1.5, 'crane', { ty: 1.42, follow: 0.7, tx: 0.14 }),
  2: t(4, 0, 5.0, 4.8, 1.7, 1.78, 'dolly', { ty: 1.5, tx: 0.12 }),
  3: t(-3, 0, 5.0, 4.8, 1.72, 1.8, 'dolly', { ty: 1.42, tx: 0.22 }),
  4: t(3, -2, 4.75, 4.6, 1.66, 1.74, 'dolly', { ty: 1.5, tz: -0.55, tx: 0.12, shake: 0.7 }),
  5: t(-3, 2, 4.93, 4.73, 1.5, 1.6, 'dolly', { ty: 1.44, tx: -0.15 }),
  6: t(-3, -1, 5.15, 4.95, 1.74, 1.66, 'orbit', { roll: 0, ty: 1.44, tz: -0.6, tx: 0.16 }),
  7: t(4, -3, 4.85, 4.65, 1.72, 1.62, 'orbit', { ty: 1.44, tz: -0.5, tx: 0.08 }),
  8: t(3, -3, 4.65, 4.45, 1.62, 1.54, 'orbit', { ty: 1.38, tz: -0.6, tx: 0.12 }),
  9: t(-4, 3, 4.8, 4.6, 1.68, 1.76, 'dolly', { ty: 1.44, tx: 0.05, shake: 0.6 }),
  10: t(-4, 3, 4.83, 4.63, 1.62, 1.74, 'crane', { ty: 1.46, tz: -0.7, tx: -0.04 }),
  11: t(-25, -21, 4.95, 4.75, 2.85, 2.92, 'dolly', { ty: 1.37, tz: -0.8, tx: 0.28, shake: 0.7 }),
  12: t(-20, -25, 5.05, 4.85, 2.9, 2.85, 'orbit', { roll: -2, ty: 1.37, tz: -0.8, tx: 0.28, shake: 0.9 }),
  13: t(-23, -19, 5.0, 4.8, 2.92, 2.98, 'push', { ty: 1.35, tz: -0.8, tx: 0.28 }),
  14: t(-23, -19, 5.05, 4.85, 2.85, 2.8, 'orbit', { ty: 1.37, tz: -0.78, tx: 0.28 }),
  15: t(-23, -19, 5.15, 4.95, 2.88, 2.84, 'dolly', { ty: 1.37, tz: -0.8, tx: 0.34 }),
  16: t(-20, -24, 5.05, 4.85, 2.88, 2.94, 'dolly', { ty: 1.37, tz: -0.8, tx: 0.28 }),
  17: t(-23, -19, 4.95, 4.75, 2.82, 2.9, 'dolly', { ty: 1.37, tz: -0.78, tx: 0.28, shake: 0.6 }),
  18: t(-20, -16, 3.6, 3.45, 2.12, 2.05, 'dolly', { ty: 1.26, tz: -0.45, tx: 0.64, follow: 0.88, shake: 0.5 }),
  19: t(3, -2, 5.48, 5.28, 1.66, 1.62, 'push', { ty: 1.55, tz: -0.85, tx: 0.1, shake: 0.6 }),
  20: t(0, 0, 5.65, 5.45, 1.8, 1.68, 'crane', { ty: 1.55, tz: -0.8, tx: 0.0, shake: 0.5 }),
};
