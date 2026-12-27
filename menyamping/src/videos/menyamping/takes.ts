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
  1: t(-4, 2, 4.63, 4.43, 1.5, 1.42, 'crane', { ty: 1.42, follow: 0.7, tx: 0.05 }),
  2: t(4, 0, 4.63, 4.43, 1.48, 1.56, 'dolly', { ty: 1.52, tx: 0.1 }),
  3: t(-3, 0, 4.93, 4.73, 1.55, 1.64, 'dolly', { ty: 1.44, tx: 0.2 }),
  4: t(3, -2, 4.83, 4.98, 1.5, 1.62, 'dolly', { ty: 1.52, tz: -0.55, tx: -0.2, shake: 0.7 }),
  5: t(-3, 2, 4.93, 4.73, 1.5, 1.6, 'dolly', { ty: 1.44, tx: -0.15 }),
  6: t(-3, -1, 5.13, 4.93, 1.58, 1.5, 'orbit', { roll: 0, ty: 1.46, tz: -0.6, tx: -0.1 }),
  7: t(4, -3, 5.03, 4.83, 1.62, 1.5, 'orbit', { ty: 1.46, tz: -0.5, tx: 0.05 }),
  8: t(3, -3, 4.58, 4.38, 1.55, 1.46, 'orbit', { ty: 1.38, tz: -0.6, tx: 0.05 }),
  9: t(-4, 3, 4.93, 4.73, 1.55, 1.64, 'dolly', { ty: 1.46, tx: 0.05, shake: 0.6 }),
  10: t(-4, 3, 4.83, 4.63, 1.55, 1.68, 'crane', { ty: 1.46, tz: -0.7, tx: -0.15 }),
  11: t(-3, 2, 5.33, 5.13, 1.62, 1.72, 'dolly', { ty: 1.55, tz: -0.9, tx: 0.15, shake: 0.7 }),
  12: t(3, -2, 5.29, 5.09, 1.7, 1.62, 'orbit', { roll: -2, ty: 1.55, tz: -0.9, tx: 0.15, shake: 0.9 }),
  13: t(2, -2, 5.58, 5.38, 1.66, 1.7, 'push', { ty: 1.52, tz: -0.9, tx: 0.1 }),
  14: t(-2, 2, 5.33, 5.13, 1.62, 1.58, 'orbit', { ty: 1.55, tz: -0.85, tx: 0.1 }),
  15: t(-2, 1, 5.48, 5.28, 1.66, 1.62, 'dolly', { ty: 1.52, tz: -0.9, tx: 0.1 }),
  16: t(2, -2, 5.38, 5.18, 1.7, 1.74, 'dolly', { ty: 1.55, tz: -0.9, tx: 0.1 }),
  17: t(2, -2, 5.23, 5.03, 1.52, 1.6, 'dolly', { ty: 1.55, tz: -0.8, tx: 0.05, shake: 0.6 }),
  18: t(-6, -3, 5.58, 5.38, 1.56, 1.5, 'dolly', { ty: 1.45, tz: -0.35, tx: -0.05, follow: 0.85, shake: 0.5 }),
  19: t(3, -2, 5.48, 5.28, 1.66, 1.62, 'push', { ty: 1.55, tz: -0.85, tx: 0.1, shake: 0.6 }),
  20: t(0, 0, 5.53, 5.33, 1.8, 1.68, 'crane', { ty: 1.55, tz: -0.8, tx: 0.05, shake: 0.5 }),
};
