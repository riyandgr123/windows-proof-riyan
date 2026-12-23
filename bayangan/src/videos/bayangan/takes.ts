// Satu take per baris. REVISI FRAMING (QC still 23 Des gagal: papan
// terpotong, karakter kecil, gelap sulit dibaca): radius 4.9-5.9 (dari
// 7.6-9.6) agar hero ~30% tinggi frame, fov 52, el rendah 6-9 agar
// wajah/papan terbaca, az kecil. Cast dikompresi |x|<=1.06 (stage.ts),
// papan diperkecil+teks pendek (props.tsx). Validasi proyeksi:
// validasi-framing.py di folder pilot.
export type Take = { az: number; el: number; fov: number; radius: number; push: number; move: 'push' | 'arc' | 'dolly' };
const t = (az: number, radius: number, move: Take['move'] = 'push', el = 7, fov = 52): Take =>
  ({ az, el, fov, radius, push: 0.1, move });
export const TAKES: Record<number, Take> = {
  1: t(-4, 5.7, 'push', 8), 2: t(5, 5.1), 3: t(-6, 5.3, 'dolly'),
  4: t(0, 5.72, 'arc', 8), 5: t(6, 5.0), 6: t(-4, 5.5, 'push', 8),
  7: t(4, 5.5, 'push', 8), 8: t(-5, 5.7, 'push', 8), 9: t(0, 5.4, 'arc', 7),
  10: t(-6, 5.1), 11: t(0, 5.6, 'arc', 8), 12: t(-4, 5.7, 'push', 8),
  13: t(5, 5.7, 'arc', 8), 14: t(-5, 5.75, 'push', 8), 15: t(5, 5.4),
  16: t(-7, 5.35, 'push', 7), 17: t(0, 5.6, 'dolly', 8),
  18: t(-5, 5.1), 19: t(0, 5.7, 'arc', 8),
};
