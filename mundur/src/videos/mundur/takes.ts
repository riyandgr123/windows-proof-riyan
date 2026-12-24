// SINEMATOGRAFI episode 02 (standar pilot sinematografi 23 Des:
// tiap beat shot sendiri, bukan kamera sama). Urutan shot mengikuti
// beat visual wajib naskah slot siang 23 Des:
// crane alun-alun, low petugas koin, truck kantor pos, kamera tanah
// lapangan bola, truck pasar nenek, papan aturan whip-in, orbit hero
// jatuh, high sekolah, teras kakek senja, crane festival+kincir,
// dolly bola menggelinding, orbit tabrakan, low podium wali kota,
// close-up adik gerbang, low dramatis tuas rem, lari maju tracking,
// bola berhenti+konfeti orbit-crane, papan kecuali Raka push,
// wide dua kubu crane turun.
// Wajah kit menghadap +z: |az| <= 29 agar wajah terbaca; warga mundur
// bergerak -z (menjauh) dengan wajah ke kamera = mundur terbaca.
// follow = kamera mengikuti hero maju ke +z. tx/ty/tz offset target.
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
  // 1 HOOK alun-alun: crane turun membuka kota, hero maju kiri vs
  // kerumunan mundur kanan; follow parsial agar kerumunan tak hilang
  1: t(-20, 9, 7.4, 6.0, 4.5, 2.4, 'crane', { fov: 50, ty: 1.05, follow: 0.62 }),
  // 2 PETUGAS KOIN: low angle, dolly masuk (radius dilonggarkan 24 Des:
  // papan MAJU=KOIN HILANG utuh, tidak terpotong/tertutup topi petugas)
  2: t(14, 2, 5.4, 4.5, 0.75, 1.05, 'dolly', { fov: 47, tx: -0.05, ty: 1.22, tz: -0.2 }),
  // 3 PAK POS: truck menyamping, kotak pos parallax, pak pos mundur
  3: t(-18, -8, 5.4, 5.1, 1.6, 1.85, 'truck', { fov: 48, tx: -0.25, ty: 1.05 }),
  // 4 TIM BOLA: kamera tanah, pemain mundur + bola ke gawang latar
  4: t(9, -8, 4.6, 5.6, 0.55, 0.95, 'dolly', { fov: 52, ty: 1.0, tz: -0.55, shake: 1.4 }),
  // 5 NENEK PASAR: truck mengikuti nenek mundur cepat melewati hero+sepeda
  5: t(-19, 14, 5.2, 4.8, 1.55, 1.8, 'truck', { fov: 48, tx: -0.1, ty: 1.05 }),
  // 6 PAPAN ATURAN: whip-in + dutch roll mengendap ke papan raksasa
  6: t(-7, -5, 5.7, 5.0, 1.6, 1.45, 'whip', { fov: 48, roll: 4.5, ty: 1.25, tz: -0.7 }),
  // 7 HERO JATUH: orbit mengelilingi hero pusing lalu jatuh telentang
  7: t(18, -16, 5.0, 4.5, 1.9, 1.35, 'orbit', { fov: 48, ty: 0.95, tz: 0.1 }),
  // 8 SEKOLAH: high angle orbit barisan murid mundur + hero maju tengah
  8: t(14, -12, 6.4, 5.9, 4.4, 3.6, 'orbit', { fov: 50, ty: 0.98, tz: -0.8 }),
  // 9 KAKEK SENJA: truck hangat pelan di teras, matahari senja latar
  9: t(-17, 15, 4.8, 4.5, 1.6, 1.8, 'truck', { fov: 47, tx: -0.08, ty: 1.08, shake: 0.7 }),
  // 10 FESTIVAL BOLA LEPAS: crane naik + orbit, kincir + bola raksasa
  10: t(-21, 19, 6.2, 7.3, 2.1, 4.7, 'crane', { fov: 51, ty: 1.05, tz: -0.8 }),
  // 11 BOLA MENGGELINDING: dolly mundur rendah, bola raksasa menyerbu
  // kamera kanan, hero lari maju kiri sejajar
  11: t(-10, 6, 4.9, 5.9, 0.72, 1.05, 'dolly', { fov: 51, tx: 0.15, ty: 1.05, shake: 1.6 }),
  // 12 TABRAKAN GAG: orbit + dutch roll + handheld panik
  12: t(16, -14, 6.6, 6.1, 2.8, 2.2, 'orbit', { fov: 52, roll: -4.5, ty: 0.98, tz: -0.5, shake: 2.5 }),
  // 13 WALI KOTA: low angle podium + balai kota (radius dilonggarkan
  // 24 Des agar papan BALAI KOTA + balon ? tidak saling menutup)
  13: t(11, -9, 6.2, 5.7, 0.78, 1.05, 'push', { fov: 49, tx: -0.1, ty: 1.3, tz: -0.9 }),
  // 14 ADIK GERBANG: close-up orbit pelan, bola raksasa mendekat latar
  14: t(-12, 7, 5.2, 4.7, 1.45, 1.3, 'orbit', { fov: 47, tx: 0.05, ty: 1.15, tz: -0.35 }),
  // 15 TUAS REM: low dramatis, hero kiri, tuas kanan (az/tx/radius
  // dilonggarkan 24 Des: papan FESTIVAL BOLA utuh, REM BOLA tetap utuh)
  15: t(-20, -10, 5.4, 4.6, 0.65, 0.95, 'dolly', { fov: 47, tx: 0.15, ty: 1.28, tz: -0.45 }),
  // 16 LARI MAJU: tracking dolly, hero sprint ke kamera, warga mundur
  // menjauh dua sisi, bola raksasa di belakang
  16: t(7, -7, 4.5, 5.2, 1.05, 1.35, 'dolly', { fov: 51, ty: 1.05, shake: 1.7 }),
  // 17 BOLA BERHENTI: orbit + crane naik, konfeti, warga bersorak
  17: t(-20, 18, 6.2, 7.1, 1.4, 3.6, 'crane', { fov: 50, tx: 0.1, ty: 1.1, tz: -0.5 }),
  // 18 PAPAN KECUALI RAKA: push-in bangga ke papan baris baru
  18: t(13, -6, 5.4, 4.6, 1.7, 1.5, 'push', { fov: 48, ty: 1.2, tz: -0.6, shake: 0.7 }),
  // 19 DUA KUBU: wide simetris crane turun, tanah belah mundur vs maju
  19: t(0, 0, 7.0, 6.3, 3.1, 2.45, 'crane', { fov: 50, ty: 1.0, tz: -0.55, shake: 0.6 }),
};
