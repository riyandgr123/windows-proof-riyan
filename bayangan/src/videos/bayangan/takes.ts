// Satu take per baris, kamera selalu bergerak. az/el/fov/radius per shot.
export type Take = { az: number; el: number; fov: number; radius: number; push: number; move: 'push' | 'arc' | 'dolly' };
const t = (az: number, radius: number, move: Take['move'] = 'push', el = 8, fov = 42): Take =>
  ({ az, el, fov, radius, push: 0.12, move });
export const TAKES: Record<number, Take> = {
  1: t(-14, 8.8, 'push', 17, 46), 2: t(14, 4.2), 3: t(-30, 5.5, 'dolly'), 4: t(0, 6, 'arc'),
  5: t(20, 4.6), 6: t(-12, 5), 7: t(0, 4.4), 8: t(14, 7.4, 'push', 16, 46), 9: t(0, 5.2, 'arc'),
  10: t(-20, 4), 11: t(0, 7.5, 'arc', 12), 12: t(-10, 8.2, 'push', 15, 46), 13: t(-24, 7, 'arc', 10),
  14: t(18, 5.4), 15: t(-14, 4.6), 16: t(28, 4.2), 17: t(0, 5.6, 'dolly'),
  18: t(-16, 4.6), 19: t(0, 5),
};
