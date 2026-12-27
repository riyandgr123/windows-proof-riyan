// SINEMATOGRAFI episode 08 REVISI 1: kamera LEBIH DEKAT
// (radius 4,05-5,35, ty naik) hero/subjek lebih besar,
// tanah kosong bawah berkurang (veto komposisi QC 63);
// papan festival kiri-bawah y2,70 + balon kanan r0,68 utuh
// bebas tumpang tindih (proyeksi + cek overlap simulasi
// kedua frame still, margin |NDC| <0,92).
// Beat 1 hero besar + dua warga tangan tegak utuh sekuat
// thumbnail frame 0; beat 18 hero profil+tali+pasak rapat.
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
  1: t(-4, 2, 4.53, 4.33, 1.5, 1.42, 'crane', { ty: 1.42, follow: 0.7, tx: 0.12 }),
  2: t(4, 0, 4.63, 4.43, 1.48, 1.56, 'dolly', { ty: 1.52, tx: 0.18 }),
  3: t(-3, 0, 4.93, 4.73, 1.55, 1.64, 'truck', { ty: 1.44, tx: -0.2 }),
  4: t(3, -2, 4.63, 4.78, 1.5, 1.62, 'dolly', { ty: 1.52, tz: -0.55, tx: -0.28, shake: 0.7 }),
  5: t(-3, 2, 4.63, 4.43, 1.5, 1.6, 'truck', { ty: 1.44, tx: -0.2 }),
  6: t(-3, -1, 4.83, 4.63, 1.58, 1.5, 'whip', { roll: 3, ty: 1.46, tz: -0.7, tx: 0.22 }),
  7: t(4, -3, 4.83, 4.63, 1.62, 1.5, 'orbit', { ty: 1.46, tz: -0.3, tx: 0.18 }),
  8: t(3, -3, 4.58, 4.38, 1.55, 1.46, 'orbit', { ty: 1.42, tz: -0.6, tx: 0.12 }),
  9: t(-4, 3, 4.83, 4.63, 1.55, 1.64, 'truck', { ty: 1.46, tx: 0.08, shake: 0.6 }),
  10: t(-4, 3, 4.63, 4.43, 1.55, 1.68, 'crane', { ty: 1.46, tz: -0.7, tx: -0.22 }),
  11: t(-3, 2, 5.33, 5.13, 1.62, 1.72, 'dolly', { ty: 1.58, tz: -0.8, tx: 0.3, shake: 0.7 }),
  12: t(3, -2, 5.29, 5.09, 1.7, 1.62, 'orbit', { roll: -2, ty: 1.58, tz: -0.8, tx: 0.3, shake: 0.9 }),
  13: t(2, -2, 5.43, 5.23, 1.66, 1.7, 'push', { ty: 1.56, tz: -0.85, tx: 0.3 }),
  14: t(-2, 2, 5.43, 5.23, 1.62, 1.58, 'orbit', { ty: 1.58, tz: -0.8, tx: 0.3 }),
  15: t(-2, 1, 5.48, 5.28, 1.66, 1.62, 'dolly', { ty: 1.56, tz: -0.85, tx: 0.3 }),
  16: t(2, -2, 5.38, 5.18, 1.7, 1.74, 'dolly', { ty: 1.56, tz: -0.85, tx: 0.3 }),
  17: t(2, -2, 5.23, 5.03, 1.52, 1.6, 'dolly', { ty: 1.56, tz: -0.65, tx: 0.18, shake: 0.6 }),
  18: t(-3, -1, 5.33, 5.13, 1.56, 1.52, 'dolly', { ty: 1.56, tz: -0.5, tx: 0.18, follow: 0.7, shake: 0.5 }),
  19: t(3, -2, 5.58, 5.38, 1.66, 1.62, 'push', { ty: 1.58, tz: -0.8, tx: 0.22, shake: 0.6 }),
  20: t(0, 0, 5.63, 5.43, 1.8, 1.68, 'crane', { ty: 1.56, tz: -0.7, tx: 0.08, shake: 0.5 }),
};
