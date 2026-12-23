// Stage episode 02 "Semua Jalan Mundur… Kecuali Aku" (Raka).
// MEKANIK MUNDUR NYATA: karakter kit menghadap +z (wajah ke kamera).
// Warga mundur = speed NEGATIF: posisi bergerak -z menjauh dari
// kamera sementara wajah tetap terlihat, dan walk phase dihitung
// dari jarak nyata |speed|*t (bukan konstanta) sehingga kaki/lengan
// benar-benar melangkah selama posisi berpindah. Hero Raka (kid)
// speed POSITIF: jalan/berlari maju +z mendekati kamera. Kontras
// arah terbaca dari posisi relatif terhadap papan/latar tetap.
// lean = condong badan (mundur condong ke belakang -0,07, lari maju
// condong ke depan +0,1), diterapkan sebagai rotasi grup di set.tsx.
// fallAt = detik hero jatuh telentang (beat 7): posisi berhenti,
// stride mengecil ke 0, fall 0..1 untuk rotasi grup di set.tsx.
// meet = detik tabrakan gag (beat 12): vx berbalik arah setelahnya
// (pantul), walk phase tetap maju dari jarak tempuh.
// Anti-tabrakan: jalur (lane x) berjarak >=0,85 saat z bersilangan,
// baris cast di-stagger kedalaman, |x| cast <= 1,10 anti-crop.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
  fallAt?: number; meet?: number;
};
const c = (who: string, x: number, z: number, expr: string, speed = -0.5, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 HOOK alun-alun: hero maju kiri depan, kerumunan mundur kanan
  1: [c('kid', -0.62, -0.3, 'grin', 0.62, { lookAmp: 0.5, wave: 0.55 }),
    c('leo', 0.55, 1.25, 'smile', -0.52), c('maya', 1.08, 0.35, 'smile', -0.52),
    c('sam', 0.55, -0.85, 'smile', -0.52)],
  // 2 PETUGAS KOIN: dad petugas menahan hero maju, koin diambil (props),
  // leo mundur lewat latar
  2: [c('dad', 0.62, -0.55, 'angry', 0, { wave: 0.9 }),
    c('kid', -0.58, -0.5, 'worried', 0.34, { lookAmp: 0.8 }),
    c('leo', -1.05, -1.7, 'smile', -0.45)],
  // 3 PAK POS mundur mengantar surat, hero maju menonton, maya mundur
  3: [c('dad', -0.62, 1.35, 'smile', -0.55),
    c('kid', 0.58, -0.35, 'smile', 0.5, { lookAmp: 0.6 }),
    c('maya', -1.08, 0.1, 'smile', -0.5)],
  // 4 TIM BOLA mundur mengejar bola ke gawang latar, hero maju menonton
  4: [c('leo', -0.95, 1.15, 'grin', -0.78), c('maya', 0, 0.55, 'laugh', -0.78),
    c('sam', -0.95, -0.85, 'grin', -0.78),
    c('kid', 0.92, -0.2, 'wow', 0.55, { lookAmp: 0.7 })],
  // 5 NENEK mundur cepat ke pasar melewati hero + sepedanya (props)
  5: [c('mom', -0.72, 1.5, 'smile', -0.85),
    c('kid', 0.55, -0.7, 'worried', 0.42, { lookAmp: 0.85 })],
  // 6 PAPAN ATURAN raksasa: hero maju menunjuk, warga mundur latar
  6: [c('kid', -0.55, 0.15, 'wow', 0.3, { wave: 0.7, lookAmp: 0.6 }),
    c('leo', 0.75, 1.2, 'smile', -0.5), c('sam', 1.08, 0.1, 'smile', -0.5)],
  // 7 HERO COBA MUNDUR: tiga langkah, pusing (sway+look), jatuh
  // telentang di t=2,3; warga mundur santai dua sisi
  7: [c('kid', 0, 0.9, 'scared', -0.34, { sway: 0.12, lookAmp: 1.0, fallAt: 2.3 }),
    c('leo', -0.98, 0.4, 'smile', -0.48), c('maya', 0.98, 0.4, 'smile', -0.48)],
  // 8 SEKOLAH: murid+guru mundur berbaris, hero satu-satunya maju,
  // teman menertawakan (wave + balon HA HA props)
  8: [c('mrsgreen', -1.02, 2.05, 'neutral', -0.5),
    c('leo', -0.95, -0.6, 'laugh', -0.5, { wave: 0.8 }),
    c('maya', 0.95, -0.6, 'laugh', -0.5, { wave: 0.8 }),
    c('nina', -0.95, 1.15, 'grin', -0.5), c('sam', 0.95, 1.15, 'grin', -0.5),
    c('kid', 0, -0.1, 'sad', 0.48, { lookAmp: 0.9 })],
  // 9 KAKEK di teras senja: dad kakek tongkat+janggut (props), hero dengar
  9: [c('dad', -0.58, -0.35, 'smile', 0, { wave: 0.4 }),
    c('kid', 0.55, 0.15, 'neutral', 0.28, { lookAmp: 0.55 })],
  // 10 FESTIVAL: kerumunan mundur merayakan, bola parade raksasa lepas
  // dari tali di latar kanan (props), hero menoleh kaget
  10: [c('kid', 0, 0.9, 'wow', 0.45, { lookAmp: 0.9 }),
    c('leo', -1.0, 0.1, 'grin', -0.5, { wave: 0.7 }),
    c('maya', 1.0, 0.1, 'grin', -0.5, { wave: 0.7 }),
    c('dad', -0.55, -1.3, 'smile', -0.5), c('mom', 0.55, -1.3, 'smile', -0.5)],
  // 11 BOLA MENGGELINDING ke alun-alun makin cepat (props kanan),
  // hero lari maju kiri sejajar, warga mundur menjauh latar
  11: [c('kid', -0.35, -0.5, 'scared', 0.85, { lookAmp: 0.85 }),
    c('leo', -1.05, 0.9, 'scared', -0.55, { sway: 0.06 }),
    c('maya', -1.05, -1.15, 'scared', -0.55, { sway: 0.06 })],
  // 12 TABRAKAN GAG: dua pasang warga mundur menyamping saling
  // bertabrakan di tengah lalu terpantul (meet), hero maju menghindar
  12: [c('leo', -1.05, 0.55, 'scared', -0.3, { vx: 0.34, meet: 1.9, sway: 0.05 }),
    c('maya', 1.05, 0.55, 'scared', -0.3, { vx: -0.34, meet: 1.9, sway: 0.05 }),
    c('sam', -1.05, -1.15, 'scared', -0.28, { vx: 0.34, meet: 1.95, sway: 0.05 }),
    c('nina', 1.05, -1.15, 'scared', -0.28, { vx: -0.34, meet: 1.95, sway: 0.05 }),
    c('kid', 0, 1.25, 'worried', 0.5, { sway: 0.1, lookAmp: 0.9 })],
  // 13 WALI KOTA podium megafon berteriak, warga mundur panik,
  // tak ada yang berbalik; hero maju menoleh
  13: [c('dad', -0.55, -1.95, 'angry', 0, { wave: 0.9 }),
    c('kid', 0.6, 0.75, 'worried', 0.4, { lookAmp: 0.8 }),
    c('leo', -1.0, 0.35, 'scared', -0.42, { sway: 0.07, tremble: true }),
    c('maya', 1.05, 0.0, 'scared', -0.55, { sway: 0.07, tremble: true })],
  // 14 ADIK terjebak di depan gerbang memanggil (wave+air mata props),
  // bola raksasa mendekat latar kanan, hero maju menoleh
  14: [c('nina', 0.55, -1.55, 'sad', 0, { wave: 0.9, tremble: true }),
    c('kid', -0.62, 0.55, 'scared', 0.38, { lookAmp: 0.95 })],
  // 15 TUAS REM di ujung jalan depan hero (props kanan), bola latar
  // kiri mendekat; hero solo dramatis seperti twist pilot
  15: [c('kid', -0.62, 0.35, 'wow', 0.3, { wave: 0.75, lookAmp: 0.95 })],
  // 16 LARI MAJU sprint ke tuas, semua warga mundur menjauh dua sisi,
  // bola raksasa menggelinding di belakang (props tengah latar)
  16: [c('kid', -0.3, -0.9, 'grin', 1.05, { lookAmp: 0.5 }),
    c('leo', -1.05, 1.3, 'scared', -0.6), c('maya', 1.05, 1.3, 'scared', -0.6),
    c('sam', -1.05, -0.4, 'scared', -0.6), c('nina', 1.05, -0.4, 'scared', -0.6)],
  // 17 TARIK TUAS: hero menarik tuas rem (props), bola berhenti sebelum
  // gerbang, warga berhenti bersorak (wave), konfeti (set)
  17: [c('kid', 0.05, -0.15, 'grin', 0.12, { vx: 0.14, ry: 0.7, wave: 0.85 }),
    c('leo', -1.0, 0.5, 'smile', -0.18, { wave: 0.9 }),
    c('maya', -0.45, -1.35, 'smile', -0.18, { wave: 0.9 }),
    c('nina', 1.05, 0.9, 'smile', 0, { wave: 0.9 })],
  // 18 PAPAN KECUALI RAKA: hero maju bangga, warga mundur hormat
  18: [c('kid', -0.55, 0.45, 'grin', 0.4, { wave: 0.85, lookAmp: 0.5 }),
    c('leo', 0.75, 1.1, 'smile', -0.48, { wave: 0.6 }),
    c('maya', 0.75, -0.7, 'smile', -0.48, { wave: 0.6 })],
  // 19 DUA KUBU: kiri tim mundur, kanan hero+nina tim maju
  19: [c('leo', -1.02, 0.95, 'smile', -0.5, { wave: 0.7 }),
    c('sam', -0.42, -0.75, 'smile', -0.5, { wave: 0.7 }),
    c('kid', 0.35, 0.75, 'grin', 0.5, { wave: 0.85 }),
    c('nina', 1.08, 0.95, 'smile', 0.5, { wave: 0.7 })],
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
  // Pantulan tabrakan: vx berbalik setelah meet (posisi segitiga).
  const tx = cast.meet !== undefined && t > cast.meet ? 2 * cast.meet - t : t;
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
    // Mundur condong ke belakang, maju/lari condong ke depan.
    lean: cast.speed < -0.05 ? -0.07 : cast.speed > 0.8 ? 0.12 : cast.speed > 0.05 ? 0.05 : 0,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
