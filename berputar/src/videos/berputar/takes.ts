// SINEMATOGRAFI episode 11: pola kamera ep10 revisi 1
// (cast utuh dari tepi badan |NDC|<=0,85, tanah kosong
// bawah <=18%); beat 5 debat + beat 6 nenek bertukar
// mengikuti naskah; festival 11-17 tx 0,3 (REVISI 1:
// digeser kanan dari 0,22 agar lis komidi + cakram
// tombol utuh bermargin tepi kanan, anak kuadran depan
// komidi utuh di bawah lis); beat 18 hero profil 3/4
// solo diikuti kamera (follow) menekan tombol, kamera
// klimaks TIDAK diubah (kontak f1831 lulus).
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
  5: t(-3, -1, 5.85, 5.65, 1.88, 1.80, 'orbit', { roll: 0, ty: 1.90, tz: -0.6, tx: 0.0 }),
  6: t(-3, 2, 5.50, 5.30, 1.66, 1.76, 'dolly', { ty: 1.86, tx: -0.08 }),
  7: t(4, -3, 5.45, 5.25, 1.86, 1.76, 'orbit', { ty: 1.86, tz: -0.5, tx: 0.05 }),
  8: t(3, -3, 4.80, 4.65, 1.76, 1.68, 'orbit', { ty: 1.56, tz: -0.6, tx: 0.05 }),
  9: t(-4, 3, 5.35, 5.15, 1.82, 1.90, 'dolly', { ty: 1.78, tx: 0.02, shake: 0.6 }),
  10: t(-4, 3, 5.40, 5.20, 1.76, 1.88, 'crane', { ty: 1.88, tz: -0.7, tx: -0.02 }),
  11: t(-6, -3, 5.85, 5.65, 1.86, 1.91, 'dolly', { ty: 1.84, tz: -0.7, tx: 0.3, shake: 0.7 }),
  12: t(-5, -8, 5.85, 5.65, 1.91, 1.86, 'orbit', { ty: 1.84, tz: -0.7, tx: 0.3, shake: 0.8 }),
  13: t(-6, -3, 5.80, 5.60, 1.91, 1.96, 'push', { ty: 1.84, tz: -0.7, tx: 0.3 }),
  14: t(-5, -2, 5.80, 5.60, 1.86, 1.81, 'orbit', { ty: 1.84, tz: -0.68, tx: 0.3 }),
  15: t(-6, -3, 5.90, 5.70, 1.89, 1.85, 'dolly', { ty: 1.84, tz: -0.7, tx: 0.3 }),
  16: t(-4, -7, 5.80, 5.60, 1.89, 1.95, 'dolly', { ty: 1.84, tz: -0.7, tx: 0.3 }),
  17: t(-6, -3, 5.75, 5.55, 1.83, 1.91, 'dolly', { ty: 1.84, tz: -0.68, tx: 0.3, shake: 0.6 }),
  18: t(-10, -8, 4.80, 4.65, 2.05, 1.98, 'dolly', { ty: 1.66, tz: -0.5, tx: 0.62, follow: 0.85, shake: 0.5 }),
  19: t(3, -2, 6.60, 6.40, 1.86, 1.82, 'push', { ty: 2.12, tz: -0.8, tx: 0.45, shake: 0.6 }),
  20: t(0, 0, 6.30, 6.10, 1.98, 1.86, 'crane', { ty: 2.04, tz: -0.8, tx: 0.15, shake: 0.5 }),
};
