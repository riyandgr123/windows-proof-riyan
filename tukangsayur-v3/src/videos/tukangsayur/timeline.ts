// Sampel tukang sayur v3 — timing SAMA PERSIS v2 (VO/caption tidak
// berubah): 24 fps, TOTAL 312 frame = 13,0 dtk, VO 11,70 dtk +
// punchline visual ekstra setelah kata terakhir +-f257.
// Gag 4-8 frame SEBELUM kata pemicu: uang naik f22 ("ribu" f30),
// kangkung naik f82 ("kangkung" f90), kantong pop f135 ("nambah"
// f143), membesar f158 ("nambah" ke-2 f166), gerobak terseret
// f230 ("segerobak" f238), bengong f251+ (gag tak terucapkan).
export const FPS = 24;
export const TOTAL_FRAMES = 312;
// shot: 1 hook 0-62, 2 nawar 63-124, 3 bonus 125-200,
// 4 punchline seret 201-250, 5 bengong+motor kosong 251-311.
export const SHOT_START = [0, 63, 125, 201, 251];
