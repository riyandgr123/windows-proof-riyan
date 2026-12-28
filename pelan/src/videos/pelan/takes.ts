// SINEMATOGRAFI episode 10 REVISI 1: radius +0,3 dan ty
// +0,24 dari versi QC 76 (cast utuh dari tepi badan
// |NDC|<=0,85, tanah kosong bawah <=18% terukur proyeksi
// subjek terbawah); papan kiri-atas + balon merah jalur
// kanan utuh bebas tumpang tindih wajah (cek simulasi
// kedua frame still). Beat 18 TIDAK diubah. Beat 1 papan aturan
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
  1: t(-4, 2, 5.30, 5.15, 1.72, 1.64, 'crane', { ty: 1.78, follow: 0.7, tx: 0.18 }),
  2: t(4, 0, 5.60, 5.40, 1.82, 1.90, 'dolly', { ty: 1.90, tx: 0.1 }),
  3: t(-3, 0, 5.80, 5.60, 2.16, 2.24, 'dolly', { ty: 2.00, tx: 0.15 }),
  4: t(3, -2, 5.35, 5.20, 1.78, 1.86, 'dolly', { ty: 1.74, tz: -0.55, tx: 0.1, shake: 0.7 }),
  5: t(-3, 2, 5.50, 5.30, 1.66, 1.76, 'dolly', { ty: 1.86, tx: -0.08 }),
  6: t(-3, -1, 5.85, 5.65, 1.88, 1.80, 'orbit', { roll: 0, ty: 1.90, tz: -0.6, tx: 0.0 }),
  7: t(4, -3, 5.45, 5.25, 1.86, 1.76, 'orbit', { ty: 1.86, tz: -0.5, tx: 0.05 }),
  8: t(3, -3, 4.80, 4.65, 1.76, 1.68, 'orbit', { ty: 1.56, tz: -0.6, tx: 0.05 }),
  9: t(-4, 3, 5.35, 5.15, 1.82, 1.90, 'dolly', { ty: 1.78, tx: 0.02, shake: 0.6 }),
  10: t(-4, 3, 5.40, 5.20, 1.76, 1.88, 'crane', { ty: 1.88, tz: -0.7, tx: -0.02 }),
  11: t(-6, -3, 5.35, 5.15, 2.01, 2.06, 'dolly', { ty: 1.76, tz: -0.7, tx: 0.14, shake: 0.7 }),
  12: t(-5, -8, 5.35, 5.15, 2.06, 2.01, 'orbit', { ty: 1.76, tz: -0.7, tx: 0.14, shake: 0.8 }),
  13: t(-6, -3, 5.50, 5.30, 2.06, 2.11, 'push', { ty: 1.80, tz: -0.7, tx: 0.14 }),
  14: t(-5, -2, 5.30, 5.10, 2.01, 1.96, 'orbit', { ty: 1.76, tz: -0.68, tx: 0.14 }),
  15: t(-6, -3, 5.40, 5.20, 2.04, 2.00, 'dolly', { ty: 1.84, tz: -0.7, tx: 0.14 }),
  16: t(-4, -7, 5.30, 5.10, 2.04, 2.10, 'dolly', { ty: 1.76, tz: -0.7, tx: 0.14 }),
  17: t(-6, -3, 5.25, 5.05, 1.98, 2.06, 'dolly', { ty: 1.76, tz: -0.68, tx: 0.14, shake: 0.6 }),
  18: t(-18, -14, 3.70, 3.55, 2.05, 1.98, 'dolly', { ty: 1.38, tz: -0.4, tx: 0.42, follow: 0.88, shake: 0.5 }),
  19: t(3, -2, 5.90, 5.70, 1.86, 1.82, 'push', { ty: 1.94, tz: -0.8, tx: 0.05, shake: 0.6 }),
  20: t(0, 0, 6.10, 5.90, 1.98, 1.86, 'crane', { ty: 1.96, tz: -0.8, tx: 0.02, shake: 0.5 }),
};
