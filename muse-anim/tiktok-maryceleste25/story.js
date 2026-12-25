// TikTok Teori Gelap slot pagi 25 Des 2026 — Mary Celeste
// VO Charon terolah 59,14 dtk, 24fps. Hero tajam, DOF latar saja.
export const FPS = 24, TOTAL = 1420, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 107,  light: 'night' },
  { id: 'berangkat',a: 108,b: 408,  light: 'dusk' },
  { id: 'penumpang',a: 409,b: 600,  light: 'ember' },
  { id: 'ditemukan',a: 601,b: 888,  light: 'night' },
  { id: 'sekoci', a: 889,  b: 1080, light: 'dusk' },
  { id: 'teori',  a: 1081, b: 1303, light: 'ember' },
  { id: 'debat',  a: 1304, b: 1419, light: 'night' },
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
          { f: 107, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 41 } ],
  berangkat: [ { f: 108, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 408, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  penumpang: [ { f: 409, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 600, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  ditemukan: [ { f: 601, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 888, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  sekoci: [ { f: 889, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 1080, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  teori: [ { f: 1081, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1303, pos: [-14.5, 8.0, 0.6], look: [-20.0, 6.8, 0], fov: 44 },
           { f: 1200, pos: [-15.0, 7.9, 0.5], look: [-20.0, 6.8, 0], fov: 42 } ],
  debat: [ { f: 1304, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1419, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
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
const HERO_OUTFIT = { tunic: '#23232e', skin: '#f5c9a0', hair: '#120e0c' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'night' ? '#d8e2ff' : '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }, [-21.5, DECK, -0.62]); break;
    case 'berangkat': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'penumpang': hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, headTilt: q(6 * Math.sin(f * 0.35), 1) }); break;
    case 'ditemukan': hero({ expr: 'neutral', L: 'reach', R: 'point', look: 0.4, headTilt: 5 }); break;
    case 'sekoci': hero({ expr: 'stubborn', L: 'point', R: 'hip', look: -0.2 }); break;
    case 'teori': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }, [-21.5, DECK, -1.05]); break;
    case 'debat': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }, [-21.5, DECK, -0.74]); break;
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
const drawHook = (f) => (p) => { panel(p,300,500,540,680,'#0a1428'); stars(p,f);
  ship(p,300,560+Math.sin(f*0.18)*14,1.25); waves(p,f,720);
  txt(p,'KAPAL KOSONG',300,215,62,'#ff5c3a');
  txt(p,'BERLAYAR SENDIRI!',300,300,48,'#ffe98a');
  txt(p,'10 ORANG HILANG',300,845,56,'#ff8fa3'); };
const drawBerangkat = (f) => (p) => {
  if (f < 270) { panel(p,300,500,520,660,'#2a1a08');
    txt(p,'7 NOV 1872',300,215,62,'#ffe98a');
    ship(p,300,540+Math.sin(f*0.15)*10,1.15); waves(p,f,700);
    txt(p,'NEW YORK',165,800,44,'#7df9ff'); txt(p,'GENOA',445,800,44,'#ff8fa3');
    p.line([[255,800],[355,800]],'#ffffff',9,false);
  } else { panel(p,300,500,520,660,'#241408');
    barrel(p,150,430,1.1); barrel(p,300,400,1.25); barrel(p,450,430,1.1);
    barrel(p,225,600,1.1); barrel(p,375,600,1.1);
    txt(p,'1.701 TONG',300,215,64,'#ffe98a');
    txt(p,'ALKOHOL INDUSTRI',300,800,44,'#ff8fa3'); }
};
const drawPenumpang = (f) => (p) => {
  if (f < 505) { panel(p,300,500,520,660,'#10261c');
    txt(p,'10 ORANG',300,215,66,'#ffe98a');
    person(p,140,470,1.15,'#2e4a8a'); person(p,255,470,1.05,'#8a2e4a');
    person(p,345,520,0.62,'#e8a13a');
    person(p,440,470,1.05,'#3a6e4a'); person(p,520,470,1.05,'#5e4a8a');
    txt(p,'KAPTEN + ISTRI',215,700,40,'#7df9ff');
    txt(p,'ANAK 2 THN + 7 AWAK',300,780,40,'#ff8fa3');
  } else { panel(p,300,500,520,660,'#101a38'); stars(p,f);
    txt(p,'CATATAN TERAKHIR',300,250,50,'#ff8fa3');
    txt(p,'25 NOV',300,430,96,'#ffe98a');
    txt(p,'DEKAT AZORES',300,590,52,'#7df9ff');
    txt(p,'LALU... SUNYI',300,760,48,'#ffffff'); }
};
const drawDitemukan = (f) => (p) => {
  if (f < 745) { panel(p,300,500,520,660,'#0a1428'); stars(p,f);
    txt(p,'9 HARI KEMUDIAN',300,215,52,'#ffe98a');
    ship(p,300,560+Math.sin(f*0.18)*14,1.2); waves(p,f,720);
    txt(p,'TANPA SATU PUN AWAK!',300,830,44,'#ff5c3a');
  } else { panel(p,300,500,520,660,'#10261c');
    barrel(p,150,420,1.0); barrel(p,300,420,1.0); barrel(p,450,420,1.0);
    txt(p,'KARGO UTUH',300,215,58,'#7df9ff');
    txt(p,'MAKANAN 6 BULAN',300,620,50,'#ffe98a');
    txt(p,'BARANG MASIH ADA',300,730,46,'#ff8fa3'); }
};
const drawSekoci = (f) => (p) => {
  if (f < 985) { panel(p,300,500,520,660,'#2a1a08');
    txt(p,'SEKOCI SATU-SATUNYA',300,240,44,'#ffe98a');
    boat(p,300,500,1.3);
    p.line([[150,400],[450,620]],'#ff3a3a',20,false);
    p.line([[450,400],[150,620]],'#ff3a3a',20,false);
    txt(p,'HILANG!',300,760,72,'#ff5c3a');
  } else { panel(p,300,500,520,660,'#101a38');
    txt(p,'TANPA TANDA',300,330,58,'#ffffff');
    txt(p,'KEKERASAN',300,430,58,'#ff8fa3');
    txt(p,'GIBRALTAR:',300,610,46,'#7df9ff');
    txt(p,'TAK ADA BUKTI JAHAT',300,710,44,'#ffe98a'); }
};
const drawTeori = (f) => (p) => {
  if (f < 1205) { panel(p,300,500,540,680,'#241408');
    barrel(p,200,560,1.35); barrel(p,400,560,1.35);
    for(let i=0;i<4;i++) p.arc(200+i*66,380-((f*2+i*22)%50),34,20,180,360,9,'#9fd8e8');
    txt(p,'TEORI',300,205,72,'#ffe98a');
    txt(p,'UAP ALKOHOL BOCOR',300,790,44,'#ff8fa3');
    txt(p,'KAPTEN PANIK MELEDAK?',300,855,38,'#ffffff');
  } else { panel(p,300,500,540,680,'#0a1428'); stars(p,f);
    ship(p,190,470,0.85); boat(p,445,640+Math.sin(f*0.3)*10,0.85);
    p.line([[300,600],[360,625]],'#ffffff',7,false);
    txt(p,'SEMUA NAIK SEKOCI',300,215,46,'#7df9ff');
    txt(p,'TALI PUTUS...',300,830,58,'#ff5c3a'); }
};
const drawDebat = (f) => (p) => { const bob=Math.sin(f*0.16)*14;
  panel(p,145,430+bob,230,330,'#4a2418'); txt(p,'PANIK?',145,360+bob,42,'#ffb46c');
  boat(p,145,520+bob,0.75);
  panel(p,455,430-bob,230,330,'#12365e'); txt(p,'DIPAKSA?',455,360-bob,38,'#7df9ff');
  txt(p,'?',455,540-bob,110,'#ff8fa3');
  txt(p,'VS',300,430,34,'#ffe98a'); };
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('mc-hook', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'berangkat': return [P('mc-berangkat', drawBerangkat(f), [-22.5, DECK + 0.05, 0.55], 1.50)];
    case 'penumpang': return [P('mc-penumpang', drawPenumpang(f), [-22.5, DECK + 0.02, 0.62], 1.40)];
    case 'ditemukan': return [P('mc-ditemukan', drawDitemukan(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'sekoci': return [P('mc-sekoci', drawSekoci(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'teori': return [P('mc-teori', drawTeori(f), [-22.6, DECK - 0.05, 0.20], 1.65)];
    case 'debat': return [P('mc-debat', drawDebat(f), [-22.6, DECK + 0.35, 0.48], 1.50)];
    default: return [];
  }
};
