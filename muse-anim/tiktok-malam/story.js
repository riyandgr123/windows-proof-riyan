// TikTok Teori Gelap slot siang 24 Des 2026 — D.B. Cooper
// VO Ardi terolah 59,88 dtk (Charon 429), 24fps. Hero tajam, DOF latar saja.
export const FPS = 24, TOTAL = 1437, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 85,   light: 'night' },
  { id: 'teleskop',a: 86,  b: 434,  light: 'night' },
  { id: 'ehman',  a: 435,  b: 719,  light: 'dusk' },
  { id: 'fakta',  a: 720,  b: 847,  light: 'ember' },
  { id: 'frekuensi',a: 848,b: 1231, light: 'dusk' },
  { id: 'teori',  a: 1232, b: 1351, light: 'ember' },
  { id: 'debat',  a: 1352, b: 1436, light: 'night' },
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
          { f: 85, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 41 } ],
  teleskop: [ { f: 86, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 434, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  frekuensi: [ { f: 848, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 1231, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  fakta: [ { f: 720, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 847, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  ehman: [ { f: 435, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 719, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  teori: [ { f: 1232, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1351, pos: [-14.5, 8.0, 0.6], look: [-20.0, 6.8, 0], fov: 44 },
           { f: 1300, pos: [-15.0, 7.9, 0.5], look: [-20.0, 6.8, 0], fov: 42 } ],
  debat: [ { f: 1352, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1436, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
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
    case 'ehman': { const s = q(smooth(ramp(f, 560, 660)), 2); hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, tilt: q(-3 * s, 1), headTilt: q(6 * Math.sin(f * 0.35), 1) }); break; }
    case 'teori': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }, [-21.5, DECK, -1.05]); friend({ expr: 'neutral', L: 'point', facing: 1, look: 0.4 }, [-23.1, DECK, -1.75]); break;
    case 'debat': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }, [-21.5, DECK, -0.74]); friend({ expr: 'squint', L: 'wave', R: 'point', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.3)) * 0.015, 3) }, [-23.0, DECK, -1.60]); break;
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
const post = (p,cx,cy,w,h) => {
  p.poly([[cx-w/2,cy-h/2],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx-w/2,cy+h/2]],'#6e4a2a',14);
  p.line([[cx-w/4,cy-h/2+10],[cx-w/4,cy+h/2-10]],'#4a2e18',8,false);
  p.line([[cx+w/4,cy-h/2+10],[cx+w/4,cy+h/2-10]],'#4a2e18',8,false);
};
const house = (p,cx,cy,w,h,roof='#8a3a2a') => {
  p.poly([[cx-w/2,cy],[cx+w/2,cy],[cx+w/2,cy+h],[cx-w/2,cy+h]],'#e8d8b0',10);
  p.poly([[cx-w/2-18,cy],[cx,cy-h*0.62],[cx+w/2+18,cy]],roof,10);
  p.poly([[cx-22,cy+h-78],[cx+22,cy+h-78],[cx+22,cy+h],[cx-22,cy+h]],'#4a2e18',6);
};
const ship = (p,cx,cy,sc=1) => {
  p.poly([[cx-150*sc,cy],[cx+150*sc,cy],[cx+105*sc,cy+70*sc],[cx-105*sc,cy+70*sc]],'#5a3a22',10);
  p.line([[cx,cy],[cx,cy-240*sc]],'#3a2412',14,false);
  p.poly([[cx+8*sc,cy-235*sc],[cx+8*sc,cy-30*sc],[cx+120*sc,cy-30*sc]],'#fff3d6',9);
  p.poly([[cx-8*sc,cy-215*sc],[cx-8*sc,cy-40*sc],[cx-105*sc,cy-40*sc]],'#f0e0bc',9);
};
const waves = (p,f,y=800) => { for(let i=0;i<5;i++){
  p.arc(90+i*105,y+((f+i*7)%14),52,20,180,360,10,'#39d5ff'); } };

const plane = (p,cx,cy,sc=1) => {
  p.ell(cx,cy,215*sc,52*sc,'#dfe8f2',11);
  p.poly([[cx-215*sc,cy-8*sc],[cx-270*sc,cy-105*sc],[cx-205*sc,cy-108*sc],[cx-150*sc,cy-30*sc]],'#3a6ea8',9);
  p.poly([[cx-30*sc,cy+28*sc],[cx+55*sc,cy+118*sc],[cx+115*sc,cy+112*sc],[cx+45*sc,cy+22*sc]],'#3a6ea8',9);
  for(let i=0;i<6;i++) p.dot(cx-120*sc+i*48*sc,cy-14*sc,11*sc,'#20304a');
  p.poly([[cx-205*sc,cy+42*sc],[cx-150*sc,cy+42*sc],[cx-175*sc,cy+118*sc],[cx-230*sc,cy+118*sc]],'#8a97a8',8);
};
const chute = (p,cx,cy,sc=1,col='#ff8fa3') => {
  p.arc(cx,cy,95*sc,62*sc,180,360,20*sc,col);
  p.line([[cx-88*sc,cy],[cx,cy+95*sc]],'#ffffff',7,false);
  p.line([[cx+88*sc,cy],[cx,cy+95*sc]],'#ffffff',7,false);
  p.line([[cx,cy-58*sc],[cx,cy+95*sc]],'#ffffff',6,false);
  p.dot(cx,cy+112*sc,17*sc,'#f5c9a0');
  p.line([[cx,cy+128*sc],[cx,cy+185*sc]],'#23232e',15,false);
  p.line([[cx,cy+185*sc],[cx-34*sc,cy+235*sc]],'#23232e',12,false);
  p.line([[cx,cy+185*sc],[cx+36*sc,cy+228*sc]],'#23232e',12,false);
};
const moneyBag = (p,cx,cy,sc=1) => {
  p.ell(cx,cy+40*sc,92*sc,105*sc,'#2ea86a',11);
  p.poly([[cx-34*sc,cy-78*sc],[cx+34*sc,cy-78*sc],[cx+18*sc,cy-28*sc],[cx-18*sc,cy-28*sc]],'#1e7a4a',9);
  txt(p,'$',cx,cy+45*sc,105*sc,'#ffe98a');
};
const trees = (p,y=830) => { for(let i=0;i<6;i++){ const x=85+i*88;
  p.poly([[x-42,y],[x+42,y],[x,y-150]],'#14532e',9);
  p.poly([[x-30,y-80],[x+30,y-80],[x,y-205]],'#1e7a4a',8); } };
const rain = (p,f) => { for(let i=0;i<9;i++){ const x=70+((i*71+f*5)%470);
  p.line([[x,230+((i*53+f*7)%300)],[x-30,330+((i*53+f*7)%300)]],'#7df9ff',9,false); } };
const drawHook = (f) => (p) => { panel(p,300,500,540,680,'#101a38'); stars(p,f);
  plane(p,300,330,0.95); chute(p,300,520+Math.sin(f*0.2)*14,0.95);
  txt(p,'LOMPAT...',300,160,74,'#ff8fa3'); txt(p,'LALU HILANG!',300,855,62,'#ffe98a'); };
const drawTelescope = (f) => (p) => {
  if (f < 264) { panel(p,300,500,520,660,'#101a38'); stars(p,f);
    plane(p,300,520,1.05);
    txt(p,'24 NOV 1971',300,200,64,'#ffe98a'); txt(p,'PESAWAT DIBAJAK',300,800,52,'#ff8fa3');
  } else { panel(p,300,500,520,660,'#241432'); stars(p,f);
    moneyBag(p,175,520,1.0); chute(p,425,470,0.85,'#39d5ff');
    txt(p,'TUNTUTAN:',300,200,60,'#ffe98a');
    txt(p,'$200.000',175,790,52,'#7df9ff'); txt(p,'4 PARASUT',425,790,46,'#ffffff'); }
};
const drawEhman = (f) => (p) => { panel(p,300,500,520,660,'#101a38'); stars(p,f); rain(p,f);
  plane(p,300,320,0.9); chute(p,300,540+Math.sin(f*0.18)*16,0.9);
  trees(p,850);
  txt(p,'TANGGA BELAKANG',300,185,50,'#7df9ff'); txt(p,'HUTAN GELAP!',300,855,58,'#ff8fa3'); };
const drawFact = (f) => (p) => { panel(p,300,500,520,660,'#2a1a08'); trees(p,840);
  txt(p,'FBI MENCARI...',300,205,58,'#ffe98a');
  const labels=['TUBUH','PARASUT','UANG'];
  labels.forEach((t,i)=>{ const x=130+i*170;
    p.arc(x,470,62,62,0,360,12,'#e83a4f'); p.line([[x-44,514],[x+44,426]],'#e83a4f',13,false);
    txt(p,'?',x,470,64,'#ffffff'); txt(p,t,x,600,36,'#ff8fa3'); });
  txt(p,'TIDAK ADA!',300,760,68,'#ff8fa3'); };
const drawFrequency = (f) => (p) => {
  if (f < 1116) { panel(p,300,500,520,660,'#10261c'); stars(p,f);
    waves(p,f,760); waves(p,f+7,830);
    moneyBag(p,300,500,1.05);
    txt(p,'1980: $5.800',300,205,62,'#ffe98a');
    txt(p,'SUNGAI COLUMBIA',300,640,46,'#7df9ff');
  } else { panel(p,300,500,520,660,'#241432'); stars(p,f);
    txt(p,'2016',300,330,110,'#ffe98a');
    txt(p,'FBI MENUTUP',300,540,60,'#ffffff');
    txt(p,'PENYELIDIKAN',300,640,56,'#ff8fa3');
    txt(p,'IDENTITAS?',300,800,56,'#7df9ff'); }
};
const drawTheory = (f) => (p) => { panel(p,300,500,540,680,'#101a38');
  p.poly([[95,700],[235,700],[235,520],[165,450],[95,520]],'#8a97a8',10);
  txt(p,'RIP?',165,600,44,'#20304a'); txt(p,'TEWAS?',165,770,40,'#ff8fa3');
  chute(p,445,480,0.8,'#39d5ff'); txt(p,'SELAMAT?',445,770,40,'#7df9ff');
  txt(p,'TEORI',300,215,72,'#ffe98a'); };
const drawDebate = (f) => (p) => { const bob=Math.sin(f*0.16)*14;
  panel(p,145,430+bob,230,330,'#4a2418'); txt(p,'MATI?',145,360+bob,40,'#ffb46c');
  txt(p,'?',145,540+bob,110,'#ff8fa3');
  panel(p,455,430-bob,230,330,'#12365e'); txt(p,'LOLOS?',455,360-bob,40,'#7df9ff');
  chute(p,455,500-bob,0.55,'#39d5ff');
  txt(p,'VS',300,430,44,'#ffe98a'); };
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  // Sprite FX: anchor bawah-tengah di pos, lebar dunia ~2*s, tinggi ~10*s/3.
  // Versi lama (y=DECK+2, s=1.85-2.15) menaruh hampir seluruh prop di atas
  // frame. Parameter di bawah lolos validasi-prop.py di semua frame.
  switch (S.id) {
    case 'hook': return [P('cooper-hook', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'teleskop': return [P('cooper-koloni', drawTelescope(f), [-22.5, DECK + 0.05, 0.55], 1.50)];
    case 'frekuensi': return [P('cooper-selatan', drawFrequency(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'ehman': return [P('cooper-kosong', drawEhman(f), [-22.5, DECK + 0.02, 0.62], 1.40)];
    case 'fakta': return [P('cooper-ukiran', drawFact(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'teori': return [P('cooper-teori', drawTheory(f), [-22.6, DECK - 0.05, 0.20], 1.65)];
    case 'debat': return [P('cooper-debat', drawDebate(f), [-22.6, DECK + 0.35, 0.48], 1.50)];
    default: return [];
  }
};
