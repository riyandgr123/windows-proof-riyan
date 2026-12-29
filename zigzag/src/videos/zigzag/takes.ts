// SINEMATOGRAFI episode 13: beat 12 kamera fokus anak
// dermaga kanan menangis (tx ke kanan, papan tengah
// bebas), beat 13-15 renggang papan+sungai+anak,
// beat 18 hero profil menyeberang papan (kamera
// mengikuti x hero, anak masuk frame di akhir),
// beat 19 gerbang terbuka celah tengah utuh.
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
  fov: 52, roll: 0, follow: 1, tx: 0, ty: 1.66, tz: -0.5, shake: 0.8, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-4, 2, 6.00, 5.85, 1.72, 1.66, 'crane', { ty: 1.98, follow: 0.7, tx: 0.16 }),
  2: t(4, 0, 5.60, 5.40, 1.72, 1.8, 'dolly', { ty: 2.00, tx: 0.12 }),
  3: t(-3, 0, 6.65, 6.45, 2.1, 2.16, 'dolly', { ty: 2.16, tx: -0.28 }),
  4: t(3, -2, 5.60, 5.45, 1.7, 1.78, 'dolly', { ty: 1.90, tz: -0.55, tx: 0.02, shake: 0.7 }),
  5: t(-3, -1, 6.05, 5.85, 1.82, 1.74, 'orbit', { roll: 0, ty: 2.04, tz: -0.6, tx: -0.02 }),
  6: t(-3, 2, 5.75, 5.55, 1.58, 1.68, 'dolly', { ty: 1.96, tx: -0.02 }),
  7: t(4, -3, 5.50, 5.30, 1.76, 1.68, 'orbit', { ty: 2.00, tz: -0.5, tx: 0.08 }),
  8: t(3, -3, 5.80, 5.65, 1.92, 1.86, 'orbit', { ty: 2.06, tz: -0.6, tx: 0.12 }),
  9: t(-4, 3, 5.45, 5.30, 1.72, 1.8, 'dolly', { ty: 1.90, tx: 0.05, shake: 0.6 }),
  10: t(-4, 3, 5.45, 5.30, 1.68, 1.78, 'crane', { ty: 2.00, tz: -0.7, tx: 0.02 }),
  11: t(-6, -3, 6.50, 6.30, 1.84, 1.89, 'dolly', { ty: 2.16, tz: -0.7, tx: 0.55, shake: 0.7 }),
  12: t(-3, -5, 5.55, 5.40, 1.86, 1.8, 'orbit', { ty: 1.88, tz: -0.75, tx: 0.45, follow: 0.6, shake: 0.6 }),
  13: t(-4, -2, 6.90, 6.75, 2.22, 2.18, 'push', { ty: 2.30, tz: -0.7, tx: 0.55 }),
  14: t(-4, -2, 6.65, 6.50, 2.08, 2.04, 'orbit', { ty: 2.14, tz: -0.7, tx: 0.6 }),
  15: t(-4, -2, 6.65, 6.50, 2.08, 2.04, 'dolly', { ty: 2.14, tz: -0.7, tx: 0.6 }),
  16: t(-4, -7, 6.80, 6.60, 1.86, 1.9, 'dolly', { ty: 2.22, tz: -0.7, tx: 0.55 }),
  17: t(-6, -3, 6.45, 6.25, 1.78, 1.85, 'dolly', { ty: 2.16, tz: -0.68, tx: 0.35, shake: 0.6 }),
  18: t(-8, -6, 5.90, 5.75, 2.22, 2.18, 'dolly', { ty: 2.28, tz: -0.55, tx: 0.75, follow: 0.68, shake: 0.5 }),
  19: t(3, -2, 7.10, 6.90, 1.88, 1.84, 'push', { ty: 2.40, tz: -0.8, tx: 0.15, shake: 0.6 }),
  20: t(0, 0, 7.05, 6.85, 1.94, 1.86, 'crane', { ty: 2.32, tz: -0.8, tx: -0.35, shake: 0.5 }),
};
