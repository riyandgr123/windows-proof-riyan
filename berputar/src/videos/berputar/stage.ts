// Stage episode 11 "Semua Orang Wajib Berputar Terus…
// Kecuali Aku" (Raka). Mekanik BERPUTAR: semua warga
// berputar terus seperti gasing sambil beraktivitas
// (ry berubah spin rad/dtk, satu putaran penuh + 0,95 rad
// antar frame still berpasangan; fase diatur agar wajah
// warga kunci menghadap kamera di still awal dan miring
// 3/4 di still akhir, TIDAK punggung penuh di kedua
// still). Hero Raka (hoodie ungu, ransel kuning)
// satu-satunya jalan LURUS normal (pusing kalau
// berputar), posisi berubah >=0,55 antar still.
// TANPA balok melayang/garis gerak, TANPA topi/aksesori
// kepala, TANPA prop dipegang tangan kecuali kontak
// klimaks tombol + pegangan tiang komidi anak, TANPA
// balon kata, TANPA mulut overlay, SEMUA cast tanah
// menapak baseY=0 + bayangan kontak, TANPA panggung
// (anak terjebak berdiri di cakram komidi putar,
// baseY=tinggi cakram, kaki menapak cakram persis).
// Klimaks beat 18 SOLO profil 3/4: hero berlari lurus
// lalu berhenti menekan tombol merah besar di pos
// berjangkar tanah, tangan kiri asli kontak permukaan
// tombol (terukur simulasi), komidi + anak latar kanan.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number; hover?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number; kneel?: number;
  baseY?: number; spin?: number; spinPhase?: number; hopPhase?: number;
  orbit?: { cx: number; cz: number; r: number; phase: number; speed: number };
  stopAt?: number;
  hands?: { l?: [number, number, number]; r?: [number, number, number] };
  arms?: { flex: number; abd: number; elbow: number };
  pitch?: number; roll?: number; armLift?: boolean; nod?: number; handAmp?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.12, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, hover: 0, ...extra });

// stepLen + dimensi kit ASLI per who (spec roblox.tsx, sama
// ep05/ep07-ep10) untuk fase langkah dan simulasi kontak.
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
// Kecepatan putar warga per beat: dituning durasi beat
// agar ry berubah tepat 2pi+0,95 rad antar still
// berpasangan (awal+8 & akhir-8 frame): satu putaran
// penuh terbukti + wajah akhir miring 3/4, bukan punggung.
export const SPIN: Record<number, number> = {
  1: 2.48, 2: 1.951, 3: 2.378, 4: 2.756, 5: 1.325, 6: 2.17,
  7: 2.411, 8: 1.867, 9: 2.17, 10: 1.669, 12: 2.117, 13: 2.042,
  14: 1.827, 15: 1.973, 16: 2.092, 17: 1.951, 19: 1.55, 20: 2.8,
};
// Warga berputar: ry(t1 still awal)=offset kecil menghadap
// kamera, ry(t2)=offset+0,95 miring 3/4. Maju pelan sambil
// berputar seperti gasing yang bergeser.
const w = (who: string, x: number, z: number, expr: string, beat: number,
  offset = -0.12, extra: Partial<Cast> = {}): Cast =>
  c(who, x, z, expr, 0.12, { vx: 0, spin: SPIN[beat],
    spinPhase: offset - SPIN[beat] * (8 / 24), nod: -0.05, lookAmp: 0.15, ...extra });
// Hero jalan lurus normal (satu-satunya yang tidak berputar).
const hero = (x: number, z: number, expr: string, speed = 0.4, extra: Partial<Cast> = {}): Cast =>
  c('kid', x, z, expr, speed, { vx: 0, ...extra });

// Komidi putar festival (REVISI 1 QC stills 72/100):
// pusat lebih dekat, cakram biru deckY 1,34 (cukup
// tinggi agar kaki anak terlihat di atas kepala warga
// depan dalam proyeksi ray), lis atap dinaikkan
// (bawah lis 3,18) agar badan anak UTUH di bawah lis:
// kaki 1,34 di cakram biru, kepala 2,49, celah 0,69. Akar veto lama:
// wrapper set mengangkat baseY DAN p[1] ke kit juga
// baseY (dobel 2x1,24, anak terbaca di atas atap) —
// diperbaiki di set.tsx p[1]=0, dijaga cek simulasi.
// Anak di KUADRAN DEPAN komidi menghadap kamera miring
// 3/4 di kedua still (theta -0,5 -> +0,5), tangan
// kanan terangkat minta tolong.
// REVISI 2 (QC stills rev1 85/100, veto A pegangan
// tiang tidak terbaca): tiang kuda phi +0,72 berada di
// BELAKANG badan anak (lokal z=-0,19), jadi kepalan
// hilang di belakang badan/kuda di still akhir dan
// bercelah di depan kaki kuda di still awal (frame
// nyata, bukan gap lokal). Perbaikan: anak mundur
// sedikit ke r=0,66 di cakram (kaki tetap menapak
// cakram biru, strip cakram depan kaki terlihat) dan
// tangan kiri memegang TIANG PENGAMAN TEPI CAKRAM di
// SISI KAMERA: tiang vertikal berjangkar cakram->lis
// atap pada phi +0,45, r=0,92 (sepasang berlawanan
// arah di props), lokal anak [0,400, *, +0,168] —
// di DEPAN bidang badan, di samping torso, kepalan
// persis melingkupi tiang dengan ruas tiang terlihat
// di atas+bawah kepalan di KEDUA still beat 11-18.
export const CAROUSEL = { cx: 0.92, cz: -4.15, r: 0.78, deckY: 1.34,
  discR: 0.98, lisY: 3.24, lisR: 1.24, roofTopY: 4.22,
  childR: 0.66, gripPhi: 0.45, gripR: 0.92 };
// Kuda pertama di sudut lokal +0,72 dari anak (celah
// antar kuda berpusat di anak: kuda lain -0,85).
export const HORSE_PHI = 0.72;
// Sudut komidi per beat: theta still awal -0,5, still
// akhir +0,5 (wajah 3/4 dua-duanya, kuadran depan).
// Omega dituning durasi beat: delta antar still tepat
// 2pi+1,0 rad beat 12-18 (satu putaran penuh + geser
// kuadran depan kiri->kanan), beat 11 pelan delta 1,0
// rad tanpa putaran penuh (festival baru mulai).
// Beat 19-20 komidi berhenti latar, tanpa anak.
export const CAROUSEL_SPIN: Record<number, { omega: number; theta0: number }> = {
  11: { omega: 0.253, theta0: -0.5 }, 12: { omega: 2.132, theta0: -0.5 },
  13: { omega: 2.057, theta0: -0.5 }, 14: { omega: 1.84, theta0: -0.5 },
  15: { omega: 1.986, theta0: -0.5 }, 16: { omega: 2.106, theta0: -0.5 },
  17: { omega: 1.964, theta0: -0.5 }, 18: { omega: 2.213, theta0: -0.5 },
  19: { omega: 0.12, theta0: -0.3 }, 20: { omega: 0.05, theta0: -0.3 },
};
export const carouselAngle = (shot: number, t: number): number => {
  const cs = CAROUSEL_SPIN[shot] || { omega: 0.253, theta0: -0.5 };
  return cs.theta0 + cs.omega * (t - 8 / 24);
};
const anak = (beat: number, expr: string, extra: Partial<Cast> = {}): Cast => {
  const cs = CAROUSEL_SPIN[beat];
  return c('leo', CAROUSEL.cx, CAROUSEL.cz + CAROUSEL.childR, expr, 0, {
    // handAmp hampir nol: kepalan pegangan tidak boleh
    // bergeser dari tiang (tremble badan tetap hidup)
    vx: 0, baseY: CAROUSEL.deckY, nod: -0.08, lookAmp: 0.12, handAmp: 0.008,
    orbit: { cx: CAROUSEL.cx, cz: CAROUSEL.cz, r: CAROUSEL.childR,
      phase: cs.theta0 - cs.omega * (8 / 24), speed: cs.omega },
    // REVISI 2: tangan kiri memegang tiang pengaman
    // tepi cakram SISI KAMERA (phi +0,45, r 0,92):
    // tiang lokal [0,92*sin0,45, *, 0,92*cos0,45-0,66]
    // = [0,400, *, +0,168], kepalan PERSIS di tiang
    // (gap xz ~0, IK 0,72x lengan), di depan bidang
    // badan dan bebas kaki/perut kuda di kedua still.
    // Tangan kanan TERANGKAT di samping kepala (minta
    // tolong/berteriak terbaca, tidak menutup wajah).
    hands: { l: [0.4, 0.48, 0.168], r: [-0.4, 0.84, 0.12] },
    ...extra,
  });
};
// Pos tombol merah besar berjangkar tanah (REVISI 1:
// digeser kiri x1,5->1,0 agar cakram+ring UTUH
// bermargin |NDC|<=0,82 kedua still beat 14/17; panel
// direndahkan cy 0,73 di props agar kaki anak di
// cakram terlihat di atas panel. Beat 18 TIDAK diubah:
// pos + cy 0,95 persis kontak klimaks yang lulus).
export const BUTTON_POS: Record<number, [number, number]> = {
  14: [1.0, -2.0], 15: [1.0, -2.0], 17: [1.0, -2.0],
  18: [1.19, -0.91], 19: [1.0, -2.0],
};
export const buttonGeom = (shot: number) =>
  shot === 18 ? { cy: 0.95, top: 1.33 } : { cy: 0.73, top: 1.11 };
// Gasing mainan BESAR objek aturan menapak tanah (beat 1/5/20).
export const TOPS: Record<number, [number, number, number]> = {
  1: [1.05, 0, -4.2], 5: [-0.85, 0, -4.35], 20: [-0.95, 0, -4.4],
};

export const SHOTS: Record<number, Cast[]> = {
  // 1 hook frame 0: papan aturan + gasing raksasa kanan,
  // hero BESAR kiri jalan lurus, warga kanan berputar penuh
  1: [hero(-0.58, -0.85, 'wow', 0.42, { lookAmp: 0.5 }),
    w('leo', 0.22, -1.8, 'grin', 1, -0.2),
    w('maya', 0.82, -3.0, 'smile', 1, 0.02)],
  // 2 harga <10 dtk: lonceng kota + lampu merah menyala,
  // warga berputar menatap hero yang lurus
  2: [hero(-0.62, -0.9, 'worried', 0.4, { lookAmp: 0.85, tremble: true }),
    w('dad', 0.38, -1.95, 'angry', 2, -0.15)],
  // 3 antre roti: tiga warga berputar berbaris diagonal
  // seperti gasing, hero lurus melewati
  3: [w('leo', -0.22, -1.45, 'smile', 3, -0.25, { speed: 0.1 }),
    w('maya', 0.35, -2.85, 'grin', 3, -0.05, { speed: 0.1 }),
    w('sam', 1.08, -4.35, 'smile', 3, -0.18, { speed: 0.1 }),
    hero(-0.95, -0.9, 'wow', 0.42, { lookAmp: 0.75 })],
  // 4 tukang roti (dad, celemek saja TANPA nampan) berputar
  // terus sambil tersenyum pusing, wajah utuh
  4: [w('dad', -0.05, -1.75, 'grin', 4, -0.12, { nod: -0.1 }),
    hero(0.78, -0.95, 'wow', 0.4, { lookAmp: 0.75 })],
  // 5 debat A/B sebelum detik 20: papan JANGAN BERHENTI
  // BERPUTAR, warga berputar kiri + gasing vs hero lurus kanan
  5: [w('leo', -0.42, -1.9, 'grin', 5, -0.22, { speed: 0.08 }),
    w('maya', 0.02, -3.1, 'smile', 5, -0.02, { speed: 0.08 }),
    hero(0.8, -0.9, 'wow', 0.34, { lookAmp: 0.7 })],
  // 6 nenek (mrsgreen rambut abu/putih + kacamata, bungkuk
  // ringan, TANPA tongkat) menyeberang sambil berputar di
  // zebra cross, kendaraan menunggu jelas di belakang
  6: [w('mrsgreen', -0.3, -1.6, 'grin', 6, -0.15, { pitch: 0.07 }),
    hero(0.75, -0.95, 'wow', 0.4, { lookAmp: 0.85 })],
  // 7 polisi (dad+rompi, tanpa topi) mengatur lalu lintas
  // sambil berputar, satu tangan asli menunjuk berganti arah
  7: [w('dad', -0.2, -1.95, 'grin', 7, -0.1,
      { handAmp: 0.01, hands: { l: [0.46, 1.3, 0.5] } }),
    hero(0.75, -0.95, 'wow', 0.4, { lookAmp: 0.8 })],
  // 8 hero pusing kalau berputar: jalan lurus sendiri,
  // warga berputar menonton
  8: [hero(-0.48, -0.95, 'worried', 0.45, { lookAmp: 0.9 }),
    w('leo', 0.45, -2.05, 'wow', 8, -0.2)],
  // 9 sekolah: guru + teman berputar TERTAWA (REVISI 1:
  // ekspresi laugh + kedua tangan asli terangkat di
  // samping badan + kepala mendongak nod -0,22 + badan
  // miring roll, agar tertawa terbaca bukan datar),
  // hero lurus sendiri di depan (lookAmp diturunkan
  // agar wajah hero tidak profil penuh still awal)
  9: [w('mrsgreen', 0.05, -2.7, 'laugh', 9, -0.05,
      { nod: -0.22, roll: 0.07, handAmp: 0.02,
        hands: { l: [0.55, 1.05, 0.25], r: [-0.55, 1.05, 0.25] } }),
    w('leo', 0.5, -1.75, 'laugh', 9, -0.25,
      { nod: -0.22, roll: -0.07, handAmp: 0.02,
        hands: { l: [0.4, 0.75, 0.18], r: [-0.4, 0.75, 0.18] } }),
    hero(-0.75, -0.85, 'sad', 0.4, { lookAmp: 0.5 })],
  // 10 ibu berputar kalimat tanaman, senja teras
  10: [w('mom', -0.3, -1.7, 'smile', 10, -0.12, { speed: 0.1 }),
    hero(0.7, -0.95, 'neutral', 0.38, { lookAmp: 0.55 })],
  // 11 festival: komidi putar mulai berputar makin cepat,
  // anak kecil di cakramnya, hero menatap
  11: [hero(-0.72, -1.0, 'wow', 0.4, { lookAmp: 0.9, nod: -0.2 }),
    anak(11, 'grin')],
  // 12 anak terjebak di atas komidi kencang berteriak,
  // warga berputar + hero menatap
  12: [hero(-0.72, -1.0, 'worried', 0.38, { lookAmp: 0.9, nod: -0.25 }),
    w('maya', 0.1, -1.25, 'wow', 12, -0.15),
    // REVISI 1: berteriak = scared + tremble + tangan
    // kanan terangkat (di anak()) + kepala mendongak
    anak(12, 'scared', { tremble: true, nod: -0.18 })],
  // 13 warga mencoba menolong tapi semua ikut berputar
  // REVISI 1: menolong terbaca = kedua warga kedua
  // tangan asli MERAIH ke depan-atas ke arah anak
  // sambil berputar (arah raih ikut berputar, tak
  // pernah sampai) + ekspresi worried
  13: [w('maya', 0.1, -1.25, 'worried', 13, -0.2,
      { nod: -0.18, handAmp: 0.015,
        hands: { l: [0.5, 0.92, 0.22], r: [-0.5, 0.92, 0.22] } }),
    w('leo', 0.68, -1.7, 'worried', 13, -0.1,
      { nod: -0.18, handAmp: 0.015,
        hands: { l: [0.46, 0.72, 0.18], r: [-0.46, 0.72, 0.18] } }),
    hero(-0.78, -0.95, 'worried', 0.38, { lookAmp: 0.9 }),
    anak(13, 'scared', { tremble: true, nod: -0.15 })],
  // 14 polisi berputar menunjuk tombol merah besar, tangan
  // tak pernah sampai (arah tunjuk ikut berputar)
  14: [w('sam', 0.06, -1.25, 'angry', 14, -0.1, { nod: -0.15,
      handAmp: 0.01, hands: { l: [0.36, 1.0, 0.32] } }),
    hero(-0.8, -0.95, 'worried', 0.38, { lookAmp: 0.85 }),
    anak(14, 'scared', { tremble: true, nod: -0.15 })],
  // 15 anak menangis di komidi, nenek berputar meraih
  // tombol merah tak bisa sampai + warga berputar
  15: [w('mrsgreen', -0.18, -1.5, 'scared', 15, -0.15, { pitch: 0.06,
      handAmp: 0.01, hands: { l: [0.4, 1.0, 0.42] } }),
    hero(-0.78, -0.95, 'worried', 0.38, { lookAmp: 0.9 }),
    // REVISI 1: menangis = sad + tremble + kepala
    // menunduk nod 0,15 + tangan kanan terangkat
    anak(15, 'sad', { tremble: true, nod: 0.15 })],
  // 16 semua pusing berputar, komidi makin kencang
  // REVISI 1: SEMUA warga pusing = DUA warga berputar
  // ekspresi sad, kepalan di samping kepala (gestur
  // pusing), badan miring roll berlawanan, kepala
  // menunduk; komidi makin kencang di latar.
  // REVISI 2 (veto C f1548 wajah leo tertutup total
  // kepala/lengan sam; kepalan kiri sam terproyeksi
  // persis di wajah leo, jarak NDC 0,044): sam
  // digeser kiri-mundur (0,14,-1,2)->(0,04,-1,3), leo
  // kanan (0,8,-1,85)->(0,94,-1,85), kepalan sam+leo
  // dirapatkan ke samping kepala (sam [+-0,40,1,08,
  // 0,04], leo [+-0,38,0,80,0,04]) agar lengan tidak
  // menjulur ke wajah leo/hero, kepalan leo utuh dari
  // tepi kanan, dan kepalan sendiri tidak menutup
  // wajah sendiri di still akhir. Separasi wajah
  // sam-leo + oklusi lengan dicek simulasi.
  16: [w('sam', 0.04, -1.3, 'sad', 16, -0.18,
      { nod: 0.1, roll: -0.08, handAmp: 0.01,
        hands: { l: [0.4, 1.08, 0.04], r: [-0.4, 1.08, 0.04] } }),
    w('leo', 0.94, -1.85, 'sad', 16, -0.05,
      { nod: 0.1, roll: 0.08, handAmp: 0.01,
        // kepalan kanan lebih lebar-rendah agar tidak
        // menutup wajah sendiri saat profil still akhir
        hands: { l: [0.38, 0.8, 0.04], r: [-0.44, 0.74, 0.02] } }),
    hero(-0.72, -0.95, 'sad', 0.38, { lookAmp: 0.9, nod: -0.2 }),
    anak(16, 'scared', { tremble: true, nod: -0.15 })],
  // 17 hero sadar: satu tangan asli menunjuk tombol merah;
  // hanya dia bisa jalan lurus ke tombol itu
  17: [c('kid', -0.72, -0.95, 'wow', 0.4, { vx: 0, lookAmp: 0.95, nod: -0.15,
      handAmp: 0.02, hands: { l: [0.44, 1.18, 0.3], r: [-0.38, 0.62, 0.16] } }),
    w('maya', 0.1, -1.25, 'worried', 17, -0.1),
    anak(17, 'scared', { tremble: true, nod: -0.15 })],
  // 18 KLIMAKS SOLO profil 3/4: hero berlari LURUS diagonal
  // ke pos tombol lalu berhenti menekan tombol merah besar
  // (stopAt sebelum still akhir: tangan kiri asli kontak
  // permukaan tombol di still akhir), komidi+anak latar.
  18: [c('kid', -0.35, -2.0, 'grin', 0.32, { vx: 0.17, ry: 0.55,
      lookAmp: 0.25, nod: -0.08, handAmp: 0, stopAt: 3.41,
      hands: { l: [0.52, 0.95, 0.32] } }),
    anak(18, 'scared', { tremble: true, nod: -0.15 })],
  // 19 komidi berhenti, anak turun senang berputar, ibu
  // berputar tersenyum callback, hero satu tangan naik
  19: [c('kid', -0.72, -0.9, 'grin', 0.36, { vx: 0, lookAmp: 0.5, handAmp: 0.015,
      hands: { l: [0.28, 1.24, 0.26], r: [-0.38, 0.62, 0.16] } }),
    w('leo', -0.1, -1.75, 'grin', 19, -0.2, { speed: 0.09 }),
    w('mom', 0.34, -2.85, 'smile', 19, -0.02, { speed: 0.09 })],
  // 20 dua kubu: kiri tim berputar, kanan hero tim lurus;
  // gasing kiri, komidi berhenti kanan latar
  20: [w('leo', -0.48, -1.7, 'grin', 20, -0.22),
    w('sam', 0.08, -2.6, 'smile', 20, -0.02),
    hero(0.62, -0.95, 'grin', 0.42, { lookAmp: 0.5 })],
};
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number; hover: number; kneel: number;
  baseY: number; hopH: number; sit: number; spin: number;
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
  let stride = v > 0.02 ? smooth(t / 0.3) : 0;
  if (cast.stopAt !== undefined && t > cast.stopAt)
    stride *= 1 - smooth((t - cast.stopAt) / 0.4) * 0.85;
  // Warga berputar terus seperti gasing sambil maju pelan.
  if (cast.spin) ry = (cast.spinPhase ?? 0) + cast.spin * t;
  // Anak di cakram komidi: orbit bersama komidi, menghadap
  // keluar, kaki diam menapak cakram (stride 0).
  if (cast.orbit) {
    const th = cast.orbit.phase + cast.orbit.speed * t;
    px = cast.orbit.cx + cast.orbit.r * Math.sin(th);
    pz = cast.orbit.cz + cast.orbit.r * Math.cos(th);
    ry = th;
    stride = 0;
  }
  const dist = v * tMove;
  const stepLen = STEP_LEN[cast.who] ?? 0.5;
  const phase = seed * 1.7 + dist / stepLen;
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  const handAmp = cast.handAmp ?? 0;
  const oscF = cast.spin || cast.orbit ? 0.7 : 3.2;
  const liveHands = cast.hands ? {
    l: cast.hands.l ? [cast.hands.l[0] + Math.sin(t * oscF + seed) * handAmp,
      cast.hands.l[1] + Math.cos(t * oscF + seed) * handAmp, cast.hands.l[2]] as
      [number, number, number] : undefined,
    r: cast.hands.r ? [cast.hands.r[0] + Math.cos(t * oscF + seed) * handAmp,
      cast.hands.r[1] + Math.sin(t * oscF + seed) * handAmp, cast.hands.r[2]] as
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
    look: Math.sin(t * (cast.spin ? 0.42 : 1.15) + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall: 0,
    lean: cast.speed > 0.38 ? 0.1 : cast.spin ? 0.03 : 0.05,
    hover: 0,
    kneel: 0,
    baseY,
    hopH: 0,
    sit: 0,
    spin: cast.spin ?? 0,
    hands: liveHands,
    arms: undefined,
    pitch: cast.pitch ?? 0,
    roll: cast.roll ?? 0,
    nod: cast.nod ?? 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i, shot);
};

// Papan teks per beat: satu-dua baris utuh jauh dari tepi,
// tidak tertutup komidi/gasing/wajah (cek simulasi).
export type Sign = { p: [number, number, number]; lines: string[]; w: number; bg?: string; fg?: string; post?: boolean; hang?: boolean };
export const SIGNS: Record<number, Sign[]> = {
  1: [{ p: [-0.4, 3.0, -3.3], lines: ['WAJIB BERPUTAR', 'TERUS!'], w: 2.5 }],
  2: [{ p: [-0.55, 2.95, -3.15], lines: ['LONCENG KOTA!'], w: 1.7, bg: '#f7c948', fg: '#7e2418' }],
  3: [{ p: [-0.35, 2.95, -3.3], lines: ['ANTRE ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  4: [{ p: [0.12, 2.95, -3.15], lines: ['TOKO ROTI'], w: 1.8, bg: '#b5651d', fg: '#ffffff' }],
  5: [{ p: [0.35, 2.95, -3.3], lines: ['JANGAN BERHENTI', 'BERPUTAR!'], w: 2.3 }],
  6: [{ p: [0, 2.95, -3.3], lines: ['NENEK MENYEBERANG'], w: 2.2, bg: '#2471a3', fg: '#ffffff' }],
  7: [{ p: [0, 2.95, -3.15], lines: ['LALU LINTAS'], w: 1.9, bg: '#2471a3', fg: '#ffffff' }],
  8: [{ p: [-0.4, 2.95, -3.15], lines: ['AKU PUSING', 'BERPUTAR!'], w: 2.1, bg: '#5d6d9e', fg: '#ffffff' }],
  9: [{ p: [0.2, 3.0, -3.55], lines: ['SEKOLAH'], w: 1.8, bg: '#2471a3', fg: '#ffffff', post: false }],
  10: [{ p: [0.25, 3.0, -3.3], lines: ['YANG LURUS', 'SAMPAI DULUAN'], w: 2.5, bg: '#fff3d6', fg: '#1e8449' }],
  11: [{ p: [-0.7, 2.9, -3.6], lines: ['FESTIVAL PUTAR!'], w: 1.85, bg: '#c0392b', fg: '#ffe66d' }],
  12: [{ p: [-0.7, 2.9, -3.6], lines: ['ANAK TERJEBAK!'], w: 1.8, bg: '#f7c948', fg: '#7e2418' }],
  13: [{ p: [-0.7, 2.9, -3.6], lines: ['SEMUA BERPUTAR!'], w: 1.8, bg: '#5d6d9e', fg: '#ffffff' }],
  14: [{ p: [-0.7, 2.9, -3.6], lines: ['TAK PERNAH SAMPAI!'], w: 1.9, bg: '#2471a3', fg: '#ffffff' }],
  15: [{ p: [-0.7, 2.9, -3.6], lines: ['TAK BISA MERAIH!'], w: 1.8, bg: '#46538a', fg: '#ffffff' }],
  // REVISI 1: papan beat 16 digeser kiri (x -0,62 ->
  // -0,85, w 1,75) agar tidak segaris kepala anak
  // kuadran depan (veto 3 f1548)
  16: [{ p: [-0.85, 2.95, -3.6], lines: ['MAKIN KENCANG!'], w: 1.75, bg: '#46538a', fg: '#ffffff' }],
  17: [{ p: [-0.62, 2.9, -3.6], lines: ['AKU BISA LURUS!'], w: 1.9, bg: '#1e8449', fg: '#ffe66d' }],
  18: [],
  // REVISI 2 (veto B f1847/f1959 huruf R "BERPUTAR"
  // tertutup lis atap+lampu komidi yang digeser dekat
  // revisi 1): papan diperkecil w 2,0->1,72 dan
  // digeser kiri-bawah (-0,95,2,95)->(-1,12,2,92)
  // sehingga tepi kanan teks ~-0,36, bebas lis/lampu
  // (lampu terdepan x~-0,08 di bidang papan) di kedua
  // still; tepi kiri papan tetap bermargin frame.
  // Ray teks vs lis/atap/lampu/kuda/tiang dicek
  // simulasi untuk semua papan beat 11-20.
  19: [{ p: [-1.12, 2.92, -3.6], lines: ['SEMUA BERPUTAR', 'KECUALI RAKA!'], w: 1.72, bg: '#fff3d6', fg: '#1e8449' }],
  20: [{ p: [-0.3, 2.95, -3.6], lines: ['TIM BERPUTAR'], w: 1.55, bg: '#2471a3', fg: '#ffffff' },
       { p: [-0.3, 2.35, -3.6], lines: ['TIM LURUS'], w: 1.55, bg: '#c0392b', fg: '#ffe66d' }],
};
