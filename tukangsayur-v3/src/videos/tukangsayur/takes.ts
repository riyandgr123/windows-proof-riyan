// Sinematografi v3: kamera perspektif nyata mengelilingi set 3D
// (orbit/truck/push halus = paralaks rumah-pagar-gerobak-tokoh).
// Karakter kit menghadap +z: kamera selalu sisi +z, |az| kecil
// agar wajah + papan Rp5.000 utuh. Radius 4,6 close nawar,
// 6,4 wide hook/punchline (motor kosong masuk frame).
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
  fov: 50, roll: 0, follow: 0, tx: 0, ty: 1.18, tz: -1.0, shake: 0.7, ...o,
});
export const TAKES: Record<number, Take> = {
  1: t(-7, 3, 6.5, 6.0, 2.5, 2.1, 'push', { fov: 50, ty: 1.25 }),
  2: t(6, -2, 5.0, 4.6, 1.9, 1.75, 'dolly', { fov: 48, ty: 1.35, tz: -0.9 }),
  3: t(-6, 4, 6.1, 5.7, 2.3, 2.0, 'truck', { fov: 50, ty: 1.2 }),
  4: t(5, -4, 6.5, 6.1, 2.4, 2.1, 'truck', { fov: 50, ty: 1.2, tx: 0.1 }),
  5: t(-3, 2, 6.1, 5.8, 2.1, 1.95, 'push', { fov: 49, ty: 1.22, tx: 0.12 }),
};
