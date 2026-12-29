// Stage episode 12 "Semua Berjalan Seperti Robot…
// Kecuali Aku" (Raka). REVISI 2 TERAKHIR (QC stills
// rev1 77/100, 5 veto tersisa): aktor krisis 13-15
// MARCH di tempat sejajar tombol (badan utuh bebas
// panel, kepalan lurus di atas cakram), anak beat 12
// fokus besar celah jeruji lebar tangan mengusap
// menangis, klimaks 18 kepalan kontak cakram MERAH,
// hook 1 hero membungkuk profil vs dad dewasa besar,
// guru 9 menghadap kamera tertawa. Yang lulus rev1
// dipertahankan (pose robot profil, beat 8/19, teks
// papan, hero tangan rendah). REVISI 1 (QC 71/100,
// 7 veto): akar veto pose = kamera depan memforeshorten
// lengan ke depan + target IK 0,75x lengan membuat siku
// menekuk keluar (terbaca shrug/angkat tangan). Perbaikan
// gabungan: (a) target tangan robot rapat ke tengah depan
// dada x=+-0,19, z jauh ke depan, chord IK 1,02x lengan
// agar lengan LURUS (bukti render ep08: target 0,90x siku
// menekuk keluar, 1,09x lurus; chord 0,85x secara geometri
// memaksa offset siku ~0,27x lengan, jadi cap 0,85 lama
// justru penyebab veto), (b) warga robot staging PROFIL
// 3/4 samping ry=+-1,05 menghadap arah jalan menyamping
// kamera (wajah 3/4 tetap terlihat, lengan lurus horizontal
// terbaca seperti thumbnail), jalan menyamping sesuai arah
// hadap, (c) hero lentur kontras: kedua tangan RENDAH di
// sisi paha berayun normal jalan (swing), pitch/roll halus,
// bukan lengan lebar menyamping. Beat 8 hero membungkuk
// profil pitch 0,48 KEDUA still + nod mendongak wajah bebas
// rambut; beat 18 klimaks pitch 0,58 + nod -0,45 wajah
// profil 3/4 terlihat. Anak gerbang lebih dekat gerbang,
// beat 12 kamera fokus anak. Gerbang terbuka pintu melipat
// 1,35 rad celah tengah lebar beat 19-20.
// TANPA balok/garis gerak melayang, TANPA topi/aksesori
// kepala, TANPA prop dipegang tangan kecuali kontak
// klimaks tombol, TANPA balon kata, TANPA mulut overlay,
// TANPA panggung, SEMUA cast menapak baseY=0 + bayangan
// kontak (p[1] ke kit = 0 pola revisi ep11).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; spinPhase?: number; hopPhase?: number;
  orbit?: { cx: number; cz: number; r: number; phase: number; speed: number };
  stopAt?: number; robot?: boolean; bend?: number; bendAt?: number; swing?: boolean;
  march?: boolean;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.12, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx, sama
// ep05/ep07-ep11) untuk fase langkah dan simulasi kontak.
export const STEP_LEN: Record<string, number> = {
  kid: 0.5, dad: 0.56, mom: 0.5, leo: 0.38, maya: 0.46,
  sam: 0.48, nina: 0.48, mrsgreen: 0.42,
};
export const DIM: Record<string, { h: number; sitDrop: number; sh: number; arm: number; xo: number; knee: [number, number, number] }> = {
  kid: { h: 1.542, sitDrop: 0.234, sh: 0.972, arm: 0.475, xo: 0.405, knee: [0.29, 0.7, 0.31] },
  dad: { h: 1.898, sitDrop: 0.259, sh: 1.225, arm: 0.693, xo: 0.516, knee: [0.37, 0.56, 0.46] },
  mom: { h: 1.726, sitDrop: 0.239, sh: 1.104, arm: 0.598, xo: 0.452, knee: [0.33, 0.52, 0.39] },
  leo: { h: 1.147, sitDrop: 0.142, sh: 0.643, arm: 0.341, xo: 0.331, knee: [0.24, 0.32, 0.21] },
  maya: { h: 1.384, sitDrop: 0.204, sh: 0.851, arm: 0.427, xo: 0.373, knee: [0.27, 0.4, 0.28] },
  sam: { h: 1.419, sitDrop: 0.213, sh: 0.877, arm: 0.438, xo: 0.383, knee: [0.28, 0.41, 0.29] },
  nina: { h: 1.464, sitDrop: 0.224, sh: 0.914, arm: 0.459, xo: 0.393, knee: [0.28, 0.42, 0.3] },
  mrsgreen: { h: 1.575, sitDrop: 0.198, sh: 0.954, arm: 0.565, xo: 0.447, knee: [0.32, 0.43, 0.37] },
};
// Kecepatan robot per beat dituning durasi beat VO nyata
// agar posisi berubah ~0,45 antar still berpasangan
// (langkah patah terbaca, tidak membeku, tidak menabrak
// kamera) — pola tuning SPIN ep11.
export const ROBOT_SPEED: Record<number, number> = {
  1: 0.127, 2: 0.127, 3: 0.127, 4: 0.15, 5: 0.1, 6: 0.127,
  7: 0.15, 8: 0.127, 9: 0.146, 10: 0.142, 11: 0.138, 12: 0.161,
  13: 0.174, 14: 0.157, 15: 0.166, 16: 0.157, 17: 0.161,
  19: 0.127, 20: 0.196,
};
// Pose robot kaku REVISI 1: KEDUA tangan rapat ke tengah
// depan dada (x=+-0,19, leo 0,17), setinggi dada
// y=sh+0,02, z jauh ke depan dari chord IK 1,02x lengan
// -> lengan lurus horizontal, siku tidak keluar, kepalan
// jauh di depan torso (terbaca profil). Chord <0,95x
// memaksa siku menekuk (ep08 ter-render), dilarang.
export const robotHands = (who: string): { l: [number, number, number]; r: [number, number, number] } => {
  const d = DIM[who];
  const x = who === 'leo' ? 0.17 : 0.19;
  const chord = 1.02 * d.arm, dx = d.xo - x;
  const y = +(d.sh + 0.02).toFixed(3);
  const z = +Math.sqrt(Math.max(0.04, chord * chord - dx * dx)).toFixed(3);
  return { l: [x, y, z], r: [-x, y, z] };
};
// Tangan hero lentur RENDAH di sisi paha (chord 0,98x
// lengan pola freeHands ep08 lurus diagonal turun),
// berayun normal jalan via swing di animateCast.
export const heroHands = (): { l: [number, number, number]; r: [number, number, number] } =>
  ({ l: [0.44, 0.52, 0.08], r: [-0.44, 0.52, 0.08] });
// Warga robot PROFIL 3/4: dir=+1 menghadap kanan
// (ry=+1,05), dir=-1 menghadap kiri (ry=-1,05), wajah
// 3/4 terlihat kamera, lengan lurus horizontal ke arah
// hadap, jalan menyamping sesuai arah hadap (vx dominan,
// speed z kecil), tegak pitch 0, kepala diam.
const w = (who: string, x: number, z: number, expr: string, beat: number,
  dir: 1 | -1 = -1, extra: Partial<Cast> = {}): Cast => {
  const ry = dir * 1.05, v = ROBOT_SPEED[beat] ?? 0.14;
  return c(who, x, z, expr, +(v * Math.cos(ry)).toFixed(3),
    { vx: +(v * Math.sin(ry)).toFixed(3), robot: true,
      ry, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0,
      hands: robotHands(who), ...extra });
};
// Hero lentur jalan normal: tangan rendah berayun,
// pitch halus 0,05, ry 3/4 kecil wajah ke kamera.
const hero = (x: number, z: number, expr: string, speed = 0.4, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { vx: 0, ry: 0.18, pitch: 0.05,
    hands: heroHands(), swing: true, handAmp: 0, ...extra });
// REVISI 2: warga robot MARCH kaku di tempat (kaki
// melangkah patah-patah, posisi nyaris tetap drift
// kecil) — staging renggang aman: aktor krisis tetap
// sejajar tombol kedua still, tidak berjalan masuk
// ke belakang panel (akar veto rev1 beat 13-15),
// dad/leo hook+debat+sekolah tetap besar di frame.
const marcher = (who: string, x: number, z: number, expr: string,
  dir: 1 | -1, ryAbs = 1.05): Cast =>
  c(who, x, z, expr, 0.012, { vx: dir * 0.008, robot: true, march: true,
    ry: dir * ryAbs, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0,
    hands: robotHands(who) });

// Gerbang festival terkunci beat 11-18, terbuka 19-20:
// pilar x=+-1,95, jeruji vertikal sampai y1,65, lengkung
// atas y3,45. REVISI 2: anak (leo) di celah jeruji LEBAR
// berpusat x=-0,87 (jeruji terdekat -1,20 & -0,54, jarak
// 0,33 dari pusat wajah > setengah wajah 0,22 + paralaks,
// wajah TIDAK terbelah jeruji) menunggu DI BALIK gerbang
// z=-4,62 menapak baseY=0 menghadap kamera.
export const GATE = { z: -4.35, pillarX: 1.95, barTop: 1.65,
  archY: 3.45, childX: -0.87, childZ: -4.62,
  bars: [-1.56, -1.2, -0.54, -0.18, 0.18, 0.6, 1.02, 1.44] };
export const gateOpen = (shot: number): boolean => shot >= 19;
const anak = (expr: string, extra: Partial<Cast> = {}): Cast =>
  c('leo', GATE.childX, GATE.childZ, expr, 0, { vx: 0, robot: true,
    ry: 0, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0,
    hands: robotHands('leo'), ...extra });
// Pos tombol merah RENDAH berjangkar tanah: pusat tombol
// cy 0,50 (di bawah pinggang hero, jauh di bawah tangan
// robot setinggi dada 0,89-1,27), panel 0,66x0,66 atas
// 0,83, ring r0,30. Beat 18 panel menghadap hero profil.
export const BUTTON_POS: Record<number, [number, number]> = {
  11: [0.92, -1.8], 12: [0.78, -2.0], 13: [0.92, -1.8],
  14: [0.92, -1.8], 15: [0.92, -1.8], 16: [0.92, -1.8],
  // REVISI 2 beat 18: tombol digeser ke x0,92 agar
  // permukaan cakram (x0,74) persis disentuh kepalan
  // hero akhir (x0,734, gap <=0,02) — kontak nyata.
  17: [0.62, -1.7], 18: [0.92, -0.91], 19: [0.92, -1.8],
};
// Panel diperkecil revisi 2 (0,44x0,50, atas 0,75):
// tidak lagi memotong badan aktor krisis di sampingnya.
export const buttonGeom = (_shot: number) => ({ cy: 0.5, top: 0.76 });
// Gigi roda BESAR objek aturan menapak tanah (beat 1/5).
export const GEARS: Record<number, [number, number, number, number]> = {
  1: [1.55, 0, -4.2, 0.68], 5: [0.38, 0, -3.7, 1.15],
};

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0 REVISI 2 sekuat thumbnail: hero BESAR
  // kiri MEMBUNGKUK lentur PROFIL nyata (pitch 0,55 pola
  // klimaks beat 18 yang terbaca + nod -0,42 wajah profil
  // bebas rambut, tangan rendah), warga DEWASA dad BESAR
  // kanan march PROFIL lengan lurus horizontal besar ke
  // arah hero, anak leo tengah-latar utuh terlihat (tidak
  // hilang di belakang hero), gigi roda berjangkar kanan
  1: [hero(-0.55, -0.7, 'wow', 0.42, { ry: 1.0, pitch: 0.55, nod: -0.42, lookAmp: 0.25, vx: 0.08 }),
    marcher('dad', 0.66, -2.0, 'grin', -1),
    marcher('leo', -1.2, -1.9, 'grin', 1, 1.18)],
  // 2 harga <10 dtk: dad robot profil lengan lurus ke
  // hero lentur tangan rendah, lonceng+lampu merah tengah
  2: [hero(-0.68, -0.85, 'worried', 0.4, { lookAmp: 0.7, tremble: true }),
    w('dad', 0.42, -2.05, 'angry', 2, -1)],
  // 3 antre roti: tiga warga robot PROFIL berbaris
  // diagonal lengan lurus ke depan arah antre, hero lentur
  3: [w('leo', -0.92, -2.35, 'smile', 3, 1),
    w('maya', -0.28, -2.5, 'grin', 3, 1),
    w('sam', 0.34, -2.7, 'smile', 3, 1),
    hero(1.0, -0.75, 'wow', 0.42, { lookAmp: 0.65 })],
  // 4 tukang roti PROFIL menghadap hero: "tangannya lurus
  // ke depan" terbaca persis horizontal setinggi dada
  4: [w('dad', -0.38, -2.0, 'grin', 4, 1),
    hero(0.68, -0.9, 'wow', 0.4, { lookAmp: 0.65 })],
  // 5 debat A/B sebelum detik 20: anak robot DEKAT kamera
  // march profil penuh ry1,18 lengan horizontal terbaca
  // (revisi 2, bukan lengan pendek kecil) + gigi roda
  // tengah vs hero lentur kanan
  5: [marcher('leo', -0.5, -1.65, 'grin', 1, 1.18),
    w('maya', 0.02, -3.1, 'smile', 5, 1),
    hero(0.78, -0.9, 'wow', 0.34, { lookAmp: 0.6 })],
  // 6 nenek PROFIL menyeberang kaku lengan lurus ke
  // depan di zebra cross, kendaraan menunggu belakang
  6: [w('mrsgreen', -0.38, -1.8, 'grin', 6, 1),
    hero(0.78, -0.9, 'wow', 0.4, { lookAmp: 0.7 })],
  // 7 polisi PROFIL mengatur lalu lintas lengan lurus,
  // kepala tak menoleh, hero lentur kanan
  7: [w('dad', -0.32, -2.1, 'grin', 7, 1),
    hero(0.78, -0.9, 'wow', 0.4, { lookAmp: 0.65 })],
  // 8 hero MEMBUNGKUK NYATA KEDUA still: profil 3/4
  // pitch 0,48 tetap + nod mendongak -0,38 wajah bebas
  // rambut + menoleh lookAmp, warga robot profil menonton
  8: [hero(-0.75, -1.05, 'worried', 0.36, { ry: 0.72, pitch: 0.48, nod: -0.38, lookAmp: 0.32, vx: 0.04 }),
    w('leo', 0.95, -3.7, 'wow', 8, -1)],
  // 9 sekolah REVISI 2: guru BESAR menghadap kamera 3/4
  // (ry -0,42, TIDAK membelakangi) ekspresi laugh terbaca,
  // lengan robot lurus ke depan kaku; teman leo dekat
  // kamera march profil penuh ry-1,18 lengan horizontal;
  // hero lentur sendiri kiri
  9: [c('mrsgreen', 0.0, -2.0, 'laugh', 0.09, { vx: -0.04, robot: true,
      ry: -0.42, pitch: 0, nod: 0, lookAmp: 0, handAmp: 0,
      hands: robotHands('mrsgreen') }),
    marcher('leo', 0.55, -1.6, 'laugh', -1, 1.18),
    hero(-0.85, -0.85, 'sad', 0.4, { lookAmp: 0.45 })],
  // 10 ibu robot PROFIL kalimat tanaman menghadap hero
  10: [w('mom', -0.38, -2.0, 'smile', 10, 1),
    hero(0.72, -0.9, 'neutral', 0.38, { lookAmp: 0.5 })],
  // 11 festival: gerbang terkunci, anak di balik gerbang,
  // maya robot profil lengan lurus ke arah tombol rendah
  11: [hero(-0.1, -0.95, 'wow', 0.4, { lookAmp: 0.75, nod: -0.15 }),
    w('maya', 0.78, -2.6, 'worried', 11, 1),
    anak('grin')],
  // 12 FOKUS anak balik gerbang MENANGIS REVISI 2: kamera
  // dekat fokus anak (wajah ~52px still 432), wajah di
  // celah jeruji lebar bebas belahan, sad + tremble +
  // KEDUA TANGAN TERANGKAT MENGUSAP pipi (target tangan
  // di sisi wajah, bukan pose robot dada) terbaca frame
  // utuh; hero tengah-kanan dekat gerbang menatap anak,
  // tidak menutup anak/tombol
  12: [hero(0.6, -3.0, 'worried', 0.34, { ry: -0.55, lookAmp: 0.5, nod: -0.2 }),
    anak('sad', { tremble: true,
      hands: { l: [0.36, 0.88, 0.2], r: [-0.36, 0.88, 0.2] } })],
  // 13-15 KRISIS REVISI 2 staging renggang: aktor march
  // DI SAMPING tombol sejajar kamera (x1,42 z-1,82 vs
  // tombol 0,92,-1,8), badan UTUH bebas panel kecil,
  // skala besar, kepalan dekat lurus horizontal persis
  // DI ATAS cakram merah (x kepalan ~0,94), kepala tegak
  // tak bisa menunduk meraih tombol rendah; hero kiri
  // renggang tidak mendominasi foreground, anak gerbang
  13: [marcher('maya', 1.42, -1.82, 'worried', -1),
    hero(0.02, -1.4, 'worried', 0.38, { ry: 0.35, lookAmp: 0.75 }),
    anak('scared', { tremble: true })],
  // 14 polisi march utuh wajah bebas rompi, kepalan
  // lurus horizontal selalu melewati di atas tombol
  14: [marcher('sam', 1.42, -1.82, 'angry', -1),
    hero(0.02, -1.4, 'worried', 0.38, { ry: 0.35, lookAmp: 0.7 }),
    anak('scared', { tremble: true })],
  // 15 nenek march tak bisa menunduk, kepalan lurus
  // setinggi dada di atas cakram, tombol tak terjangkau
  15: [marcher('mrsgreen', 1.42, -1.82, 'scared', -1),
    hero(0.02, -1.4, 'worried', 0.38, { ry: 0.35, lookAmp: 0.75 }),
    anak('sad', { tremble: true })],
  // 16 semua warga kaku kebingungan saling berhadapan
  // profil, gerbang tetap terkunci, hero + anak
  16: [w('sam', 0.6, -3.0, 'sad', 16, 1),
    w('nina', 1.2, -3.25, 'sad', 16, 1),
    hero(-0.2, -0.85, 'sad', 0.38, { lookAmp: 0.7, nod: -0.15 }),
    anak('scared', { tremble: true })],
  // 17 hero sadar: tangan kiri menunjuk KE BAWAH ke
  // tombol rendah dekat, tangan kanan rendah, maya profil
  17: [c('kid', -0.18, -1.0, 'wow', 0.38, { vx: 0, ry: 0.3, pitch: 0.14,
      lookAmp: 0.7, nod: -0.2, handAmp: 0.015,
      hands: { l: [0.46, 0.68, 0.34], r: [-0.44, 0.52, 0.08] } }),
    w('maya', 1.18, -2.35, 'worried', 17, -1),
    anak('scared', { tremble: true })],
  // 18 KLIMAKS SOLO profil 3/4: hero berlari diagonal
  // lalu MEMBUNGKUK lentur pitch 0,58 + nod mendongak
  // -0,45 wajah profil TERLIHAT, kepalan kontak bersih
  // permukaan tombol merah RENDAH cy 0,50 (stopAt 2,45)
  18: [c('kid', -0.35, -2.0, 'grin', 0.445, { vx: 0.237, ry: 0.88,
      lookAmp: 0.15, nod: -0.45, handAmp: 0, stopAt: 2.45,
      bend: 0.58, bendAt: 1.55,
      hands: { l: [0.32, 0.5, 0.39], r: [-0.44, 0.52, 0.08] } })],
  // 19 gerbang TERBUKA celah tengah lebar terlihat,
  // anak keluar profil + ibu profil tersenyum kanan,
  // hero kiri kepalan naik jauh dari wajah anak
  19: [c('kid', -0.85, -0.9, 'grin', 0.36, { vx: 0, ry: 0.3, pitch: 0.05,
      lookAmp: 0.45, handAmp: 0.015,
      hands: { l: [0.34, 1.22, 0.22], r: [-0.44, 0.52, 0.08] } }),
    w('leo', 0.48, -2.1, 'grin', 19, -1),
    w('mom', 1.0, -3.0, 'smile', 19, -1)],
  // 20 dua kubu: kiri tim robot PROFIL lengan lurus
  // menghadap hero, kanan hero tim lentur tangan rendah
  20: [w('leo', -0.85, -1.85, 'grin', 20, 1),
    w('sam', -0.12, -2.85, 'smile', 20, 1),
    hero(0.78, -0.9, 'grin', 0.42, { lookAmp: 0.45 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number; sit: number; spin: number; robot: boolean;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch: number; roll: number; nod: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0, shot = 1): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  const baseY = cast.baseY ?? 0;
  // Hero klimaks berhenti di tombol (stopAt): posisi + fase
  // langkah membeku sesudah kontak, stride kembali sejajar.
  const tMove = cast.stopAt !== undefined ? Math.min(t, cast.stopAt) : t;
  let px = cast.p[0] + vx * tMove;
  let pz = cast.p[2] + cast.speed * tMove;
  let ry = cast.ry;
  // March revisi 2: kaki melangkah penuh walau posisi
  // nyaris tetap (drift kecil), stride penuh.
  let stride = cast.march ? smooth(t / 0.3) : v > 0.02 ? smooth(t / 0.3) : 0;
  if (cast.stopAt !== undefined && t > cast.stopAt)
    stride *= 1 - smooth((t - cast.stopAt) / 0.4) * 0.85;
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  // Langkah robot PATAH-PATAH: fase langkah dikuantisasi
  // ke kelipatan 0,5 (kaki menyentak antar pose, bukan
  // ayunan mulus); posisi tetap maju pelan-sedang.
  const phaseRaw = seed * 1.7 + dist / stepLen + (cast.march ? t * 1.05 : 0);
  const phase = cast.robot ? Math.floor(phaseRaw * 2) / 2 : phaseRaw;
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const lookAmp = cast.robot ? 0 : (cast.lookAmp ?? 0.32);
  const handAmp = cast.robot ? 0 : (cast.handAmp ?? 0);
  // Membungkuk lentur klimaks: pitch ramp halus, tangan
  // kiri turun dari dada ke tombol rendah mengikuti bend.
  const bendK = cast.bend ? smooth((t - (cast.bendAt ?? 0)) / 0.55) : 0;
  const pitch = (cast.pitch ?? 0) + (cast.bend ?? 0) * bendK;
  // Ayunan tangan hero lentur berlawanan fase langkah
  // (kiri maju saat kanan mundur), amplitudo z 0,11.
  const swingZ = cast.swing ? Math.sin(phase * Math.PI) * 0.08 * stride : 0;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? (cast.bend
      ? [0.44 + (cast.hands.l[0] - 0.44) * bendK,
         0.72 + (cast.hands.l[1] - 0.72) * bendK,
         0.2 + (cast.hands.l[2] - 0.2) * bendK] as [number, number, number]
      : [cast.hands.l[0] + Math.sin(t * 3.2 + seed) * handAmp,
         cast.hands.l[1] + Math.cos(t * 3.2 + seed) * handAmp,
         cast.hands.l[2] + swingZ] as
        [number, number, number]) : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * 3.2 + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * 3.2 + seed) * handAmp,
      cast.hands.r[2] - swingZ] as
      [number, number, number] : undefined,
  } : undefined;
  return {
    who: cast.who,
    p: [px + trembleX, baseY, pz],
    ry,
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen,
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall: 0,
    // Robot tegak mutlak (lean 0); hero lentur condong normal.
    lean: cast.robot ? 0 : (cast.speed > 0.38 ? 0.1 : 0.05),
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit: 0,
    spin: 0,
    robot: !!cast.robot,
    hands: liveHands,
    arms: undefined,
    pitch: cast.robot ? 0 : pitch,
    roll: cast.robot ? 0 : (cast.roll ?? Math.sin(phase * Math.PI) * 0.035 * stride),
    nod: cast.robot ? 0 : (cast.nod ?? 0),
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: satu-dua baris utuh jauh dari tepi,
// tidak tertutup gerbang/gigi roda/wajah (cek simulasi).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.45, 3.08, -3.95], lines: ['WAJIB JALAN', 'SEPERTI ROBOT!'], w: 2.5 }],
  2: [{ p: [-0.55, 2.95, -3.15], lines: ['LONCENG KOTA!'], w: 1.7, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.3], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [0.12, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [0.35, 2.95, -3.3], lines: ['JANGAN JALAN', 'LENTUR!'], w: 2.3 }],
  6: [{ p: [0.12, 2.95, -3.3], lines: ['NENEK MENYEBERANG'], w: 2.2, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [0, 2.95, -3.15], lines: ['LALU LINTAS'], w: 1.9, bg: '#2471a3', fg: '#ffffff' }],
  8: [{ p: [-0.4, 2.95, -3.15], lines: ['AKU BISA', 'MEMBUNGKUK!'], w: 2.1, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.2, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0.25, 3.0, -3.3], lines: ['YANG LENTUR', 'TAK MUDAH PATAH'], w: 2.5, bg: '#fff3d6', fg: '#1e8449' }],
  11: [{ p: [-0.7, 2.9, -3.6], lines: ['FESTIVAL TERKUNCI!'], w: 1.9, bg: '#c0392b', fg: '#ffe66d', hang: true }],
  12: [{ p: [0.45, 2.92, -3.6], lines: ['GERBANG TERKUNCI!'], w: 1.9, bg: '#f7c948', fg: '#7e2418', hang: true }],
  // REVISI 2: papan krisis digeser kanan + sedikit kecil
  // agar utuh dalam frame staging renggang aktor kanan
  // (teks sama persis, tetap terbaca)
  13: [{ p: [-0.05, 2.9, -3.6], lines: ['TOMBOLNYA RENDAH!'], w: 1.8, bg: '#5d6d9e', fg: '#ffffff', hang: true }],
  14: [{ p: [-0.05, 2.9, -3.6], lines: ['MELEWATI TOMBOL!'], w: 1.75, bg: '#2471a3', fg: '#ffffff', hang: true }],
  15: [{ p: [-0.05, 2.9, -3.6], lines: ['TAK BISA MENUNDUK!'], w: 1.8, bg: '#46538a', fg: '#ffffff', hang: true }],
  16: [{ p: [-0.85, 2.95, -3.6], lines: ['SEMUA KAKU!'], w: 1.6, bg: '#46538a', fg: '#ffffff', hang: true }],
  17: [{ p: [-0.62, 2.9, -3.6], lines: ['AKU BISA LENTUR!'], w: 1.9, bg: '#1e8449', fg: '#ffe66d', hang: true }],
  18: [],
  19: [{ p: [-0.55, 2.95, -3.6], lines: ['GERBANG', 'TERBUKA!'], w: 1.85, bg: '#fff3d6', fg: '#1e8449', hang: true }],
  20: [{ p: [-0.3, 2.95, -3.6], lines: ['TIM ROBOT'], w: 1.55, bg: '#2471a3', fg: '#ffffff' },
       { p: [-0.3, 2.35, -3.6], lines: ['TIM LENTUR'], w: 1.55, bg: '#c0392b', fg: '#ffe66d' }],
};
