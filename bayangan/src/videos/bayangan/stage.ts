// Stage per baris naskah. Hero = kid (hoodie ungu kit), ransel kuning = prop di set.
// Bayangan warga: memanjang 10 langkah ke DEPAN (+z arah jalan), bergerak mendahului.
// Bayangan hero: kecil, 10 langkah di BELAKANG, ekspresi takut -> berani (baris 16-18).
// Props sesuai RobloxP kit (audit 22 Des): wave/talk angka 0..1, stride gait.
export type Cast = { who: string; p: [number, number, number]; ry: number; walk: number; stride: number; expr: string; wave: number; talk: number };
const c = (who: string, x: number, z: number, expr: string, walk = 0, ry = 0): Cast =>
  ({ who, p: [x, 0, z], ry, walk, stride: walk ? 1 : 0, expr, wave: 0, talk: 0 });
export const SHOTS: Record<number, Cast[]> = {
  1: [c('leo', -1.6, 0, 'smile', 6), c('maya', 1.4, 0.4, 'smile', 6), c('kid', 0, 2.2, 'worried')],
  2: [c('sam', 0, 0, 'scared'), c('kid', 1.8, 1.6, 'wow')],
  3: [c('dad', -1.2, 0, 'smile', 8), c('kid', 1.6, 1.8, 'neutral')],
  4: [c('leo', -1.8, 0, 'grin', 10), c('nina', 0.2, 0, 'grin', 10), c('maya', 1.9, 0, 'laugh', 10)],
  5: [c('kid', 0, 0, 'smile')],
  6: [c('mrsgreen', -0.8, 0, 'neutral', 5), c('leo', 1.2, 1.4, 'blank'), c('nina', 2.1, 1.4, 'blank')],
  7: [c('kid', 0, 0, 'worried', 4), c('sam', -1.9, 0.6, 'scared')],
  8: [c('leo', -2.0, -0.7, 'grin', 8), c('maya', 2.0, -0.7, 'laugh', 8), c('kid', 0, 1.0, 'sad')],
  9: [c('leo', -1.7, 0.8, 'laugh'), c('maya', 1.7, 0.8, 'grin'), c('kid', 0, 1.6, 'sad')],
  10: [c('mom', -1.1, 0, 'smile'), c('kid', 0.9, 0.6, 'neutral')],
  11: [c('kid', 0, 1.2, 'wow'), c('leo', -2, 0, 'grin'), c('maya', 2, 0, 'grin'), c('dad', -1, -1.4, 'smile'), c('mom', 1.2, -1.4, 'smile')],
  12: [c('leo', -2.1, -0.5, 'scared', 6), c('maya', 2.1, -0.5, 'scared', 6), c('sam', 0, -1.9, 'scared', 6), c('kid', 0, 1.5, 'scared')],
  13: [c('leo', -2.2, -0.6, 'scared', 9), c('maya', 2.2, -0.4, 'scared', 9), c('sam', 0.4, -1.8, 'scared', 9), c('kid', 0, 1.6, 'worried')],
  14: [c('dad', 0, -1.6, 'angry'), c('kid', 1.4, 1.4, 'worried'), c('leo', -1.8, 0.8, 'scared')],
  15: [c('nina', -0.6, -0.8, 'sad'), c('kid', 0.8, 1.2, 'scared', 4)],
  16: [c('kid', 0, 0.6, 'wow')],
  17: [c('kid', 0, -0.6, 'grin', 8), c('leo', -2, 0.6, 'smile'), c('maya', 2, 0.6, 'smile')],
  18: [c('kid', 0, 0, 'smile')],
  19: [c('kid', 0, 0, 'grin'), c('leo', -1.9, 0.8, 'smile'), c('maya', 1.9, 0.8, 'smile')],
};
export const shadowOf = (shot: number, who: string) =>
  who === 'kid' ? { ahead: -10, scale: 0.55 } : { ahead: 10, scale: 1 };
