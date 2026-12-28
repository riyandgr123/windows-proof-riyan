// SINEMATOGRAFI episode 10: kamera dekat pola ep09 revisi2
// (radius 4,3-5,4, ty naik) hero/subjek besar, tanah kosong
// bawah <=20%; papan kiri-atas + balon merah kanan utuh
// bebas tumpang tindih (proyeksi simulasi kedua frame still,
// margin |NDC| <=0,88 cast/prop kunci). Beat 1 papan aturan
// + jam pasir sekuat thumbnail frame 0; beat 18 hero profil
// 3/4 solo diikuti kamera (follow) menangkap tali balon.
export type Move = 'orbit' | 'dolly' | 'crane' | 'whip' | 'push' | 'handheld';
export type Take = {
  az: number; azEnd: number; radius: number; radiusEnd: number;
  camY: number; camYEnd: number; fov: number; move: Move;
  roll: number; follow: number; tx: number; ty: number; tz: number;
  shake: number;
};
const t = (az: number, azEnd: number, radius: number, radiusEnd: number,
  camY: number, camYEnd: number, move: Move, o: Partial<Take> = {}): Take => ({
  az, azEnd, radius, radiusEnd, camY, camYEnd, move,
  fov: 52, roll: 0, follow: 1, tx: 0, ty: 1.5, tz: -0.5, shake: 0.8, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-4, 2, 5.1, 4.95, 1.66, 1.58, 'crane', { ty: 1.58, follow: 0.7, tx: 0.18 }),
  2: t(4, 0, 5.3, 5.1, 1.76, 1.84, 'dolly', { ty: 1.66, tx: 0.1 }),
  3: t(-3, 0, 5.5, 5.3, 2.1, 2.18, 'dolly', { ty: 1.76, tx: 0.22 }),
  4: t(3, -2, 5.05, 4.9, 1.72, 1.8, 'dolly', { ty: 1.66, tz: -0.55, tx: 0.1, shake: 0.7 }),
  5: t(-3, 2, 5.2, 5.0, 1.6, 1.7, 'dolly', { ty: 1.62, tx: -0.08 }),
  6: t(-3, -1, 5.55, 5.35, 1.82, 1.74, 'orbit', { roll: 0, ty: 1.66, tz: -0.6, tx: 0.0 }),
  7: t(4, -3, 5.15, 4.95, 1.8, 1.7, 'orbit', { ty: 1.62, tz: -0.5, tx: 0.05 }),
  8: t(3, -3, 4.5, 4.35, 1.7, 1.62, 'orbit', { ty: 1.48, tz: -0.6, tx: 0.05 }),
  9: t(-4, 3, 5.05, 4.85, 1.76, 1.84, 'dolly', { ty: 1.62, tx: 0.02, shake: 0.6 }),
  10: t(-4, 3, 5.1, 4.9, 1.7, 1.82, 'crane', { ty: 1.64, tz: -0.7, tx: -0.02 }),
  11: t(-6, -3, 5.05, 4.85, 1.95, 2.0, 'dolly', { ty: 1.6, tz: -0.7, tx: 0.3, shake: 0.7 }),
  12: t(-5, -8, 5.05, 4.85, 2.0, 1.95, 'orbit', { ty: 1.6, tz: -0.7, tx: 0.3, shake: 0.8 }),
  13: t(-6, -3, 5.2, 5.0, 2.0, 2.05, 'push', { ty: 1.64, tz: -0.7, tx: 0.32 }),
  14: t(-5, -2, 5.0, 4.8, 1.95, 1.9, 'orbit', { ty: 1.6, tz: -0.68, tx: 0.28 }),
  15: t(-6, -3, 5.1, 4.9, 1.98, 1.94, 'dolly', { ty: 1.6, tz: -0.7, tx: 0.3 }),
  16: t(-4, -7, 5.0, 4.8, 1.98, 2.04, 'dolly', { ty: 1.6, tz: -0.7, tx: 0.32 }),
  17: t(-6, -3, 4.95, 4.75, 1.92, 2.0, 'dolly', { ty: 1.6, tz: -0.68, tx: 0.28, shake: 0.6 }),
  18: t(-18, -14, 3.7, 3.55, 2.05, 1.98, 'dolly', { ty: 1.38, tz: -0.4, tx: 0.42, follow: 0.88, shake: 0.5 }),
  19: t(3, -2, 5.6, 5.4, 1.8, 1.76, 'push', { ty: 1.7, tz: -0.8, tx: 0.05, shake: 0.6 }),
  20: t(0, 0, 5.8, 5.6, 1.92, 1.8, 'crane', { ty: 1.72, tz: -0.8, tx: 0.02, shake: 0.5 }),
};
