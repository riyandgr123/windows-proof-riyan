// SINEMATOGRAFI REBUILD (23 Des, teguran Riyan: "shot kameranya
// membosankan dan latar tempatnya membosankan ga kreativ").
// Dulu 19 beat = kamera sama: az +-7, el ~7, radius ~5.5, target hero,
// jalan+rumah yang sama. Sekarang tiap beat shot sendiri:
//  - close-up wajah (radius 3.2-3.8, fov 44-46): 2,5,9,15
//  - low angle heroik (camY 0.55-0.8): 2,4,12,14,16
//  - high angle / crane (camY 3.4-4.8): 1,6,11,13,17,19
//  - orbit lebar az sweep 28-60 derajat: 1,6,9,10,11,13,17,18
//  - dolly in/out nyata (radius berubah 0.8-1.4): 1,2,4,12,16
//  - truck menyamping (parallax foreground): 3,10
//  - whip-in + dutch roll di beat benturan/panik: 7,13
//  - wide emosional hero kecil: 8 (sengaja, tema tertinggal)
// Wajah kit menghadap +z: |az| dijaga <=34 agar wajah tetap terbaca.
// follow = seberapa kamera mengikuti hero jalan ke +z (1=penuh).
// tx/ty/tz = offset target dari hero (komposisi sepertiga, close-up).
// Validasi proyeksi semua frame: validasi-framing.py.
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
  // 1 HOOK alun-alun: crane turun + orbit membuka kota, bayangan ke kamera
  1: t(-21, 10, 7.7, 6.1, 4.7, 2.35, 'crane', { fov: 50, ty: 1.05 }),
  // 2 MEMBEKU: low angle close-up, dolly masuk ke wajah kaget + balok es
  2: t(19, 5, 4.7, 3.45, 0.72, 1.05, 'dolly', { fov: 46, tx: -0.18, ty: 1.22, tz: -0.15 }),
  // 3 PAK POS: truck menyamping mengikuti pak pos, kotak pos parallax depan
  3: t(-19, -9, 5.5, 5.2, 1.65, 1.85, 'truck', { fov: 48, tx: -0.3, ty: 1.05 }),
  // 4 BALAPAN: kamera tanah low, dolly mundur saat pelari menyerbu kamera
  4: t(8, -7, 4.15, 5.7, 0.55, 0.95, 'dolly', { fov: 52, ty: 1.0, shake: 1.5 }),
  // 5 KUCING: close-up rendah setinggi kucing/mangkuk, hero menoleh
  5: t(-12, -5, 5.35, 4.95, 0.82, 0.95, 'push', { fov: 47, tx: 0.18, ty: 0.85, tz: 0.4 }),
  // 6 SEKOLAH: high angle orbit melihat barisan bangku + guru masuk pintu
  6: t(13, -11, 6.55, 6.05, 4.45, 3.7, 'orbit', { fov: 50, ty: 0.98, tz: -0.9 }),
  // 7 ATURAN benturan: whip-in dari samping + dutch roll mengendap
  7: t(-6, -6, 5.8, 5.2, 1.5, 1.35, 'whip', { fov: 48, roll: 4.5, ty: 1.08 }),
  // 8 TERTINGGAL: wide jauh, hero kecil di jalan panjang kosong (emosional)
  8: t(-9, 7, 8.5, 7.6, 3.5, 2.9, 'crane', { fov: 52, ty: 0.95, follow: 0.82 }),
  // 9 DIEJEK: close-up orbit mengelilingi wajah sedih hero, teman di tepi
  9: t(11, -9, 5.5, 5.35, 1.52, 1.42, 'orbit', { fov: 48, ty: 1.28, tz: 0.1 }),
  // 10 NENEK: truck hangat dua orang di teras, parallax tanaman gantung
  10: t(-19, 17, 4.7, 4.45, 1.62, 1.78, 'truck', { fov: 47, tx: -0.12, ty: 1.08 }),
  // 11 FESTIVAL: crane naik + orbit lebar kerumunan, lampion, kincir latar
  11: t(-22, 21, 6.3, 7.5, 2.15, 4.85, 'crane', { fov: 51, ty: 1.0, tz: -0.7 }),
  // 12 PADAM: low angle dolly masuk, senter hero jadi sumber cahaya utama
  12: t(-14, -4, 4.85, 4.05, 0.66, 0.9, 'dolly', { fov: 47, ty: 1.18, shake: 1.35 }),
  // 13 PANIK: orbit cepat berlawanan + dutch roll + handheld goyang
  13: t(15, -13, 6.95, 6.55, 2.7, 2.15, 'orbit', { fov: 52, roll: -4.5, ty: 0.95, shake: 2.6 }),
  // 14 WALI KOTA: low angle dari mata warga, podium+balai kota menjulang
  14: t(11, -9, 6.0, 5.45, 0.78, 1.05, 'push', { fov: 49, tx: -0.22, ty: 1.32, tz: -1.0 }),
  // 15 ADIK: close-up orbit pelan wajah menangis + hero ditarik menjauh
  15: t(-11, 6, 5.45, 5.05, 1.42, 1.3, 'orbit', { fov: 46, tx: -0.08, ty: 1.18, tz: -0.2 }),
  // 16 TWIST SAKLAR: low angle dramatis, hero sepertiga kiri, saklar raksasa
  16: t(-29, -13, 4.85, 3.95, 0.62, 0.92, 'dolly', { fov: 47, tx: 0.42, ty: 1.3, tz: -0.45 }),
  // 17 MENANG: orbit penuh + crane naik saat kota menyala lagi
  17: t(-21, 19, 6.65, 7.45, 1.35, 3.7, 'crane', { fov: 50, tx: 0.18, ty: 1.12, tz: -0.4 }),
  // 18 CALLBACK: orbit lembut fajar, bayangan penjaga di belakang hero
  18: t(21, -17, 4.55, 4.25, 1.85, 1.62, 'orbit', { fov: 46, ty: 1.12 }),
  // 19 A/B: wide simetris crane turun, dua kubu warna kiri vs kanan
  19: t(0, 0, 7.0, 6.35, 3.1, 2.45, 'crane', { fov: 50, ty: 1.0, tz: -0.55, shake: 0.6 }),
};
