// TikTok Teori Gelap slot siang 23 Des 2026 — Naskah Voynich 600 tahun tak terbaca
// VO Ardi terolah 62,52 dtk (Charon 429), 24fps. Hero tajam, DOF latar saja.
export const FPS = 24, TOTAL = 1523, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 121,  light: 'night' },
  { id: 'teleskop',a: 122, b: 378,  light: 'night' },
  { id: 'frekuensi',a: 379,b: 600,  light: 'dusk' },
  { id: 'ehman',  a: 601,  b: 894,  light: 'dusk' },
  { id: 'fakta',  a: 895,  b: 1155, light: 'ember' },
  { id: 'teori',  a: 1156, b: 1393, light: 'ember' },
  { id: 'debat',  a: 1394, b: 1522, light: 'night' },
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
          { f: 121, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 41 } ],
  teleskop: [ { f: 122, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 378, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  frekuensi: [ { f: 379, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 600, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  fakta: [ { f: 895, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 1155, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  ehman: [ { f: 601, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 894, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  teori: [ { f: 1156, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1393, pos: [-14.5, 8.0, 0.6], look: [-20.0, 6.8, 0], fov: 44 },
           { f: 1343, pos: [-15.0, 7.9, 0.5], look: [-20.0, 6.8, 0], fov: 42 } ],
  debat: [ { f: 1394, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1522, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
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
    case 'ehman': { const s = q(smooth(ramp(f, 700, 800)), 2); hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, tilt: q(-3 * s, 1), headTilt: q(6 * Math.sin(f * 0.35), 1) }); break; }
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
const drawHook = (f) => (p) => { stars(p,f); book(p,300,520,470,560); glyphs(p,150,380,18);
  txt(p,'600 TAHUN!',300,150,88,'#ffe98a'); txt(p,'?',300,640,130,'#e83a4f'); };
const drawTelescope = (f) => (p) => { panel(p,300,500,520,660,'#241432'); book(p,300,470,420,480);
  glyphs(p,175,330,18); txt(p,'VOYNICH',300,185,80,'#ffe98a'); txt(p,'240 HALAMAN',300,800,58,'#7df9ff'); };
const drawFrequency = (f) => (p) => { panel(p,300,500,520,660,'#10261c');
  const sway=Math.sin(f*0.08)*16;
  p.line([[300,760],[300+sway,430]],'#39ff9a',20);
  for(let i=0;i<6;i++){ const y=680-i*52, s=i%2?1:-1;
    p.ell(300+sway*(680-y)/330+s*95,y,88,34,i%2?'#2ea86a':'#7dd87d',10);
    p.line([[300+sway*(680-y)/330,y],[300+sway*(680-y)/330+s*80,y-12]],'#39ff9a',10,false); }
  p.ell(300+sway,360,66,66,'#ff8fa3',12); p.dot(300+sway,360,24,'#ffe98a');
  for(let i=0;i<5;i++) p.line([[300,760],[205+i*48,855]],'#c9a86a',11,false);
  txt(p,'TANAMAN APA?',300,200,62,'#ffe98a'); };
const drawEhman = (f) => (p) => { panel(p,300,500,520,660,'#101a38'); stars(p,f);
  p.ell(300,490,205,205,null,14); p.arc(300,490,205,205,0,360,13,'#ffe98a');
  p.arc(300,490,140,140,0,360,9,'#7df9ff');
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2+f*0.004;
    p.line([[300+Math.cos(a)*140,490+Math.sin(a)*140],[300+Math.cos(a)*205,490+Math.sin(a)*205]],'#ffe98a',8,false);
    p.dot(300+Math.cos(a+0.26)*172,490+Math.sin(a+0.26)*172,13,'#ffffff'); }
  p.dot(300,490,52,'#ffd166'); p.arc(395,360,42,42,40,320,13,'#e8f2ff');
  txt(p,'ZODIAK',300,185,72,'#7df9ff'); txt(p,'TERKUNCI',300,800,60,'#ff8fa3'); };
const drawFact = (f) => (p) => { panel(p,300,500,520,660,'#2a1a08');
  for(let i=0;i<7;i++){ const x=140+(i%4)*105, y=560+Math.floor(i/4)*110+Math.sin(f*0.1+i)*6;
    p.ell(x,y,52,52,'#ffd166',11); p.ell(x,y,34,34,'#f4a825',7); }
  txt(p,'600 DUKAT',300,240,78,'#ffe98a'); txt(p,'EMAS',300,330,56,'#ffffff');
  txt(p,'KODE: GAGAL',300,845,58,'#ff8fa3'); };
const drawTheory = (f) => (p) => { panel(p,300,500,540,680,'#101a38');
  book(p,160,470,230,300,'#24365e'); glyphs(p,95,390,6,'#33415e');
  txt(p,'SANDI?',160,690,46,'#7df9ff');
  p.ell(445,430,95,120,'#ffb46c',12); p.dot(410,400,15,'#160f24'); p.dot(480,400,15,'#160f24');
  p.arc(445,480,55,34,15,165,11,'#160f24');
  txt(p,'HOAKS?',445,690,46,'#ffb46c'); txt(p,'TEORI',300,215,72,'#ffe98a'); };
const drawDebate = (f) => (p) => { const bob=Math.sin(f*0.16)*14;
  panel(p,145,430+bob,230,330,'#12365e'); txt(p,'ILMU?',145,380+bob,52,'#7df9ff');
  book(p,145,520+bob,170,190,'#24365e');
  panel(p,455,430-bob,230,330,'#4a2418'); txt(p,'TIPUAN?',455,380-bob,44,'#ffb46c');
  p.ell(455,520-bob,62,78,'#ffb46c',11); p.dot(433,500-bob,11,'#160f24'); p.dot(477,500-bob,11,'#160f24');
  txt(p,'VS',300,430,44,'#ffe98a'); };
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  // Sprite FX: anchor bawah-tengah di pos, lebar dunia ~2*s, tinggi ~10*s/3.
  // Versi lama (y=DECK+2, s=1.85-2.15) menaruh hampir seluruh prop di atas
  // frame. Parameter di bawah lolos validasi-prop.py di semua frame.
  switch (S.id) {
    case 'hook': return [P('voynich-hook', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'teleskop': return [P('voynich-book', drawTelescope(f), [-22.5, DECK + 0.05, 0.55], 1.50)];
    case 'frekuensi': return [P('voynich-plant', drawFrequency(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'ehman': return [P('voynich-zodiac', drawEhman(f), [-22.5, DECK + 0.02, 0.62], 1.40)];
    case 'fakta': return [P('voynich-coins', drawFact(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'teori': return [P('voynich-theory', drawTheory(f), [-22.6, DECK - 0.05, 0.20], 1.65)];
    case 'debat': return [P('voynich-debate', drawDebate(f), [-22.6, DECK + 0.35, 0.48], 1.50)];
    default: return [];
  }
};
