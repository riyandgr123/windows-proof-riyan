// Satu take per baris. REBUILD: fov lebar 54-56 + radius 7.6-9.6 agar
// cast |x|<=1.55 + prop latar utuh dalam frame (QC lama: tokoh samping
// terpotong berulang). az kecil agar papan teks latar tetap terbaca.
export type Take = { az: number; el: number; fov: number; radius: number; push: number; move: 'push' | 'arc' | 'dolly' };
const t = (az: number, radius: number, move: Take['move'] = 'push', el = 10, fov = 54): Take =>
  ({ az, el, fov, radius, push: 0.14, move });
export const TAKES: Record<number, Take> = {
  1: t(-6, 9.4, 'push', 14, 56), 2: t(8, 7.8), 3: t(-10, 8.2, 'dolly'),
  4: t(0, 9.2, 'arc', 13, 56), 5: t(10, 7.6), 6: t(-6, 9.0, 'push', 12, 56),
  7: t(6, 8.6, 'push', 13, 56), 8: t(-8, 9.2, 'push', 14, 56), 9: t(0, 8.4, 'arc', 11, 55),
  10: t(-10, 7.8), 11: t(0, 9.6, 'arc', 13, 56), 12: t(-7, 9.2, 'push', 14, 56),
  13: t(9, 9.2, 'arc', 12, 56), 14: t(-8, 8.8, 'push', 12, 55), 15: t(8, 8.4),
  16: t(-12, 8.0, 'push', 11, 55), 17: t(6, 8.8, 'dolly', 12, 55),
  18: t(-8, 8.0), 19: t(0, 9.0, 'arc', 12, 56),
};
