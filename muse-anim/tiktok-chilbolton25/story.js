// TikTok Teori Gelap slot siang 25 Des 2026 — Chilbolton / balasan Arecibo
// VO Ardi cadangan terolah 57,08 dtk, 24fps. Hero tajam, DOF latar saja. 2.5D: 3 lapisan paralaks, angka di objek scene.
export const FPS = 24, TOTAL = 1371, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 61,   light: 'night' },
  { id: 'arecibo',a: 62,   b: 355,  light: 'dusk' },
  { id: 'isi',    a: 356,  b: 533,  light: 'ember' },
  { id: 'chilbolton',a: 534,b: 689, light: 'night' },
  { id: 'grid',   a: 690,  b: 875,  light: 'dusk' },
  { id: 'fakta',  a: 876,  b: 1153, light: 'ember' },
  { id: 'teori',  a: 1154, b: 1370, light: 'night' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  night: { az: 140, el: 30, sky: '#5a6a9a', ground: '#3a3a4a', hemi: 0.5, sun: '#cdd8ff', sunI: 0.85, fog: '#2a3050', fogNear: 55, fogFar: 700,
    skyTop: '#141c3a', skyHor: '#3a4470', sat: 1.05, waterDeep: '#16283e', waterShal: '#2c4a66', glint: '#bcd2ff', vig: 0.42, shadowExt: 18 },
  dusk: { az: 8, el: 9, sky: '#7a6a9a', ground: '#4a3a40', hemi: 0.52, sun: '#ffb46c', sunI: 1.0, fog: '#5a4a6a', fogNear: 55, fogFar: 700,
    skyTop: '#2c2c5e', skyHor: '#b06a5e', sunDisc: '#ffd9a8', sunSize: 0.0035, sat: 1.1, gain: '#ffe8d8', waterDeep: '#22365a', waterShal: '#7a5a6e',
    glint: '#ffd2a8', vig: 0.38, shadowExt: 18 },
  ember: { az: 20, el: 12, sky: '#8a5a5a', ground: '#4a2e28', hemi: 0.5, sun: '#ff9a5c', sunI: 1.05, fog: '#4a2c2c', fogNear: 50, fogFar: 650,
    skyTop: '#33182e', skyHor: '#a04a3a', sunDisc: '#ffc27e', sunSize: 0.004, sat: 1.12, gain: '#ffe2c8', waterDeep: '#2c243e', waterShal: '#6e3e3e',
    glint: '#ffb27e', vig: 0.45, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const HERO = [-21.5, DECK, -0.68];
const CAMS = {
  hook: [ { f: 0, pos: [-17.5, 7.6, 0.25], look: [-21.5, 7.3, -0.05], fov: 42 },
          { f: 61, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 41 } ],
  arecibo: [ { f: 62, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 355, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  isi: [ { f: 356, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 533, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  chilbolton: [ { f: 534, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 689, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  grid: [ { f: 690, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 875, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  fakta: [ { f: 876, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1153, pos: [-14.5, 8.0, 0.6], look: [-20.0, 6.8, 0], fov: 44 } ],
  teori: [ { f: 1154, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1370, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
  }
  c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const C = camAt(f), eye = [HERO[0], 7.32, 0]; return { focus: dist(C.pos, eye), cinf: 7 }; };
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#c22e3a', skin: '#f5c9a0', hair: '#120e0c' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'night' ? '#d8e2ff' : '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }, [-21.5, DECK, -0.62]); break;
    case 'arecibo': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'isi': hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, headTilt: q(6 * Math.sin(f * 0.35), 1) }); break;
    case 'chilbolton': hero({ expr: 'neutral', L: 'reach', R: 'point', look: 0.4, headTilt: 5 }); break;
    case 'grid': hero({ expr: 'stubborn', L: 'point', R: 'hip', look: -0.2 }); break;
    case 'fakta': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }, [-21.5, DECK, -1.05]); break;
    case 'teori': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }, [-21.5, DECK, -0.74]); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const txt = (p, t, x, y, size, col = '#ffffff', align = 'center') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const panel = (p, x, y, w, h, fill = '#101a38') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
const stars = (p, f) => { for (let i=0;i<18;i++) {
  const x=55+((i*83)%490), y=300+((i*137)%380), r=5+((i+f/12)%3)*3;
  p.dot(x,y,r, i%3 ? '#ffffff' : '#ffe98a'); } };
const ship = (p,cx,cy,sc=1) => {
  p.poly([[cx-150*sc,cy],[cx+150*sc,cy],[cx+105*sc,cy+70*sc],[cx-105*sc,cy+70*sc]],'#5a3a22',10);
  p.line([[cx,cy],[cx,cy-240*sc]],'#3a2412',14,false);
  p.poly([[cx+8*sc,cy-235*sc],[cx+8*sc,cy-30*sc],[cx+120*sc,cy-30*sc]],'#fff3d6',9);
  p.poly([[cx-8*sc,cy-215*sc],[cx-8*sc,cy-40*sc],[cx-105*sc,cy-40*sc]],'#f0e0bc',9);
};
const waves = (p,f,y=800) => { for(let i=0;i<5;i++){
  p.arc(90+i*105,y+((f+i*7)%14),52,20,180,360,10,'#39d5ff'); } };
const barrel = (p,cx,cy,sc=1,col='#8a5a2e') => {
  p.poly([[cx-42*sc,cy-58*sc],[cx+42*sc,cy-58*sc],[cx+50*sc,cy],[cx+42*sc,cy+58*sc],[cx-42*sc,cy+58*sc],[cx-50*sc,cy]],col,8);
  p.line([[cx-46*sc,cy-30*sc],[cx+46*sc,cy-30*sc]],'#4a2e14',7,false);
  p.line([[cx-46*sc,cy+30*sc],[cx+46*sc,cy+30*sc]],'#4a2e14',7,false);
};
const boat = (p,cx,cy,sc=1) => {
  p.poly([[cx-110*sc,cy],[cx+110*sc,cy],[cx+70*sc,cy+48*sc],[cx-70*sc,cy+48*sc]],'#6e4a2a',9);
  p.line([[cx-110*sc,cy],[cx+110*sc,cy]],'#3a2412',9,false);
};
const person = (p,cx,cy,sc,col) => {
  p.dot(cx,cy-52*sc,24*sc,'#f5c9a0');
  p.poly([[cx-26*sc,cy+58*sc],[cx-18*sc,cy-24*sc],[cx+18*sc,cy-24*sc],[cx+26*sc,cy+58*sc]],col,7);
};
const wheat = (p, x, y, h, sway = 0) => {
  p.line([[x, y], [x + sway, y - h]], '#c9a227', 6, false);
  for (let i = 0; i < 4; i++) {
    p.dot(x + sway - 9, y - h + 12 + i * 16, 7, '#e8c85a');
    p.dot(x + sway + 9, y - h + 12 + i * 16, 7, '#e8c85a');
  }
};
const wheatField = (p, f, y = 830) => {
  for (let i = 0; i < 9; i++) wheat(p, 70 + i * 58, y, 120 + (i % 3) * 26, Math.sin(f * 0.12 + i) * 7);
};
const dish = (p, cx, cy, sc = 1, col = '#dfe8f2') => {
  p.arc(cx, cy, 120 * sc, 62 * sc, 15, 165, 16, col);
  p.line([[cx - 116 * sc, cy + 16 * sc], [cx, cy - 66 * sc]], '#9fb4c8', 7, false);
  p.line([[cx + 116 * sc, cy + 16 * sc], [cx, cy - 66 * sc]], '#9fb4c8', 7, false);
  p.line([[cx, cy + 40 * sc], [cx, cy - 66 * sc]], '#9fb4c8', 7, false);
  p.dot(cx, cy - 66 * sc, 11 * sc, '#ff5c3a');
  p.poly([[cx - 16 * sc, cy + 118 * sc], [cx + 16 * sc, cy + 118 * sc], [cx + 7 * sc, cy + 44 * sc], [cx - 7 * sc, cy + 44 * sc]], '#5a6a7a', 7);
};
const signal = (p, f, cx, cy) => {
  for (let i = 0; i < 3; i++) {
    const r = 34 + ((f * 3 + i * 34) % 102);
    p.arc(cx, cy, r, r * 0.62, 205, 335, 8, '#7df9ff');
  }
};
const GRID_HUMAN = [
  '0010001000','0010001000','0111111110','0010001000','0011111100',
  '0101001010','1001001001','0010001000','0010001000','0100000010',
];
const GRID_ALIEN = [
  '0111111110','1111111111','1101001011','1111111111','0011111100',
  '0001001000','0011111100','0101001010','0010001000','0100000010',
];
const gridMsg = (p, cx, cy, cell, alien = false, glow = '#39d5ff') => {
  const rows = alien ? GRID_ALIEN : GRID_HUMAN;
  rows.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      const x = cx + (c - 4.5) * cell, y = cy + (r - 4.5) * cell;
      if (ch === '1') p.poly([[x - cell / 2 + 2, y - cell / 2 + 2], [x + cell / 2 - 2, y - cell / 2 + 2], [x + cell / 2 - 2, y + cell / 2 - 2], [x - cell / 2 + 2, y + cell / 2 - 2]], glow, 3);
      else p.dot(x, y, 3, '#33415e');
    });
  });
};
const facePix = (p, cx, cy, cell) => {
  const rows = ['0111110','1111111','1101011','1111111','1011101','1111111','0111110'];
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch === '1') {
      const x = cx + (c - 3) * cell, y = cy + (r - 3) * cell;
      p.poly([[x - cell / 2 + 2, y - cell / 2 + 2], [x + cell / 2 - 2, y - cell / 2 + 2], [x + cell / 2 - 2, y + cell / 2 - 2], [x - cell / 2 + 2, y + cell / 2 - 2]], '#e8c85a', 3);
    }
  }));
};
const drawHook = (f) => (p) => { panel(p, 300, 500, 540, 680, '#0a1428'); stars(p, f);
  facePix(p, 185, 470, 26);
  gridMsg(p, 430, 480, 17, true, '#39d5ff');
  wheatField(p, f, 845);
  txt(p, 'PESAN KE BINTANG...', 300, 215, 46, '#ff5c3a');
  txt(p, 'DIBALAS DI GANDUM?', 300, 292, 44, '#ffe98a'); };
const drawArecibo = (f) => (p) => {
  if (f < 205) { panel(p, 300, 500, 520, 660, '#1a1430'); stars(p, f);
    txt(p, '16 NOV 1974', 300, 215, 62, '#ffe98a');
    dish(p, 300, 540, 1.35); signal(p, f, 300, 452);
    txt(p, 'ARECIBO', 300, 800, 52, '#7df9ff');
  } else { panel(p, 300, 500, 520, 660, '#101a38'); stars(p, f);
    txt(p, '1.679 BIT', 300, 215, 64, '#ffe98a');
    gridMsg(p, 215, 500, 21, false);
    p.dot(470, 400, 16, '#ffffff'); txt(p, 'M13', 470, 465, 48, '#ff8fa3');
    p.line([[320, 470], [448, 408]], '#7df9ff', 8, false);
    txt(p, '25.000 THN CAHAYA', 300, 800, 44, '#7df9ff'); }
};
const drawIsi = (f) => (p) => { panel(p, 300, 500, 520, 660, '#14261c');
  txt(p, 'ISI PESANNYA:', 300, 215, 52, '#ffe98a');
  // unsur kehidupan
  p.dot(120, 360, 20, '#39d5ff'); p.dot(165, 330, 14, '#ff8fa3'); p.dot(160, 390, 12, '#e8c85a');
  txt(p, 'UNSUR', 140, 455, 36, '#7df9ff');
  // DNA helix
  for (let i = 0; i < 7; i++) {
    const y = 300 + i * 26, dx = Math.sin(i * 1.1 + f * 0.1) * 30;
    p.dot(300 + dx, y, 10, '#ff5c3a'); p.dot(300 - dx, y, 10, '#39d5ff');
    p.line([[300 - dx, y], [300 + dx, y]], '#ffffff', 4, false);
  }
  txt(p, 'DNA', 300, 520, 42, '#ff8fa3');
  // manusia
  person(p, 465, 380, 1.05, '#2e4a8a');
  txt(p, 'MANUSIA', 465, 505, 34, '#7df9ff');
  // tata surya + teleskop
  p.dot(150, 665, 26, '#ffd23a');
  [52, 92, 132].forEach((r, i) => { p.arc(150, 665, r, r * 0.42, 0, 360, 5, '#5a7a9a');
    p.dot(150 + Math.cos(f * 0.05 + i * 2.1) * r, 665 + Math.sin(f * 0.05 + i * 2.1) * r * 0.42, 10 - i * 2, ['#39d5ff', '#ff8fa3', '#e8c85a'][i]); });
  txt(p, 'TATA SURYA', 175, 800, 36, '#ffe98a');
  dish(p, 445, 665, 0.62);
  txt(p, 'TELESKOP', 445, 800, 36, '#7df9ff'); };
const drawChilbolton = (f) => (p) => { panel(p, 300, 500, 520, 660, '#0a1a14'); stars(p, f);
  txt(p, 'AGU 2001', 300, 215, 62, '#ffe98a');
  dish(p, 455, 430, 0.78);
  txt(p, 'CHILBOLTON', 440, 585, 34, '#7df9ff');
  facePix(p, 190, 520, 30);
  wheatField(p, f, 845);
  txt(p, 'WAJAH PIKSEL!', 205, 770, 42, '#ff5c3a'); };
const drawGrid = (f) => (p) => { panel(p, 300, 500, 520, 660, '#241408');
  txt(p, 'MIRIP... TAPI DIUBAH', 300, 215, 44, '#ffe98a');
  gridMsg(p, 300, 500, 34, true, '#39d5ff');
  p.arc(300 + 2 * 34, 500 - 4.5 * 34 + 17, 46, 30, 0, 360, 8, '#ff5c3a');
  txt(p, '+ SILIKON', 150, 800, 42, '#ff8fa3');
  txt(p, 'KEPALA BESAR', 430, 800, 38, '#7df9ff'); };
const drawFakta = (f) => (p) => {
  if (f < 1010) { panel(p, 300, 500, 520, 660, '#101a38'); stars(p, f);
    txt(p, 'FAKTANYA:', 300, 230, 54, '#ffe98a');
    txt(p, 'BARU 27', 300, 400, 76, '#7df9ff');
    txt(p, 'TAHUN CAHAYA', 300, 500, 52, '#ffffff');
    p.line([[90, 640], [150, 640]], '#39d5ff', 16, false);
    p.line([[90, 720], [510, 720]], '#33415e', 16, false);
    txt(p, 'TARGET 25.000', 300, 795, 42, '#ff8fa3');
  } else { panel(p, 300, 500, 520, 660, '#1a1430'); stars(p, f);
    txt(p, 'SETI BILANG:', 300, 260, 52, '#ffe98a');
    txt(p, 'TAK ADA BUKTI', 300, 420, 58, '#7df9ff');
    txt(p, 'DARI LUAR BUMI', 300, 515, 52, '#ffffff');
    txt(p, 'TAK ADA YANG NGAKU', 300, 700, 40, '#ff8fa3'); }
};
const drawTeori = (f) => (p) => {
  if (f < 1269) { panel(p, 300, 500, 540, 680, '#0a1428'); stars(p, f);
    txt(p, 'TEORI', 300, 205, 66, '#ffe98a');
    dish(p, 165, 520, 0.72); signal(p, f, 165, 472);
    txt(p, 'DIBALAS DEKAT?', 165, 720, 34, '#7df9ff');
    person(p, 445, 520, 1.1, '#3a6e4a');
    p.line([[395, 600], [500, 470]], '#8a5a2e', 14, false);
    wheat(p, 385, 700, 110, 6); wheat(p, 510, 700, 110, -6);
    txt(p, 'BUATAN MANUSIA?', 445, 720, 34, '#ff8fa3');
  } else { const bob = Math.sin(f * 0.16) * 14;
    panel(p, 145, 430 + bob, 230, 330, '#12365e'); txt(p, 'BALASAN?', 145, 360 + bob, 40, '#7df9ff');
    gridMsg(p, 145, 530 + bob, 15, true);
    panel(p, 455, 430 - bob, 230, 330, '#4a2418'); txt(p, 'MANUSIA?', 455, 360 - bob, 40, '#ffb46c');
    person(p, 455, 540 - bob, 1.0, '#3a6e4a');
    txt(p, 'VS', 300, 430, 34, '#ffe98a');
    txt(p, 'KAMU TIM MANA?', 300, 760, 48, '#ffffff'); }
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('ch-hook', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'arecibo': return [P('ch-arecibo', drawArecibo(f), [-22.5, DECK + 0.05, 0.55], 1.50)];
    case 'isi': return [P('ch-isi', drawIsi(f), [-22.5, DECK + 0.02, 0.62], 1.40)];
    case 'chilbolton': return [P('ch-chilbolton', drawChilbolton(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'grid': return [P('ch-grid', drawGrid(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'fakta': return [P('ch-fakta', drawFakta(f), [-22.6, DECK - 0.05, 0.20], 1.65)];
    case 'teori': return [P('ch-teori', drawTeori(f), [-22.6, DECK + 0.35, 0.48], 1.50)];
    default: return [];
  }
};
