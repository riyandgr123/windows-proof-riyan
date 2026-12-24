// Stage episode 03 "Semua Wajib Berbisik… Kecuali Aku" (Raka).
// MEKANIK BISIK: karakter kit menghadap +z (wajah ke kamera), semua
// warga jalan NORMAL maju +z (speed positif) sambil balon kata kecil
// "..." (props). Hero Raka suaranya keras: balon katanya RAKSASA.
// Klimaks beat 16 hero berteriak "AWAS! MINGGIR!", warga di jalur
// gerobak minggir MENYAMPING (vx aktif setelah startAt = sesudah
// teriakan terdengar), bukan tabrakan. Walk phase dari jarak nyata
// |v|*t sehingga kaki/lengan benar-benar melangkah.
// Anti-tabrakan: lane x berjarak >=0,72 saat z bersilangan, baris
// cast di-stagger kedalaman, |x| cast <= 1,10 (minggir klimaks
// maks ~1,95 di tepi frame = memang menyingkir dari jalur gerobak).
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number; startAt?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.45, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 HOOK alun-alun: papan SEMUA WAJIB BERBISIK, warga balon kecil,
  // hero balon raksasa (props)
  1: [c('kid', -0.62, -0.9, 'grin', 0.5, { lookAmp: 0.5, wave: 0.55 }),
    c('leo', 0.55, -1.6, 'smile', 0.45), c('maya', 1.08, -0.9, 'smile', 0.45),
    c('sam', 0.55, -2.45, 'smile', 0.45)],
  // 2 PETUGAS KOIN: dad petugas menahan hero, koin diambil (props)
  2: [c('dad', 0.62, -0.55, 'angry', 0, { wave: 0.9 }),
    c('kid', -0.58, -1.3, 'worried', 0.34, { lookAmp: 0.8 }),
    c('leo', -1.12, -2.2, 'smile', 0.45)],
  // 3 PAK POS berbisik mengantar surat, hero menonton
  3: [c('dad', -1.0, -1.9, 'smile', 0.55),
    c('kid', 0.62, -1.2, 'smile', 0.45, { lookAmp: 0.6 }),
    c('maya', 1.05, -2.6, 'smile', 0.5)],
  // 4 TIM BOLA berbisik merayakan gol, hero menonton tengah depan
  4: [c('leo', -0.95, -1.6, 'grin', 0.6, { wave: 0.8 }),
    c('maya', 0, -2.25, 'laugh', 0.6, { wave: 0.8 }),
    c('sam', 0.95, -2.9, 'grin', 0.6, { wave: 0.8 }),
    c('kid', 0, -0.6, 'wow', 0.4, { lookAmp: 0.7 })],
  // 5 NENEK berbisik menawar di pasar, hero + sepeda (props)
  5: [c('mom', -0.95, -2.6, 'smile', 0.8),
    c('kid', 0.62, -1.2, 'worried', 0.38, { lookAmp: 0.85 })],
  // 6 PAPAN ATURAN raksasa: hero menunjuk, warga berbisik latar
  6: [c('kid', -0.55, -0.9, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    c('leo', 0.75, -2.0, 'smile', 0.45), c('sam', 1.08, -1.05, 'smile', 0.45)],
  // 7 HERO COBA BERBISIK: balon tetap raksasa (props), warga menutup
  // telinga kaget; hero sway malu, TIDAK jatuh
  7: [c('kid', 0, -1.0, 'scared', 0.28, { sway: 0.1, lookAmp: 1.0 }),
    c('leo', -0.98, -1.8, 'wow', 0.4), c('maya', 0.98, -1.8, 'wow', 0.4)],
  // 8 SEKOLAH: murid+guru berbisik, balon hero paling besar,
  // teman menertawakan pelan (wave + balon ha ha kecil props)
  8: [c('mrsgreen', 0, -3.0, 'neutral', 0.35),
    c('leo', -0.95, -1.35, 'laugh', 0.4, { wave: 0.8 }),
    c('maya', 0.95, -1.35, 'laugh', 0.4, { wave: 0.8 }),
    c('nina', -0.95, -2.35, 'grin', 0.4), c('sam', 0.95, -2.35, 'grin', 0.4),
    c('kid', 0, -0.5, 'sad', 0.42, { lookAmp: 0.9 })],
  // 9 KAKEK tanaman kalimat senja: balon kakek kecil, hero dengar
  9: [c('dad', -0.58, -0.35, 'smile', 0, { wave: 0.4 }),
    c('kid', 0.55, -0.9, 'neutral', 0.28, { lookAmp: 0.55 })],
  // 10 HARI PASAR: gerobak labu raksasa lepas tali (props kanan),
  // warga berbisik belum sadar, hero menoleh kaget
  10: [c('kid', 0, -1.2, 'wow', 0.45, { lookAmp: 0.9 }),
    c('leo', -1.0, -2.0, 'grin', 0.45, { wave: 0.7 }),
    c('maya', 1.0, -2.0, 'grin', 0.45, { wave: 0.7 }),
    c('dad', -0.55, -3.0, 'smile', 0.45), c('mom', 0.55, -3.0, 'smile', 0.45)],
  // 11 GEROBAK MELUNCUR ke penyeberangan (props kanan makin cepat),
  // hero lari sejajar kiri, warga kaget berbisik
  11: [c('kid', -0.55, -1.8, 'scared', 0.8, { lookAmp: 0.85 }),
    c('leo', -1.05, -2.6, 'scared', 0.5, { sway: 0.06 }),
    c('sam', 0.15, -3.2, 'scared', 0.5, { sway: 0.06 })],
  // 12 WARGA BERBISIK PANIK "awas..." balon kecil tak terdengar,
  // gerobak mendekat latar kanan, hero sadar bahaya
  12: [c('leo', -1.0, -1.8, 'scared', 0.5, { sway: 0.05, tremble: true }),
    c('maya', 0, -2.45, 'scared', 0.5, { sway: 0.05, tremble: true }),
    c('sam', 1.0, -1.8, 'scared', 0.5, { sway: 0.05, tremble: true }),
    c('kid', 0.3, -0.7, 'worried', 0.35, { sway: 0.08, lookAmp: 0.9 })],
  // 13 PETUGAS meniup peluit kecil (props), bunyi kalah angin,
  // warga berbisik panik, hero menoleh
  13: [c('dad', -0.28, -1.6, 'angry', 0, { wave: 0.9 }),
    c('kid', 0.6, -1.3, 'worried', 0.4, { lookAmp: 0.8 }),
    c('leo', -1.1, -2.4, 'scared', 0.45, { sway: 0.07, tremble: true }),
    c('maya', 1.05, -2.2, 'scared', 0.45, { sway: 0.07, tremble: true })],
  // 14 ADIK + teman menyeberang menyamping tepat di jalur gerobak
  // (props kanan mendekat), hero kiri depan kaget
  14: [c('nina', -0.7, -1.5, 'sad', 0.15, { vx: 0.22, wave: 0.9, tremble: true }),
    c('sam', -1.05, -2.35, 'scared', 0.15, { vx: 0.2, tremble: true }),
    c('kid', -0.9, -0.2, 'scared', 0.3, { lookAmp: 0.95 })],
  // 15 HERO SADAR: hanya suaranya yang sampai; balon mulai membesar
  // (props), gerobak latar kanan mendekat ke penyeberangan
  15: [c('kid', -0.55, -1.0, 'wow', 0.3, { wave: 0.75, lookAmp: 0.95 })],
  // 16 TERIAKAN AWAS! MINGGIR! balon RAKSASA + gelombang suara
  // (props); warga di jalur gerobak minggir menyamping setelah
  // startAt 1,1 dtk (teriakan terdengar), gerobak meluncur tengah
  16: [c('kid', -0.35, -0.8, 'wow', 0.25, { wave: 1, lookAmp: 0.5 }),
    c('leo', 0.55, -2.2, 'scared', 0.35, { vx: -0.3, startAt: 1.1 }),
    c('maya', 0.85, -1.55, 'scared', 0.35, { vx: 0.18, startAt: 1.1 }),
    c('nina', 0.15, -3.0, 'scared', 0.35, { vx: -0.22, startAt: 1.2 })],
  // 17 SEMUA MINGGIR SELAMAT: gerobak berhenti di tumpukan jerami
  // kanan (props), warga bersorak berbisik, konfeti tepi (set)
  17: [c('kid', 0, -0.5, 'grin', 0.25, { wave: 0.95 }),
    c('leo', -1.02, -1.6, 'smile', 0.3, { wave: 0.9 }),
    c('maya', -0.4, -2.6, 'smile', 0.3, { wave: 0.9 }),
    c('nina', 1.05, -2.2, 'smile', 0.25, { wave: 0.9 })],
  // 18 PAPAN KECUALI RAKA: hero bangga, warga berbisik hormat
  18: [c('kid', -0.55, -0.9, 'grin', 0.4, { wave: 0.85, lookAmp: 0.5 }),
    c('leo', 0.75, -1.9, 'smile', 0.45, { wave: 0.6 }),
    c('maya', 0.75, -3.0, 'smile', 0.45, { wave: 0.6 })],
  // 19 DUA KUBU: kiri tim bisik balon kecil, kanan hero tim teriak
  // balon besar (props)
  19: [c('leo', -1.02, -1.7, 'smile', 0.45, { wave: 0.7 }),
    c('sam', -0.42, -2.6, 'smile', 0.45, { wave: 0.7 }),
    c('kid', 0.35, -1.1, 'grin', 0.5, { wave: 0.85 }),
    c('nina', 1.08, -1.7, 'smile', 0.5, { wave: 0.7 })],
};
const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
  fall: number; lean: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0): Animated => {
  const vx = cast.vx ?? 0;
  const v = Math.hypot(vx, cast.speed);
  // Jatuh: gerak berhenti di fallAt, fase langkah membeku di titik itu.
  const tMove = cast.fallAt !== undefined ? Math.min(t, cast.fallAt) : t;
  const fall = cast.fallAt !== undefined ? smooth((t - cast.fallAt) / 0.45) : 0;
  const dist = v * tMove;
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const moving = v > 0.02;
  const stride = (moving ? smooth(tMove / 0.3) : (cast.sway ? 0.45 : 0)) * (1 - fall);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway * (1 - fall) : 0;
  // Pantulan (meet) atau minggir menyamping yang baru aktif setelah
  // startAt (klimaks teriakan): vx hanya bekerja sesudah startAt.
  const tx = cast.meet !== undefined && t > cast.meet ? 2 * cast.meet - t
    : cast.startAt !== undefined ? Math.max(0, t - cast.startAt) : t;
  const lookAmp = cast.lookAmp ?? 0.32;
  return {
    who: cast.who,
    p: [cast.p[0] + vx * tx + swayX + trembleX, 0, cast.p[2] + cast.speed * tMove],
    ry: cast.ry + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 * (1 - fall) : 0),
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen: STEP_LEN(cast.who),
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
    fall,
    // Jalan maju condong ringan ke depan, lari lebih condong.
    lean: cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 ? 0.05 : 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
