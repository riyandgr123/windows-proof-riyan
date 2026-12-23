// TikTok Teori Gelap slot pagi 23 Des 2026 — Sinyal Wow!: muncul sekali, hilang selamanya
// Custom story for riyenz30/muse-ai-animation-skill stickman kit engine.
// Timed to VO final 57.35 s + tail at 24 fps. Hero sharp focus; DOF background only.
export const FPS = 24, TOTAL = 1397, DECK = 6;
export const SHOTS = [
  { id: 'hook',   a: 0,    b: 114,  light: 'night' },
  { id: 'teleskop',a: 115, b: 333,  light: 'night' },
  { id: 'frekuensi',a: 334,b: 647,  light: 'dusk' },
  { id: 'ehman',  a: 648,  b: 868,  light: 'dusk' },
  { id: 'fakta',  a: 869,  b: 1051, light: 'ember' },
  { id: 'teori',  a: 1052, b: 1273, light: 'ember' },
  { id: 'debat',  a: 1274, b: 1396, light: 'night' },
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
const HERO = [-21.5, DECK, 0];
// Kamera + prop divalidasi proyeksi per frame (validasi-prop.py): bbox konten
// prop |NDC x|<=0.85, NDC y -0.21..0.62 di semua frame, aman dari crop/caption.
const CAMS = {
  hook: [ { f: 0, pos: [-17.8, 7.6, 1.2], look: [-21.5, 7.3, 0], fov: 40 },
          { f: 114, pos: [-18.2, 7.6, 1.1], look: [-21.5, 7.25, 0], fov: 39 } ],
  teleskop: [ { f: 115, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 44 },
             { f: 363, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  frekuensi: [ { f: 334, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 767, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: -1 } ],
  fakta: [ { f: 869, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 968, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 } ],
  ehman: [ { f: 648, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 44 },
           { f: 1124, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 42, roll: 1 } ],
  teori: [ { f: 1052, pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 },
           { f: 1240, pos: [-14.5, 8.0, 2.0], look: [-20.0, 6.8, 0], fov: 44 },
           { f: 1343, pos: [-15.0, 7.9, 1.8], look: [-20.0, 6.8, 0], fov: 42 } ],
  debat: [ { f: 1274, pos: [-13.6, 7.75, 0.2], look: [-20.5, 7.0, 0], fov: 40 },
           { f: 1552, pos: [-14.6, 7.7, 0.2], look: [-20.5, 7.1, 0], fov: 37 } ],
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
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }); friend({ expr: 'shock', facing: 1, look: 0.6 }); break;
    case 'teleskop': hero({ expr: 'squint', L: 'temple', R: 'point', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); friend({ expr: 'neutral', facing: 1, look: 0.6 }); break;
    case 'frekuensi': hero({ expr: 'stubborn', L: 'point', R: 'hip', look: -0.2 }); friend({ expr: 'shock', L: 'cheek', R: 'cheek', facing: 1, look: 0.5 }); break;
    case 'fakta': hero({ expr: 'neutral', L: 'reach', R: 'point', look: 0.4, headTilt: 5 }); friend({ expr: 'squint', L: 'point', facing: 1, look: 0.5 }); break;
    case 'ehman': { const s = q(smooth(ramp(f, 760, 840)), 2); hero({ expr: 'shock', L: 'cheek', R: 'reach', look: 0.5, tilt: q(-3 * s, 1), headTilt: q(6 * Math.sin(f * 0.35), 1) }); friend({ expr: 'shock', L: 'belly', R: 'belly', facing: 1 }); break; }
    case 'teori': hero({ expr: 'squint', L: 'reach', R: 'hang', look: -0.4, headTilt: 6 }); friend({ expr: 'neutral', L: 'point', facing: 1, look: 0.4 }); break;
    case 'debat': hero({ expr: 'stubborn', L: 'point', R: 'wave', look: 0.2 }); friend({ expr: 'squint', L: 'wave', R: 'point', facing: 1, look: 0.4, bob: q(Math.abs(Math.sin(f * 0.3)) * 0.015, 3) }); break;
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
const drawHook = (f) => (p) => { signalArcs(p,f); txt(p,'SEKALI!',300,150,92,'#ffe98a'); };
const drawTelescope = (f) => (p) => {
  stars(p,f);
  // Big Ear: huge flat reflector wall + feed horns, signal beam from Sagittarius.
  p.poly([[95,300],[505,235],[505,690],[95,755]],'#dfe8f5',16);
  for(let i=0;i<6;i++) p.line([[95,375+i*62],[505,310+i*62]],'#8fa8c8',8,false);
  for(let i=0;i<5;i++) p.line([[175+i*72,282-i*10],[175+i*72,737-i*10]],'#8fa8c8',8,false);
  p.poly([[245,760],[355,760],[325,690],[275,690]],'#33415e',12);
  p.line([[470,90],[330,430]],'#ffe98a',20); p.line([[520,150],[350,455]],'#7df9ff',12);
  p.dot(475,85,28,'#ffe98a'); txt(p,'BIG EAR',300,160,84,'#7df9ff'); txt(p,'OHIO • 1977',300,845,58,'#ffffff');
};
const drawFrequency = (f) => (p) => {
  panel(p,300,500,520,650,'#0b1730'); txt(p,'1.420 MHz',300,245,82,'#7df9ff');
  txt(p,'GARIS HIDROGEN',300,335,54,'#ffe98a');
  const pts=[]; for(let i=0;i<=60;i++){ const x=70+i*7.7;
    const spike=Math.exp(-((i-38)**2)/10)*190;
    pts.push([x,650-spike-Math.sin(i*1.7+f*0.35)*16]); }
  p.stroke(pts,15,'#39ff9a'); p.line([[70,650],[530,650]],'#ffffff',7,false);
  p.dot(363,455,22,'#ff5c7a'); txt(p,'H',363,545,76,'#ffffff'); txt(p,'30× DERAU',300,760,62,'#ff8fa3');
};
const drawEhman = (f) => (p) => {
  p.poly([[105,150],[495,115],[520,850],[80,885]],'#fff7df',16);
  txt(p,'CETAKAN DATA',300,220,54,'#33415e');
  const rows=['2  3  1  4  2','4  6  3  2  1','6EQUJ5','3  2  4  1  2','1  2  2  3  1'];
  rows.forEach((r,i)=>txt(p,r,300,330+i*88,i===2?76:52,i===2?'#160f24':'#66738c'));
  const pulse=1+Math.sin(f*0.18)*0.04;
  p.ell(300,506,205*pulse,68*pulse,null,18);
  // red circle stroke redrawn over ink ellipse
  p.arc(300,506,205*pulse,68*pulse,0,360,13,'#e83a4f');
  txt(p,'Wow!',430,790,96,'#e83a4f');
};
const drawFact = (f) => (p) => {
  panel(p,300,500,520,650,'#160f24');
  p.ell(300,430,190,190,'#fff7df',16); p.ell(300,430,150,150,'#101a38',8);
  const a=-Math.PI/2+((f%96)/96)*Math.PI*2;
  p.line([[300,430],[300+Math.cos(a)*125,430+Math.sin(a)*125]],'#ffe98a',18);
  p.dot(300,430,22,'#ff5c7a'); txt(p,'72 DETIK',300,705,88,'#ffe98a');
  txt(p,'TIDAK TERULANG',300,800,56,'#ff8fa3');
};
const drawTheory = (f) => (p) => {
  panel(p,300,500,540,680,'#101a38');
  // left: intelligent transmission / saucer; right: hydrogen cloud burst
  p.ell(165,390,118,42,'#b8c7dd',13); p.ell(165,350,62,48,'#7df9ff',11);
  p.dot(125,405,13,'#ffe98a'); p.dot(165,415,13,'#ff5c7a'); p.dot(205,405,13,'#39ff9a');
  p.line([[165,455],[105,610]],'#ffe98a',11); p.line([[165,455],[225,610]],'#ffe98a',11);
  txt(p,'CERDAS?',165,690,54,'#7df9ff');
  for(let i=0;i<9;i++){ const a=i/9*Math.PI*2+f*0.01;
    p.line([[435,405],[435+Math.cos(a)*(85+(i%3)*28),405+Math.sin(a)*(85+(i%3)*28)]],'#ff9a5c',14); }
  p.ell(435,405,78,62,'#ffb46c',13); txt(p,'H',435,405,76,'#160f24');
  txt(p,'HIDROGEN?',435,690,50,'#ffb46c'); txt(p,'TEORI',300,215,72,'#ffe98a');
};
const drawDebate = (f) => (p) => {
  const bob=Math.sin(f*0.16)*14;
  panel(p,165,430+bob,270,330,'#12365e'); txt(p,'SAPAAN?',165,400+bob,58,'#7df9ff');
  p.ell(165,520+bob,72,28,'#b8c7dd',10); p.ell(165,492+bob,38,30,'#7df9ff',9);
  panel(p,435,430-bob,270,330,'#4a2418'); txt(p,'ALAM?',435,400-bob,62,'#ffb46c');
  p.ell(435,520-bob,62,50,'#ffb46c',11); txt(p,'H',435,520-bob,62,'#160f24');
  txt(p,'VS',300,430,76,'#ffe98a');
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  // Sprite FX: anchor bawah-tengah di pos, lebar dunia ~2*s, tinggi ~10*s/3.
  // Versi lama (y=DECK+2, s=1.85-2.15) menaruh hampir seluruh prop di atas
  // frame. Parameter di bawah lolos validasi-prop.py di semua frame.
  switch (S.id) {
    case 'hook': return [P('signal-sky', drawHook(f), [-22.6, DECK + 0.55, 0], 0.40)];
    case 'teleskop': return [P('big-ear', drawTelescope(f), [-22.5, DECK + 0.50, 0.55], 0.65)];
    case 'frekuensi': return [P('frequency', drawFrequency(f), [-22.5, DECK + 0.50, 0.55], 0.65)];
    case 'ehman': return [P('ehman-paper', drawEhman(f), [-22.5, DECK + 0.50, 0.55], 0.65)];
    case 'fakta': return [P('fact-72', drawFact(f), [-22.5, DECK + 0.50, 0.55], 0.65)];
    case 'teori': return [P('theory-split', drawTheory(f), [-22.6, DECK + 0.40, 0.05], 0.65)];
    case 'debat': return [P('debate-split', drawDebate(f), [-22.6, DECK + 0.35, 0.35], 0.88)];
    default: return [];
  }
};
