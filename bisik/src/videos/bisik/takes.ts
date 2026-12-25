// SINEMATOGRAFI episode 03 (standar pilot/ep02: tiap beat shot
// sendiri, kamera selalu bergerak). Urutan: crane alun-alun papan
// berbisik, low petugas koin, truck kantor pos, kamera tanah
// lapangan bola, truck pasar nenek, papan aturan whip-in, orbit
// hero coba berbisik, high sekolah, teras kakek senja, crane hari
// pasar gerobak lepas, dolly gerobak meluncur, orbit bisik panik,
// low petugas peluit, close-up adik penyeberangan, low dramatis
// hero sadar, teriakan AWAS dolly dekat, gerobak berhenti jerami
// orbit-crane, papan kecuali Raka push, wide dua kubu crane turun.
// Wajah kit menghadap +z: |az| <= 29 agar wajah terbaca; semua
// jalan maju +z mendekati kamera, follow mengikuti hero.
// Hero besar: radius mayoritas 4,4-6,2 (wide hanya 1/10/19).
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
  // Revisi QC 24 Des: ayunan azimuth dipersempit (papan tidak lagi
  // tersapu keluar frame), hero diperbesar beat 1/8/10/12 lewat
  // radius lebih kecil; gerak kamera tetap dari crane/dolly/truck.
  1: t(-8, 4, 6.0, 5.2, 3.4, 2.3, 'crane', { fov: 50, ty: 1.15, follow: 0.7 }),
  2: t(8, 0, 5.2, 4.6, 0.85, 1.1, 'dolly', { fov: 48, tx: -0.05, ty: 1.32, tz: -0.2 }),
  3: t(-8, -2, 5.6, 5.3, 1.7, 1.9, 'truck', { fov: 48, tx: -0.1, ty: 1.12 }),
  4: t(5, -4, 4.8, 5.4, 0.6, 0.95, 'dolly', { fov: 52, ty: 1.05, tz: -0.55, shake: 1.4 }),
  5: t(-8, 6, 5.5, 5.1, 1.7, 1.9, 'truck', { fov: 48, tx: -0.05, ty: 1.15 }),
  6: t(-5, -3, 5.9, 5.4, 1.7, 1.55, 'whip', { fov: 48, roll: 4.5, ty: 1.3, tz: -0.7 }),
  7: t(8, -7, 5.5, 5.1, 1.9, 1.5, 'orbit', { fov: 48, ty: 1.08, tz: 0.1 }),
  8: t(7, -6, 5.7, 5.2, 3.7, 3.1, 'orbit', { fov: 50, ty: 1.0, tz: -0.7 }),
  9: t(-9, 7, 5.15, 4.85, 1.6, 1.8, 'truck', { fov: 47, tx: -0.22, ty: 1.08, shake: 0.7 }),
  10: t(-11, 9, 5.7, 6.3, 2.0, 3.8, 'crane', { fov: 51, ty: 1.1, tz: -0.8 }),
  11: t(-6, 3, 5.2, 5.55, 0.85, 1.15, 'dolly', { fov: 51, tx: 0.05, ty: 1.12, shake: 1.6 }),
  12: t(8, -7, 5.8, 5.4, 2.4, 1.9, 'orbit', { fov: 52, roll: -3, ty: 1.0, tz: -0.5, shake: 2.5 }),
  13: t(6, -5, 5.9, 5.5, 0.78, 1.05, 'push', { fov: 49, tx: -0.1, ty: 1.3, tz: -0.9 }),
  14: t(-6, 4, 5.5, 5.1, 1.55, 1.4, 'orbit', { fov: 47, tx: 0.05, ty: 1.22, tz: -0.35 }),
  15: t(-8, -4, 5.2, 4.6, 0.65, 0.95, 'dolly', { fov: 47, tx: 0.1, ty: 1.25, tz: -0.45 }),
  16: t(4, -4, 4.6, 5.1, 1.15, 1.4, 'dolly', { fov: 51, ty: 1.18, shake: 1.7 }),
  17: t(-8, 7, 6.0, 6.6, 1.6, 3.0, 'crane', { fov: 50, tx: 0.05, ty: 1.15, tz: -0.5 }),
  18: t(6, -3, 5.7, 5.2, 1.8, 1.6, 'push', { fov: 48, ty: 1.25, tz: -0.6, shake: 0.7 }),
  19: t(0, 0, 6.7, 6.1, 2.9, 2.35, 'crane', { fov: 50, ty: 1.05, tz: -0.55, shake: 0.6 }),
};
