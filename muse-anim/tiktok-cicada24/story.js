// TikTok Teori Gelap slot malam 24 Des 2026 — Cicada 3301
// VO Ardi terolah 55,40 dtk (Charon 429), 24fps. Hero tajam, DOF latar saja.
export const FPS = 24, TOTAL = 1330, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 98,   light: 'night' },
  { id: 'teleskop',a: 99,  b: 360,  light: 'night' },
  { id: 'ehman',  a: 361,  b: 570,  light: 'dusk' },
  { id: 'fakta',  a: 571,  b: 790,  light: 'ember' },
  { id: 'frekuensi',a: 791,b: 1080, light: 'dusk' },
  { id: 'teori',  a: 1081, b: 1235, light: 'ember' },
  { id: 'debat',  a: 1236, b: 1329, light: 'night' },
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
          { f: 98, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 41 } ],
  teleskop: [ { f: 99, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 360, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  frekuensi: [ { f: 791, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 1080, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  fakta: [ { f: 571, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 790, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  ehman: [ { f: 361, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 570, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  teori: [ { f: 1081, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1235, pos: [-14.5, 8.0, 0.6], look: [-20.0, 6.8, 0], fov: 44 },
           { f: 1160, pos: [-15.0, 7.9, 0.5], look: [-20.0, 6.8, 0], fov: 42 } ],
  debat: [ { f: 1236, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1329, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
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
    case 'teori': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }, [-21.5, DECK, -1.05]); break;
    case 'debat': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }, [-21.5, DECK, -0.74]); break;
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
  const x=55+((i*83)%490), y=300+((i*137)%380), r=5+((i+f/12)%3)*3;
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
  p.line([[gx,gy-20],[gx,gy+20]],col,7,false);
  if(i%3===0){ p.line([[gx,gy-18],[gx+18,gy-4]],col,6,false); p.line([[gx,gy-2],[gx+18,gy+12]],col,6,false); }
  else if(i%3===1){ p.line([[gx,gy-16],[gx+17,gy]],col,6,false); p.line([[gx+17,gy],[gx,gy+16]],col,6,false); }
  else { p.line([[gx,gy-18],[gx-16,gy-2]],col,6,false); p.line([[gx,gy+2],[gx+16,gy+18]],col,6,false); } } };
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

const cicada = (p,cx,cy,sc=1,col='#e8e2d0') => {
  // sayap
  p.ell(cx-95*sc,cy-40*sc,105*sc,42*sc,'#9fd8e8',8);
  p.ell(cx+95*sc,cy-40*sc,105*sc,42*sc,'#9fd8e8',8);
  p.ell(cx-80*sc,cy+55*sc,85*sc,34*sc,'#7fc4d8',8);
  p.ell(cx+80*sc,cy+55*sc,85*sc,34*sc,'#7fc4d8',8);
  // badan
  p.ell(cx,cy,62*sc,130*sc,col,11);
  p.ell(cx,cy-118*sc,58*sc,48*sc,'#3a2e22',10);
  p.dot(cx-30*sc,cy-128*sc,15*sc,'#ff5c3a');
  p.dot(cx+30*sc,cy-128*sc,15*sc,'#ff5c3a');
  for(let i=0;i<4;i++) p.arc(cx,cy-40*sc+i*48*sc,50*sc,26*sc,15,165,7,'#8a7a5c');
  // kaki + antena
  [[-1,-60],[-1,10],[-1,80],[1,-60],[1,10],[1,80]].forEach(([s,dy])=>{
    p.line([[cx+s*52*sc,cy+dy*sc],[cx+s*130*sc,cy+(dy+55)*sc]],'#3a2e22',11,false); });
  p.line([[cx-24*sc,cy-158*sc],[cx-72*sc,cy-215*sc]],'#3a2e22',8,false);
  p.line([[cx+24*sc,cy-158*sc],[cx+72*sc,cy-215*sc]],'#3a2e22',8,false);
};
const qr = (p,cx,cy,s=120) => {
  p.poly([[cx-s/2,cy-s/2],[cx+s/2,cy-s/2],[cx+s/2,cy+s/2],[cx-s/2,cy+s/2]],'#ffffff',8);
  const cells=[[0,0],[1,0],[3,0],[0,1],[2,1],[4,1],[1,2],[3,2],[0,3],[2,3],[4,3],[1,4],[3,4],[4,4],[0,4],[4,0]];
  cells.forEach(([i,j])=>{ const u=s/5;
    p.poly([[cx-s/2+i*u+3,cy-s/2+j*u+3],[cx-s/2+(i+1)*u-3,cy-s/2+j*u+3],[cx-s/2+(i+1)*u-3,cy-s/2+(j+1)*u-3],[cx-s/2+i*u+3,cy-s/2+(j+1)*u-3]],'#14141e',3); });
};
const phone = (p,cx,cy,sc=1) => {
  p.poly([[cx-70*sc,cy-140*sc],[cx+70*sc,cy-140*sc],[cx+70*sc,cy+140*sc],[cx-70*sc,cy+140*sc]],'#1c2436',10);
  p.poly([[cx-56*sc,cy-118*sc],[cx+56*sc,cy-118*sc],[cx+56*sc,cy+100*sc],[cx-56*sc,cy+100*sc]],'#0a2e3a',6);
  txt(p,'3301',cx,cy-40*sc,52*sc,'#7df9ff');
  txt(p,'?',cx,cy+45*sc,72*sc,'#ffe98a');
};
const drawHook = (f) => (p) => { panel(p,300,500,540,680,'#0a0a12'); stars(p,f);
  cicada(p,300,470+Math.sin(f*0.2)*12,1.05);
  txt(p,'3301',300,175,92,'#ff5c3a'); txt(p,'SIAPA DIA?!',300,845,64,'#ffe98a'); };
const drawTelescope = (f) => (p) => {
  if (f < 290) { panel(p,300,500,520,660,'#0a0a12'); stars(p,f);
    txt(p,'4 JAN 2012',300,215,58,'#ffe98a');
    txt(p,'"KAMI MENCARI',300,360,46,'#ffffff');
    txt(p,'ORANG CERDAS"',300,440,46,'#7df9ff');
    txt(p,'PESAN TERSEMBUNYI',300,590,40,'#ff8fa3');
    txt(p,'DI GAMBAR INI',300,660,40,'#ff8fa3');
    cicada(p,300,790,0.42);
  } else { panel(p,300,500,520,660,'#241432'); stars(p,f);
    cicada(p,300,440,0.95);
    txt(p,'TANDA TANGAN:',300,205,46,'#ffe98a');
    txt(p,'3301',300,790,96,'#ff5c3a'); }
};
const drawEhman = (f) => (p) => {
  if (f < 470) { panel(p,300,500,520,660,'#10261c');
    book(p,170,470,215,280); glyphs(p,100,405,12);
    phone(p,435,465,1.18);
    txt(p,'KODE BUKU',185,740,38,'#7df9ff');
    txt(p,'TELEPON',430,740,38,'#ffe98a');
    txt(p,'PETUNJUKNYA...',300,205,44,'#ff8fa3');
  } else { panel(p,300,500,520,660,'#241432'); stars(p,f);
    post(p,300,540,230,520); qr(p,300,420,150); cicada(p,300,640,0.5);
    txt(p,'POSTER QR',300,205,60,'#ffe98a');
    txt(p,'DI BERBAGAI NEGARA!',300,845,42,'#ff8fa3'); }
};
const drawFact = (f) => (p) => {
  if (f < 700) { panel(p,300,500,520,660,'#0a2e3a');
    p.poly([[90,235],[510,235],[510,300],[90,300]],'#1c2436',8);
    p.dot(125,268,13,'#ff5c3a'); p.dot(165,268,13,'#ffe98a'); p.dot(205,268,13,'#2ea86a');
    txt(p,'.onion',385,268,40,'#7df9ff');
    txt(p,'SITUS TERSEMBUNYI',300,375,39,'#ffffff');
    cicada(p,300,520,0.62);
    txt(p,'DITANYA SOAL:',300,685,40,'#ffe98a');
    txt(p,'KEBEBASAN + PRIVASI',300,760,36,'#ff8fa3');
  } else { panel(p,300,500,520,660,'#2a1a08');
    txt(p,'2013',175,430,84,'#ffe98a'); txt(p,'2014',425,430,84,'#7df9ff');
    txt(p,'BABAK BARU',300,255,58,'#ff8fa3');
    cicada(p,300,660,0.7);
    txt(p,'MUNCUL LAGI!',300,845,52,'#ffffff'); }
};
const drawFrequency = (f) => (p) => {
  if (f < 970) { panel(p,300,500,520,660,'#241432');
    book(p,300,500,380,430,'#3a2e5e'); glyphs(p,185,380,24,'#5e4a8a');
    txt(p,'LIBER PRIMUS',300,205,58,'#ffe98a');
    txt(p,'58 HALAMAN RUNE',300,800,44,'#7df9ff');
  } else { panel(p,300,500,520,660,'#101a38'); stars(p,f);
    txt(p,'2017',300,330,110,'#ffe98a');
    txt(p,'PESAN RESMI',300,530,58,'#ffffff');
    txt(p,'TERAKHIR',300,625,58,'#ff8fa3');
    txt(p,'LALU HILANG...',300,785,50,'#7df9ff'); }
};
const drawTheory = (f) => (p) => { panel(p,300,500,540,680,'#101a38');
  txt(p,'INTELIJEN?',160,320,42,'#ff8fa3');
  p.arc(165,530,88,88,0,360,14,'#e83a4f'); txt(p,'?',165,530,108,'#ffffff');
  txt(p,'PERKUMPULAN',450,295,36,'#7df9ff'); txt(p,'RAHASIA?',450,355,42,'#7df9ff');
  cicada(p,445,555,0.8);
  txt(p,'TEORI',300,205,72,'#ffe98a');
  txt(p,'BELUM TERBUKTI',300,800,44,'#ffffff'); };
const drawDebate = (f) => (p) => { const bob=Math.sin(f*0.16)*12;
  panel(p,150,500+bob,260,500,'#4a2418'); txt(p,'INTEL?',150,330+bob,52,'#ffb46c');
  txt(p,'?',150,560+bob,170,'#ff8fa3');
  panel(p,450,500-bob,260,500,'#12365e'); txt(p,'RAHASIA?',450,330-bob,46,'#7df9ff');
  cicada(p,450,540-bob,0.72);
  txt(p,'VS',300,500,44,'#ffe98a'); };
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('cicada-hook', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'teleskop': return [P('cicada-pesan', drawTelescope(f), [-22.5, DECK + 0.05, 0.55], 1.50)];
    case 'frekuensi': return [P('cicada-liber', drawFrequency(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'fakta': return [P('cicada-situs', drawFact(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'ehman': return [P('cicada-poster', drawEhman(f), [-22.5, DECK + 0.02, 0.62], 1.40)];
    case 'teori': return [P('cicada-teori', drawTheory(f), [-22.6, DECK - 0.05, 0.20], 1.65)];
    case 'debat': return [P('cicada-debat', drawDebate(f), [-22.6, DECK + 0.35, 0.48], 1.50)];
    default: return [];
  }
};
