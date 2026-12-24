// TikTok Teori Gelap slot malam 23 Des 2026 — Dyatlov Pass tenda disobek dari dalam
// VO Charon terolah 64,02 dtk + ekor musik 0,9, 24fps. Hero tajam, DOF latar saja.
export const FPS = 24, TOTAL = 1558, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 166,  light: 'night' },
  { id: 'teleskop',a: 167, b: 381,  light: 'night' },
  { id: 'frekuensi',a: 382,b: 512,  light: 'dusk' },
  { id: 'ehman',  a: 513,  b: 700,  light: 'dusk' },
  { id: 'fakta',  a: 701,  b: 1137, light: 'ember' },
  { id: 'teori',  a: 1138, b: 1434, light: 'ember' },
  { id: 'debat',  a: 1435, b: 1557, light: 'night' },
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
const HERO = [-21.5, DECK, -0.68]; // hero kanan, prop kiri: berlawanan, tanpa overlap
// Layout hasil3->revisi: prop BESAR kiri (~55% lebar frame), hero kanan,
// friend hanya teori/debat di kanan belakang. Divalidasi validasi-prop.py
// (model kalibrasi hasil3): prop utuh, tanpa overlap bbox hero/friend.
const CAMS = {
  hook: [ { f: 0, pos: [-17.5, 7.6, 0.25], look: [-21.5, 7.3, -0.05], fov: 42 },
          { f: 166, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 41 } ],
  teleskop: [ { f: 167, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 381, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  frekuensi: [ { f: 382, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 512, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  fakta: [ { f: 701, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 1137, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  ehman: [ { f: 513, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 700, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  teori: [ { f: 1138, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1384, pos: [-15.0, 7.9, 0.5], look: [-20.0, 6.8, 0], fov: 42 },
           { f: 1434, pos: [-14.5, 8.0, 0.6], look: [-20.0, 6.8, 0], fov: 44 } ],
  debat: [ { f: 1435, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1557, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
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
  const friend = (o, pos = [-20.3, DECK, -1.05]) => out.push(R(T, 'civC', { seed: 32, blink: blinkAt(f, 32), ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }, [-21.5, DECK, -0.62]); break;
    case 'teleskop': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'frekuensi': hero({ expr: 'stubborn', L: 'point', R: 'hip', look: -0.2 }); break;
    case 'fakta': hero({ expr: 'neutral', L: 'reach', R: 'point', look: 0.4, headTilt: 5 }); break;
    case 'ehman': { const s = q(smooth(ramp(f, 580, 660)), 2); hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, tilt: q(-3 * s, 1), headTilt: q(6 * Math.sin(f * 0.35), 1) }); break; }
    case 'teori': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }, [-21.5, DECK, -1.05]); friend({ expr: 'neutral', L: 'point', facing: 1, look: 0.4 }, [-22.6, DECK, -1.58]); break;
    case 'debat': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }, [-21.5, DECK, -0.74]); friend({ expr: 'squint', L: 'wave', R: 'point', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.3)) * 0.015, 3) }, [-22.4, DECK, -1.34]); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// Relevant billboard props drawn in the kit Pen space (600x1000). The fixed
// village world stays only as backdrop; every beat gets a large readable prop
// that matches the narration, animated by frame bucket.
const txt = (p, t, x, y, size, col = '#ffffff', align = 'center') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const panel = (p, x, y, w, h, fill = '#101a38') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
const stars = (p, f) => { for (let i=0;i<18;i++) {
  const x=55+((i*83)%490), y=90+((i*137)%520), r=5+((i+f/12)%3)*3;
  p.dot(x,y,r, i%3 ? '#ffffff' : '#ffe98a'); } };
const signalArcs = (p, f, cx=300, cy=430) => {
  stars(p,f); p.dot(cx,cy,34,'#ffe98a');
  for (let i=0;i<4;i++){ const r=85+i*62+((f*3)%18);
    p.arc(cx,cy,r,r*0.72,-155,-25,17,['#7df9ff','#39d5ff','#ffe98a','#ff5c7a'][i]); }
  p.line([[cx,cy+45],[205,760]],'#7df9ff',16); p.line([[cx,cy+45],[395,760]],'#7df9ff',16);
};
const book = (p,cx,cy,w,h,cover='#5a2e1e') => {
  p.poly([[cx-w/2,cy-h/2],[cx,cy-h/2+26],[cx,cy+h/2],[cx-w/2,cy+h/2-26]],cover,14);
  p.poly([[cx+w/2,cy-h/2],[cx,cy-h/2+26],[cx,cy+h/2],[cx+w/2,cy+h/2-26]],'#6e3a24',14);
  p.poly([[cx-w/2+26,cy-h/2+30],[cx-14,cy-h/2+50],[cx-14,cy+h/2-34],[cx-w/2+26,cy+h/2-54]],'#fff3d6',8);
  p.poly([[cx+w/2-26,cy-h/2+30],[cx+14,cy-h/2+50],[cx+14,cy+h/2-34],[cx+w/2-26,cy+h/2-54]],'#ffedc4',8);
};
const glyphs = (p,x,y,n,col='#5a4632') => { for(let i=0;i<n;i++){
  const gx=x+(i%6)*44, gy=y+Math.floor(i/6)*52;
  p.arc(gx,gy,15,19,0,300,7,col); p.line([[gx+12,gy-16],[gx+20,gy+14]],col,6,false); } };
const snow = (p, f) => { for (let i=0;i<26;i++) {
  const x=40+((i*97+f*3)%520), y=60+((i*61+f*7)%760);
  p.dot(x,y,4+(i%3)*2,'#ffffff'); } };
const tent = (p,cx,cy,w,h,cut=0) => {
  p.poly([[cx-w/2,cy+h/2],[cx,cy-h/2],[cx+w/2,cy+h/2]],'#c8552e',14);
  p.poly([[cx-w/2,cy+h/2],[cx,cy-h/2],[cx,cy+h/2]],'#e06a35',10);
  p.poly([[cx-38,cy+h/2],[cx,cy-h/2+90],[cx+38,cy+h/2]],'#2a1408',8);
  if (cut) { p.line([[cx-10,cy-h/2+120],[cx+55,cy+40],[cx+20,cy+h/2-30]],'#160f24',15,false);
    p.line([[cx+55,cy+40],[cx+120,cy+95]],'#160f24',12,false); }
  p.poly([[cx-w/2-30,cy+h/2+18],[cx+w/2+30,cy+h/2+18],[cx+w/2+60,cy+h/2+52],[cx-w/2-60,cy+h/2+52]],'#eaf4ff',8);
};
const drawHook = (f) => (p) => { panel(p,300,500,540,700,'#101a38'); snow(p,f);
  tent(p,300,560,460,420,1);
  txt(p,'-25°C!',300,175,92,'#7df9ff'); txt(p,'DISOBEK DARI DALAM',300,818,46,'#ff8fa3'); };
const drawTelescope = (f) => (p) => { panel(p,300,500,520,660,'#141c3a'); snow(p,f);
  p.poly([[70,720],[230,330],[390,720]],'#dfeeff',12);
  p.poly([[250,720],[420,400],[540,720]],'#bcd6f2',12);
  tent(p,300,660,250,170,0);
  for (let i=0;i<9;i++){ const x=120+i*45, y=790+Math.sin(f*0.2+i)*4;
    p.dot(x,y-38,13,'#f5c9a0'); p.line([[x,y-25],[x,y+18]],'#ffe98a',11,false); }
  txt(p,'9 PENDAKI',300,200,74,'#ffe98a'); txt(p,'URAL • 1959',300,285,54,'#7df9ff'); };
const drawFrequency = (f) => (p) => { panel(p,300,500,520,660,'#10261c'); snow(p,f);
  tent(p,300,540,430,380,1);
  txt(p,'26 HARI KEMUDIAN',300,205,44,'#ffe98a'); txt(p,'TENDA KOSONG',300,825,62,'#ff8fa3'); };
const drawEhman = (f) => (p) => { panel(p,300,500,520,660,'#101a38');
  for (let i=0;i<7;i++){ const x=130+i*58, y=300+i*62;
    p.ell(x,y,26,40,'#eaf4ff',9); p.ell(x+30,y+22,26,40,'#cfe4fa',9); }
  for (let i=0;i<4;i++){ const x=420+i*38;
    p.poly([[x,760],[x+22,560],[x+44,760]],'#1e5c3a',8); }
  txt(p,'SEPATU TERTINGGAL',300,195,40,'#ffe98a'); txt(p,'JEJAK KE HUTAN',300,818,48,'#7df9ff'); };
const drawFact = (f) => (p) => { panel(p,300,500,520,660,'#2a1a08');
  const slide = Math.min(1, Math.max(0,(f-760)/260));
  p.poly([[80,700],[520,300],[520,700]],'#8fb6d9',12);
  p.poly([[80,700],[520,300],[520,420],[200,700]],'#eaf4ff',10);
  const sx=300+slide*70, sy=470+slide*64;
  p.poly([[sx-150,sy+40],[sx+60,sy-90],[sx+150,sy-20],[sx-40,sy+110]],'#ffffff',12);
  p.line([[sx-150,sy+40],[sx+60,sy-90]],'#7df9ff',10,false);
  tent(p,215,690,230,150,1);
  if (f<920){ txt(p,'FAKTA 2020',300,195,68,'#ffe98a'); txt(p,'LONGSORAN SALJU',300,818,50,'#ffffff'); }
  else { txt(p,'MODEL 2021',300,195,68,'#ffe98a'); txt(p,'LEPAS 7-13 JAM',300,818,52,'#7df9ff'); } };
const drawTheory = (f) => (p) => { panel(p,300,500,540,680,'#101a38'); snow(p,f);
  tent(p,205,620,270,220,1);
  for (let i=0;i<4;i++){ const y=330+i*78, off=Math.sin(f*0.25+i)*18;
    p.arc(360+off,y,120,42,-160,20,15,['#7df9ff','#39d5ff','#ffe98a','#ff8fa3'][i]); }
  txt(p,'ANGIN KATABATIK?',300,215,52,'#7df9ff'); txt(p,'TEORI',300,818,60,'#ffe98a'); };
const drawDebate = (f) => (p) => { const bob=Math.sin(f*0.16)*14;
  panel(p,145,430+bob,230,330,'#12365e'); txt(p,'LONGSORAN?',145,360+bob,32,'#7df9ff');
  p.poly([[60,580+bob],[145,440+bob],[230,580+bob]],'#eaf4ff',9);
  panel(p,455,430-bob,230,330,'#4a2418'); txt(p,'MISTERI?',455,360-bob,44,'#ffb46c');
  txt(p,'?',455,520-bob,130,'#ff8fa3');
  txt(p,'VS',300,430,44,'#ffe98a'); };
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  // Sprite FX: anchor bawah-tengah di pos, lebar dunia ~2*s, tinggi ~10*s/3.
  // Versi lama (y=DECK+2, s=1.85-2.15) menaruh hampir seluruh prop di atas
  // frame. Parameter di bawah lolos validasi-prop.py di semua frame.
  switch (S.id) {
    case 'hook': return [P('dyatlov-hook', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'teleskop': return [P('dyatlov-book', drawTelescope(f), [-22.5, DECK + 0.05, 0.55], 1.50)];
    case 'frekuensi': return [P('dyatlov-plant', drawFrequency(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'ehman': return [P('dyatlov-zodiac', drawEhman(f), [-22.5, DECK + 0.02, 0.62], 1.40)];
    case 'fakta': return [P('dyatlov-coins', drawFact(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'teori': return [P('dyatlov-theory', drawTheory(f), [-22.6, DECK - 0.05, 0.20], 1.65)];
    case 'debat': return [P('dyatlov-debate', drawDebate(f), [-22.6, DECK + 0.35, 0.48], 1.50)];
    default: return [];
  }
};
