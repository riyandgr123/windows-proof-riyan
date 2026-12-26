// SINEMATOGRAFI episode 06: tiap beat shot sendiri, kamera
// selalu bergerak, |az| kecil agar wajah + papan + garis putih
// utuh dalam frame (veto ep05: papan terpotong tepi atas).
// ty 1,2-1,45 dan radius >=5,2 agar papan y<=3,1 dan garis di
// tanah sama-sama terbaca; beat 1 crane tinggi agar barisan
// warga DI ATAS garis terbaca sejak frame awal (hook ep05
// gagal karena warga kecil/tidak terbaca). Beat 18 follow
// rendah: hero di belakang bola mendorong ke garis.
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
  fov: 50, roll: 0, follow: 1, tx: 0, ty: 1.25, tz: -0.4, shake: 1, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-7, 4, 6.1, 5.6, 3.0, 2.4, 'crane', { fov: 50, ty: 1.3, follow: 0.65, tx: 0.1 }),
  2: t(7, 0, 5.4, 5.0, 1.5, 1.7, 'dolly', { fov: 48, ty: 1.3, tz: -0.35, tx: 0.25 }), // revisi2 tx agar petugas utuh tidak terpotong kanan
  3: t(-8, -2, 5.8, 5.5, 2.2, 2.4, 'truck', { fov: 48, ty: 1.25, tx: 0.05 }),
  4: t(4, -3, 5.4, 5.6, 1.8, 2.0, 'dolly', { fov: 50, ty: 1.25, tz: -0.5, tx: 0.22, shake: 0.9 }),
  5: t(-8, 5, 5.7, 5.4, 2.1, 2.3, 'truck', { fov: 48, ty: 1.25 }),
  6: t(-5, -3, 6.3, 5.9, 2.2, 2.0, 'whip', { fov: 48, roll: 4, ty: 1.35, tz: -0.7 }),
  7: t(7, -6, 5.7, 5.4, 2.3, 1.9, 'orbit', { fov: 48, ty: 1.25, tz: -0.1 }),
  8: t(6, -6, 5.9, 5.5, 2.6, 2.3, 'orbit', { fov: 50, ty: 1.3, tz: -0.6 }),
  9: t(-8, 6, 5.5, 5.2, 2.0, 2.2, 'truck', { fov: 47, ty: 1.25, tx: -0.1, shake: 0.7 }),
  10: t(-9, 7, 5.6, 5.2, 2.2, 2.5, 'crane', { fov: 50, ty: 1.25, tz: -0.7 }),
  11: t(-6, 3, 5.8, 5.5, 2.3, 2.45, 'dolly', { fov: 50, ty: 1.35, tz: -0.7, tx: -0.02, shake: 0.9 }),
  12: t(6, -5, 6.0, 5.7, 2.5, 2.35, 'orbit', { fov: 50, roll: -2, ty: 1.3, tz: -0.7, tx: -0.2, shake: 1.1 }),
  13: t(5, -4, 6.0, 5.7, 2.5, 2.6, 'push', { fov: 49, ty: 1.3, tz: -0.8, tx: -0.15 }),
  14: t(-3, 2, 6.9, 6.6, 2.3, 2.2, 'orbit', { fov: 48, ty: 1.25, tz: 0.95, tx: -0.85, follow: 0.35 }), // revisi2 hero latar kanan; target petugas profil+bola
  15: t(-3, 0, 7.2, 6.9, 2.5, 2.4, 'dolly', { fov: 48, ty: 1.3, tz: 1.15, tx: -0.95, follow: 0.35 }), // revisi2 hero latar kanan; target rantai diagonal+bola
  16: t(5, -4, 5.9, 5.6, 2.5, 2.6, 'dolly', { fov: 50, ty: 1.3, tz: -0.8, tx: -0.15 }),
  17: t(5, -4, 5.5, 5.2, 2.0, 2.15, 'dolly', { fov: 50, ty: 1.25, tz: -0.6, tx: -0.05, shake: 0.8 }),
  18: t(-12, -9, 6.2, 5.9, 2.0, 1.9, 'dolly', { fov: 50, ty: 1.05, tz: -0.15, tx: -0.28, follow: 0.92, shake: 0.6 }), // revisi2 PROFIL samping hero utuh kiri bola
  19: t(6, -3, 6.0, 5.6, 2.4, 2.2, 'push', { fov: 48, ty: 1.35, tz: -0.7, shake: 0.7 }),
  20: t(0, 0, 6.8, 6.3, 3.2, 2.7, 'crane', { fov: 50, ty: 1.25, tz: -0.6, shake: 0.6 }),
};
