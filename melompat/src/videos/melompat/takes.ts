// SINEMATOGRAFI episode 04 (standar ep03: tiap beat shot sendiri,
// kamera selalu bergerak, |az| kecil agar wajah + papan utuh).
// Beat celah kunci (11-13,16) kamera rendah ty kecil agar celah
// batu + kunci emas + jarak tangan warga terbaca; beat 14 gerbang
// terkunci; beat 16 dolly dekat berlutut; 17 crane gerbang terbuka.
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
  fov: 50, roll: 0, follow: 1, tx: 0, ty: 1.02, tz: -0.3, shake: 1, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-6, 3, 4.9, 4.6, 2.05, 1.85, 'crane', { fov: 50, ty: 1.12, tz: -0.35, follow: 0.7 }),
  2: t(8, 0, 5.2, 4.6, 0.9, 1.15, 'dolly', { fov: 48, tx: -0.05, ty: 1.35, tz: -0.2 }),
  3: t(-8, -2, 5.6, 5.3, 1.8, 2.0, 'truck', { fov: 48, tx: -0.1, ty: 1.2 }),
  4: t(5, -4, 4.7, 4.9, 1.15, 1.3, 'dolly', { fov: 52, tx: -0.05, ty: 0.92, tz: -0.45, shake: 1.2 }),
  5: t(-8, 6, 5.5, 5.1, 1.8, 2.0, 'truck', { fov: 48, tx: -0.05, ty: 1.2 }),
  6: t(-5, -3, 5.5, 5.2, 1.7, 1.55, 'whip', { fov: 48, roll: 4.5, ty: 1.12, tz: -0.6 }),
  7: t(8, -7, 5.5, 5.1, 2.0, 1.6, 'orbit', { fov: 48, ty: 1.15, tz: 0.1 }),
  8: t(7, -6, 6.1, 5.7, 3.6, 3.2, 'orbit', { fov: 50, ty: 1.5, tz: -0.7 }),
  9: t(-9, 7, 5.15, 4.85, 1.7, 1.9, 'truck', { fov: 47, tx: -0.22, ty: 1.12, shake: 0.7 }),
  10: t(-10, 8, 5.4, 5.0, 1.9, 2.3, 'crane', { fov: 51, ty: 1.2, tz: -0.8 }),
  11: t(-6, 3, 5.15, 4.95, 1.45, 1.55, 'dolly', { fov: 50, tx: 0.05, ty: 1.22, tz: -0.55, shake: 1.1 }),
  12: t(8, -6, 5.25, 5.05, 1.5, 1.4, 'orbit', { fov: 51, roll: -1.5, tx: 0.05, ty: 1.18, tz: -0.6, shake: 1.6 }),
  13: t(6, -5, 5.15, 4.95, 1.35, 1.42, 'push', { fov: 49, tx: -0.02, ty: 1.22, tz: -0.7, follow: 0.65 }),
  14: t(-6, 4, 5.1, 4.9, 1.5, 1.42, 'orbit', { fov: 48, tx: 0.05, ty: 1.22, tz: -0.75, follow: 0.75 }),
  15: t(-8, -4, 5.9, 5.5, 2.3, 2.4, 'dolly', { fov: 48, tx: 0.1, ty: 1.6, tz: -0.6 }),
  16: t(5, -4, 5.1, 4.8, 1.55, 1.65, 'dolly', { fov: 50, tx: 0.2, ty: 1.35, tz: -0.6, shake: 0.8 }),
  17: t(5, -4, 4.45, 4.25, 1.32, 1.4, 'dolly', { fov: 50, tx: 0.02, ty: 1.02, tz: -0.25, follow: 1, shake: 0.7 }),
  18: t(-8, 7, 5.25, 5.5, 1.85, 2.25, 'crane', { fov: 50, tx: 0.05, ty: 1.32, tz: -0.6 }),
  19: t(6, -3, 5.7, 5.2, 1.9, 1.7, 'push', { fov: 48, ty: 1.3, tz: -0.6, shake: 0.7 }),
  20: t(0, 0, 6.7, 6.1, 3.0, 2.45, 'crane', { fov: 50, ty: 1.15, tz: -0.55, shake: 0.6 }),
};
