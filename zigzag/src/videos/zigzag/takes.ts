// SINEMATOGRAFI episode 13 REVISI 1: kamera lebih
// DEKAT + ty rendah di semua beat (cast besar, tanah
// kosong bawah <=18% pola ep12 rev2, bukan 30-40%),
// beat 12 kamera DEKAT fokus anak dermaga menangis
// (radius 4,15 follow 0,45 tx ke anak, wajah anak
// >=50px still 432, hero mundur kecil kiri-belakang),
// beat 9 guru+teman besar, beat 13/16 renggang papan
// +sungai+anak, beat 18 hero profil menyeberang papan
// (kamera mengikuti x hero, anak masuk frame di akhir),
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
  fov: 52, roll: 0, follow: 1, tx: 0, ty: 1.5, tz: -0.5, shake: 0.8, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-4, 2, 5.55, 5.4, 1.66, 1.6, 'crane', { ty: 1.78, follow: 0.7, tx: 0.16 }),
  2: t(4, 0, 5.15, 4.95, 1.66, 1.72, 'dolly', { ty: 1.8, tx: 0.12 }),
  3: t(-3, 0, 6.35, 6.15, 2.02, 2.06, 'dolly', { ty: 1.98, tx: -0.35 }),
  4: t(3, -2, 5.35, 5.2, 1.64, 1.7, 'dolly', { ty: 1.72, tz: -0.55, tx: 0.02, shake: 0.7 }),
  5: t(-3, -1, 6.0, 5.8, 1.74, 1.68, 'orbit', { roll: 0, ty: 1.96, tz: -0.6, tx: -0.02 }),
  6: t(-3, 2, 5.5, 5.3, 1.54, 1.62, 'dolly', { ty: 1.76, tx: -0.02 }),
  7: t(4, -3, 5.45, 5.25, 1.68, 1.62, 'orbit', { ty: 1.8, tz: -0.5, tx: 0.08 }),
  8: t(3, -3, 5.35, 5.2, 1.72, 1.68, 'orbit', { ty: 1.76, tz: -0.6, tx: 0.08 }),
  9: t(-4, 3, 5.85, 5.7, 1.78, 1.84, 'dolly', { ty: 1.9, tx: 0.22, shake: 0.6 }),
  10: t(-4, 3, 5.55, 5.4, 1.62, 1.7, 'crane', { ty: 1.78, tz: -0.7, tx: 0.02 }),
  11: t(-6, -3, 6.2, 6.0, 1.72, 1.76, 'dolly', { ty: 2.08, tz: -0.7, tx: 0.38, shake: 0.7 }),
  12: t(2, 0, 4.95, 4.8, 1.8, 1.74, 'orbit', { ty: 1.82, tz: -0.85, tx: 0.58, follow: 0.45, shake: 0.5 }),
  13: t(-4, -2, 6.55, 6.4, 1.9, 1.86, 'push', { ty: 2.08, tz: -0.7, tx: 0.22 }),
  14: t(-4, -2, 6.2, 6.05, 1.8, 1.76, 'orbit', { ty: 2.08, tz: -0.7, tx: 0.48 }),
  15: t(-4, -2, 6.2, 6.05, 1.8, 1.76, 'dolly', { ty: 2.08, tz: -0.7, tx: 0.48 }),
  16: t(-4, -6, 6.55, 6.4, 1.86, 1.9, 'dolly', { ty: 2.08, tz: -0.7, tx: 0.5 }),
  17: t(-6, -3, 6.45, 6.25, 1.8, 1.86, 'dolly', { ty: 2.08, tz: -0.68, tx: 0.2, shake: 0.6 }),
  18: t(-8, -6, 6.1, 5.95, 2.0, 1.96, 'dolly', { ty: 2.16, tz: -0.55, tx: 0.72, follow: 0.68, shake: 0.5 }),
  19: t(3, -2, 6.9, 6.7, 1.76, 1.72, 'push', { ty: 2.08, tz: -0.8, tx: 0.15, shake: 0.6 }),
  20: t(0, 0, 6.3, 6.1, 1.8, 1.74, 'crane', { ty: 2.08, tz: -0.8, tx: -0.3, shake: 0.5 }),
};
