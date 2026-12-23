// Stage REBUILD RELEVAN PER BEAT (23 Des, teguran Riyan: "scene-nya
// dibuat relevan"). Tiap baris naskah = scene/prop/aksi sendiri (props.tsx):
// 1 papan aturan+alun-alun, 2 warga membeku dalam es, 3 pak pos+kotak pos,
// 4 balapan+garis finish, 5 kucing+mangkuk, 6 sekolah+guru masuk kelas,
// 7 papan aturan+bayangan menabrak, 8 hero tertinggal, 9 diejek teman,
// 10 nenek tongkat+teras, 11 festival lampion ramai, 12 padam+senter,
// 13 bayangan panik menyeret pemilik, 14 wali kota podium+megafon,
// 15 adik menangis+bayangan menarik hero, 16 bayangan menunjuk saklar,
// 17 hero menarik saklar kota menyala, 18 bayangan penjaga+perisai,
// 19 A/B depan vs penjaga.
// Gerak: speed = vz ke kamera (+z wajah terlihat), vx menyamping,
// sway = terseret/goyang, ry arah hadap. walk = fase langkah dari jarak
// nyata (bukan konstanta) agar kaki/lengan benar-benar bergerak.
// Anti-tabrakan (teguran Riyan objek menembus): baris cast di-stagger
// kedalaman (dz>=0.75 antar tetangga dx<1.0), sway diperkecil, jalur
// hero tidak melewati kotak pos/piala/saklar. Validasi: validasi-bbox.py.
// Komposisi anti-crop revisi framing: |x| cast <= 1.10, kamera dekat
// radius 4.9-5.9 (takes.ts), hero ~30% tinggi frame.
export type Cast = {
  who: string; p: [number, number, number]; ry: number;
  speed: number; vx?: number; sway?: number;
  expr: string; wave?: number; lookAmp?: number; tremble?: boolean;
};
const c = (who: string, x: number, z: number, expr: string, speed = 0.85, extra: Partial<Cast> = {}): Cast =>
  ({ who, p: [x, 0, z], ry: 0, speed, expr, ...extra });

export const SHOTS: Record<number, Cast[]> = {
  // 1 HOOK: warga jalan, bayangan raksasa mendahului ke kamera, hero di tengah
  1: [c('leo', -0.92, -0.9, 'smile', 1.0), c('maya', 0.92, -0.9, 'smile', 1.0), c('kid', 0, 0.7, 'worried', 0.8, { lookAmp: 0.55 })],
  // 2 HARGA: sam membeku (dalam es, props), hero menoleh kaget
  2: [c('sam', -0.58, -0.3, 'scared', 0, { tremble: true }), c('kid', 0.65, 0.9, 'wow', 0.55, { lookAmp: 0.8 })],
  // 3 PAK POS: dad jalan bawa tas surat (props mengikuti), hero menonton
  3: [c('dad', -0.9, -0.9, 'smile', 1.0), c('kid', 0.24, 1.0, 'smile', 0.55, { lookAmp: 0.5 })],
  // 4 BALAPAN: tiga anak lari kencang ke garis finish, hero tertinggal
  4: [c('leo', -0.87, -1.55, 'grin', 1.22), c('nina', -0.3, -0.7, 'grin', 1.18), c('maya', 0.3, -1.55, 'laugh', 1.18), c('kid', 0.9, 0.05, 'worried', 0.98, { lookAmp: 0.6 })],
  // 5 KUCING: hero jalan pelan menoleh ke kucing+mangkuk (props)
  5: [c('kid', -0.72, 0.3, 'smile', 0.55, { lookAmp: 0.85 })],
  // 6 SEKOLAH: guru jalan masuk pintu kelas (membelakangi kamera, bayangan
  // masuk duluan), murid duduk diam di bangku, hero ikut diam
  6: [c('mrsgreen', -0.02, 1.35, 'neutral', -0.72, { ry: Math.PI }), c('leo', -1.14, -0.55, 'blank', 0, { tremble: true }), c('nina', 1.14, -0.55, 'blank', 0, { tremble: true }), c('kid', 0.62, 2.05, 'worried', 0.3, { lookAmp: 0.6 })],
  // 7 ATURAN: sam berhenti mendadak, bayangannya menabrak (props bintang benturan)
  7: [c('sam', -0.54, 0.2, 'scared', 0, { tremble: true, sway: 0.05 }), c('kid', 0.61, 1.0, 'worried', 0.7, { lookAmp: 0.8 })],
  // 8 HERO TERTINGGAL: teman jauh di depan tertawa, hero sedih di belakang
  8: [c('leo', -0.88, -1.5, 'grin', 1.05), c('maya', 0.88, -1.5, 'laugh', 1.05), c('kid', 0, 0.9, 'sad', 0.7, { lookAmp: 0.9 })],
  // 9 DIEJEK: teman menunjuk/menertawakan (wave = lengan terangkat), hero menunduk
  9: [c('leo', -1.02, -0.45, 'laugh', 0.42, { wave: 0.85 }), c('maya', 1.02, -0.45, 'grin', 0.42, { wave: 0.85 }), c('kid', 0, 1.1, 'sad', 0.55, { lookAmp: 0.9 })],
  // 10 NENEK: mom=nenek tongkat+selendang (props) jalan berdampingan hero
  10: [c('mom', -0.54, -0.1, 'smile', 0.6), c('kid', 0.51, 0.8, 'neutral', 0.6, { lookAmp: 0.55 })],
  // 11 FESTIVAL: kerumunan warga + lampion menyala + kios (props)
  11: [c('kid', 0, 1.25, 'wow', 0.65, { lookAmp: 0.65 }), c('leo', -1.06, -0.05, 'grin', 0.78, { wave: 0.7 }), c('maya', 1.06, -0.05, 'grin', 0.78, { wave: 0.7 }), c('dad', -0.56, -1.35, 'smile', 0.82), c('mom', 0.56, -1.35, 'smile', 0.82), c('sam', -1.1, -2.35, 'smile', 0.78), c('nina', 1.1, -2.35, 'smile', 0.78)],
  // 12 PADAM: semua membeku ketakutan, hero jalan bawa senter (props)
  12: [c('leo', -1.06, -0.75, 'scared', 0, { tremble: true }), c('maya', 1.06, -0.75, 'scared', 0, { tremble: true }), c('sam', 0, -2.05, 'scared', 0, { tremble: true }), c('kid', 0, 1.1, 'scared', 0.6, { lookAmp: 0.85 })],
  // 13 KRISIS: warga terseret bayangan panik ke arah acak (sway besar)
  13: [c('leo', -1.06, -0.45, 'scared', 0.22, { sway: 0.13, tremble: true }), c('maya', 1.06, -0.45, 'scared', 0.22, { sway: 0.13, tremble: true }), c('sam', -0.38, -1.95, 'scared', 0.18, { sway: 0.12, tremble: true }), c('kid', 0.48, 1.1, 'worried', 0.65, { sway: 0.07, lookAmp: 0.85 })],
  // 14 WALI KOTA: dad di podium megafon (props), warga bingung
  14: [c('dad', -0.55, -2.12, 'angry', 0, { wave: 0.9 }), c('kid', 0.58, 1.1, 'worried', 0.55, { lookAmp: 0.75 }), c('leo', -0.98, -0.3, 'scared', 0, { sway: 0.09, tremble: true }), c('maya', 1.06, -0.55, 'scared', 0, { sway: 0.09, tremble: true })],
  // 15 ADIK MENANGIS: nina menangis (air mata props), hero ditarik bayangannya menjauh
  15: [c('nina', -0.78, -0.95, 'sad', 0.12, { tremble: true }), c('kid', 0.55, 0.95, 'scared', 0.32, { vx: 0.12, sway: 0.06, lookAmp: 0.85 }), c('leo', -0.95, -2.1, 'scared', 0, { sway: 0.11 }), c('maya', 0.95, -2.1, 'scared', 0, { sway: 0.11 })],
  // 16 TWIST: hero berhenti, menoleh; bayangan kecilnya menunjuk saklar (props)
  16: [c('kid', -0.48, 0.65, 'wow', 0.26, { lookAmp: 0.95 })],
  // 17 MENANG: hero lari menyamping ke saklar, menarik tuas, kota menyala
  17: [c('kid', -0.78, 0.45, 'grin', 0.2, { vx: 0.24, ry: 0.85, wave: 0.55 }), c('leo', -0.98, -1.25, 'smile', 0.45, { wave: 0.9 }), c('maya', -0.45, -2.25, 'smile', 0.42, { wave: 0.9 })],
  // 18 CALLBACK: hero tersenyum, bayangan penjaga+perisai di belakang (props)
  18: [c('kid', 0, 0.7, 'smile', 0.7, { lookAmp: 0.55 })],
  // 19 A/B: leo bayangan di depan (kiri), maya+hero bayangan penjaga (kanan/tengah)
  19: [c('leo', -1.06, -0.45, 'smile', 0.75, { wave: 0.7 }), c('kid', 0.08, 1.05, 'grin', 0.7, { wave: 0.85 }), c('maya', 1.06, -0.45, 'smile', 0.75, { wave: 0.7 })],
};

export type ShadowSpec = { ahead: number; scale: number; angle: number };
export const shadowOf = (shot: number, who: string): ShadowSpec => {
  const hero = who === 'kid';
  if (shot === 6 && who === 'mrsgreen') return { ahead: 10, scale: 1, angle: Math.PI }; // masuk kelas duluan
  if (shot === 13) { // bayangan panik arah acak
    const a: Record<string, number> = { leo: -0.9, maya: 0.95, sam: 2.6, kid: 0 };
    return hero ? { ahead: -7, scale: 0.55, angle: 0.25 } : { ahead: 9, scale: 1, angle: a[who] ?? 0.5 };
  }
  if (shot === 15 && hero) return { ahead: -8, scale: 0.6, angle: -0.55 }; // menarik hero menjauh
  if (shot === 16 && hero) return { ahead: -8, scale: 0.65, angle: -0.35 }; // menunjuk saklar
  if (shot === 17) return hero ? { ahead: -3, scale: 0.6, angle: -0.3 } : { ahead: 2.5, scale: 0.9, angle: 0 }; // pulang ke pemilik
  if (shot >= 18) return hero ? { ahead: -6, scale: 0.8, angle: 0 } : { ahead: shot === 19 && who === 'leo' ? 10 : -5, scale: 0.85, angle: 0 };
  return hero ? { ahead: -10, scale: 0.55, angle: 0 } : { ahead: 10, scale: 1, angle: 0 };
};

const STEP_LEN = (who: string) => (who === 'kid' ? 0.5 : 0.55);
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export type Animated = {
  who: string; p: [number, number, number]; ry: number; expr: string;
  walk: number; stride: number; stepLen: number;
  wave: number; waveT: number; look: number; talk: number; phase: number;
};

export const animateCast = (cast: Cast, t: number, seed = 0): Animated => {
  const vx = cast.vx ?? 0;
  const dist = Math.hypot(vx, cast.speed) * t;
  const phase = seed * 1.7 + dist / STEP_LEN(cast.who);
  const moving = Math.hypot(vx, cast.speed) > 0.02;
  const stride = moving ? smooth(t / 0.3) : (cast.sway ? 0.45 : 0);
  const trembleX = cast.tremble ? Math.sin(t * 31 + seed * 9) * 0.012 : 0;
  const swayX = cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * cast.sway : 0;
  const lookAmp = cast.lookAmp ?? 0.32;
  return {
    who: cast.who,
    p: [cast.p[0] + vx * t + swayX + trembleX, 0, cast.p[2] + cast.speed * t],
    ry: cast.ry + (cast.sway ? Math.sin(t * 2.6 + seed * 2.1) * 0.22 : 0),
    expr: cast.expr,
    walk: phase,
    stride,
    stepLen: STEP_LEN(cast.who),
    wave: (cast.wave ?? 0) * smooth((t - 0.35) / 0.5),
    waveT: t + seed * 0.6,
    look: Math.sin(t * 1.15 + seed * 2.3) * lookAmp,
    talk: 0,
    phase,
  };
};

export const heroAt = (shot: number, t: number): Animated => {
  const cast = SHOTS[shot] || SHOTS[1];
  const i = Math.max(0, cast.findIndex((x) => x.who === 'kid'));
  return animateCast(cast[i], t, i);
};
