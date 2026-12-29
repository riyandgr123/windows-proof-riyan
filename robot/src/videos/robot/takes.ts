// SINEMATOGRAFI episode 12 REVISI 2: beat 12 kamera
// DEKAT fokus anak menangis (radius 3,3 follow 0,5,
// wajah anak ~52px still), beat 13-15 renggang aktor
// march sejajar tombol + hero kiri (radius 5,2 tx 0,6).
// REVISI 1: kamera lebih dekat
// (cast besar, tanah kosong bawah <=18% KEDUA still),
// warga profil 3/4 lengan horizontal terbaca; beat 12
// kamera fokus anak balik gerbang (radius kecil, tx ke
// anak); beat 19 gerbang terbuka celah tengah utuh;
// beat 18 hero profil solo membungkuk tekan tombol.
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
  1: t(-4, 2, 5.55, 5.4, 1.72, 1.66, 'crane', { ty: 1.82, follow: 0.7, tx: 0.16 }),
  2: t(4, 0, 5.15, 4.95, 1.72, 1.8, 'dolly', { ty: 1.84, tx: 0.12 }),
  3: t(-3, 0, 6.2, 6.0, 2.1, 2.16, 'dolly', { ty: 2.0, tx: -0.28 }),
  4: t(3, -2, 5.15, 5.0, 1.7, 1.78, 'dolly', { ty: 1.74, tz: -0.55, tx: 0.02, shake: 0.7 }),
  5: t(-3, -1, 5.6, 5.4, 1.82, 1.74, 'orbit', { roll: 0, ty: 1.88, tz: -0.6, tx: -0.02 }),
  6: t(-3, 2, 5.3, 5.1, 1.58, 1.68, 'dolly', { ty: 1.8, tx: -0.02 }),
  7: t(4, -3, 5.05, 4.85, 1.76, 1.68, 'orbit', { ty: 1.84, tz: -0.5, tx: 0.08 }),
  8: t(3, -3, 5.35, 5.2, 1.74, 1.68, 'orbit', { ty: 1.7, tz: -0.6, tx: 0.12 }),
  9: t(-4, 3, 5.0, 4.85, 1.72, 1.8, 'dolly', { ty: 1.74, tx: 0.05, shake: 0.6 }),
  10: t(-4, 3, 5.0, 4.85, 1.68, 1.78, 'crane', { ty: 1.84, tz: -0.7, tx: 0.02 }),
  11: t(-6, -3, 5.75, 5.55, 1.84, 1.89, 'dolly', { ty: 1.84, tz: -0.7, tx: 0.0, shake: 0.7 }),
  12: t(0, -2, 3.85, 3.7, 1.84, 1.78, 'orbit', { ty: 1.68, tz: -0.8, tx: -0.22, follow: 0.55, shake: 0.6 }),
  13: t(-4, -2, 5.75, 5.6, 1.94, 1.9, 'push', { ty: 1.82, tz: -0.7, tx: 0.38 }),
  14: t(-4, -2, 5.75, 5.6, 1.94, 1.9, 'orbit', { ty: 1.82, tz: -0.7, tx: 0.38 }),
  15: t(-4, -2, 5.75, 5.6, 1.94, 1.9, 'dolly', { ty: 1.82, tz: -0.7, tx: 0.38 }),
  16: t(-4, -7, 6.05, 5.85, 1.86, 1.9, 'dolly', { ty: 1.9, tz: -0.7, tx: 0.02 }),
  17: t(-6, -3, 5.7, 5.5, 1.78, 1.85, 'dolly', { ty: 1.84, tz: -0.68, tx: 0.05, shake: 0.6 }),
  18: t(-10, -8, 4.15, 4.02, 1.86, 1.8, 'dolly', { ty: 1.48, tz: -0.5, tx: 0.62, follow: 0.85, shake: 0.5 }),
  19: t(3, -2, 6.35, 6.15, 1.88, 1.84, 'push', { ty: 2.08, tz: -0.8, tx: 0.35, shake: 0.6 }),
  20: t(0, 0, 6.3, 6.1, 1.94, 1.86, 'crane', { ty: 2.0, tz: -0.8, tx: -0.35, shake: 0.5 }),
};
