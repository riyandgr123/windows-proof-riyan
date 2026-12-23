// FYI pagi 23 Des 2026 — Liburmu belum habis, otakmu sudah menghapusnya!
// Custom story for riyenz30/muse-ai-animation-skill stickman kit engine.
// VO Ardi terolah 38.40 s, 24 fps. Hero sharp focus, DOF background only.
// Layout prop besar kiri / hero kanan divalidasi pola TikTok Wow hasil4.
export const FPS = 24, TOTAL = 936, DECK = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 71, light: 'golden' },
  { id: 'tes', a: 72, b: 237, light: 'golden' },
  { id: 'ngebut', a: 238, b: 371, light: 'golden' },
  { id: 'penanda', a: 372, b: 527, light: 'golden' },
  { id: 'kelas', a: 528, b: 701, light: 'golden' },
  { id: 'baru', a: 702, b: 849, light: 'golden' },
  { id: 'loop', a: 850, b: 935, light: 'golden' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  golden: { az: 8, el: 9, sky: '#9a90c8', ground: '#6a4c40', hemi: 0.55, sun: '#ffb46c', sunI: 1.15, fog: '#f0b88c', fogNear: 60, fogFar: 760,
    skyTop: '#4a4a86', skyHor: '#ffc27e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, gain: '#fff2e2', waterDeep: '#3d5a86', waterShal: '#d99a6e',
    glint: '#ffe2a8', vig: 0.32, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
const HERO = [-21.5, DECK, -0.45];
const CAMS = {
  hook: [ { f: 0, pos: [-17.5, 7.6, 0.25], look: [-21.5, 7.3, -0.05], fov: 40 },
          { f: 71, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 39 } ],
  tes: [ { f: 72, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 },
         { f: 237, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 40 } ],
  ngebut: [ { f: 238, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 42 },
            { f: 371, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 40, roll: -1 } ],
  penanda: [ { f: 372, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 42 },
             { f: 527, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 40, roll: 1 } ],
  kelas: [ { f: 528, pos: [-15.9, 7.7, 0.2], look: [-21.3, 7.2, 0.1], fov: 42 },
           { f: 701, pos: [-16.3, 7.65, 0.15], look: [-21.3, 7.2, 0.1], fov: 40 } ],
  baru: [ { f: 702, pos: [-15.9, 7.7, 0.15], look: [-21.3, 7.2, 0.1], fov: 40 },
          { f: 849, pos: [-16.3, 7.65, 0.1], look: [-21.3, 7.2, 0.1], fov: 39 } ],
  loop: [ { f: 850, pos: [-17.5, 7.6, 0.25], look: [-21.5, 7.3, -0.05], fov: 40 },
          { f: 935, pos: [-17.9, 7.6, 0.2], look: [-21.5, 7.25, -0.05], fov: 39 } ],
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
export const dofAt = (f) => {
  const C = camAt(f), eye = [HERO[0], 7.32, 0];
  return { focus: dist(C.pos, eye), cinf: 7 };
};
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#2e9e5b', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = '#ffe2c8';
  const idle = q(Math.sin(f * 0.08) * 0.008, 3);
  const hero = (o, pos = HERO) => out.push(R(T, HERO_OUTFIT, { seed: 7, blink: blinkAt(f, 7), bob: idle, ...o }, pos, { tint }));
  const friend = (o, pos = [-22.4, DECK, -1.34]) => out.push(R(T, 'civC', { seed: 32, blink: blinkAt(f, 32), ...o }, pos, { tint }));
  switch (S.id) {
    case 'hook': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }, [-21.5, DECK, -0.40]); break;
    case 'tes': hero({ expr: 'squint', L: 'point', R: 'temple', look: 0.3, headTilt: q(3 * Math.sin(f * 0.25), 1) }); break;
    case 'ngebut': hero({ expr: 'grin', L: 'up', R: 'wave', bob: q(Math.abs(Math.sin(f * 0.3)) * 0.02, 3) }); break;
    case 'penanda': hero({ expr: 'neutral', L: 'temple', R: 'belly', look: 0.4, headTilt: 5 }); break;
    case 'kelas': hero({ expr: 'squint', L: 'belly', R: 'belly', tilt: q(-3 + 2 * Math.sin(f * 0.12), 1), headTilt: 7 }); break;
    case 'baru': hero({ expr: 'smile', L: 'point', R: 'wave', look: 0.2 }); break;
    case 'loop': hero({ expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.3), 1) }, [-21.5, DECK, -0.40]); break;
  }
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const txt = (p, t, x, y, size, col = '#ffffff') => {
  const g = p.g; g.save(); g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(6, size / 7); g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const panel = (p, x, y, w, h, fill = '#101a38') =>
  p.poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]], fill, 14);
const calendar = (p, f, cx, cy, w, h, erase) => {
  panel(p, cx, cy, w, h, '#fff7df');
  p.poly([[cx-w/2,cy-h/2],[cx+w/2,cy-h/2],[cx+w/2,cy-h/2+h*0.2],[cx-w/2,cy-h/2+h*0.2]], '#e83a4f', 10);
  txt(p, 'LIBUR', cx, cy-h/2+h*0.1, Math.min(64, w*0.17), '#ffffff');
  const cols = 5, rows = 3, gw = w*0.82/cols, gh = h*0.58/rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = cx-w*0.41+gw*(c+0.5), y = cy-h*0.18+gh*(r+0.5), n = r*cols+c;
    const gone = erase > n / (cols*rows);
    p.dot(x, y, gw*0.3, gone ? '#e8ddc8' : '#ffe98a');
    if (!gone) txt(p, String(n+1), x, y, gw*0.52, '#33415e');
    else p.line([[x-gw*0.2,y-gh*0.2],[x+gw*0.2,y+gh*0.2]], '#e83a4f', 9, false);
  }
};
const drawHook = (f) => (p) => {
  const erase = 0.25 + 0.55 * smooth(ramp(f, 0, 71));
  calendar(p, f, 300, 470, 470, 560, erase);
  // eraser sweeping the calendar
  const ex = 150 + 300 * (0.5 + 0.5 * Math.sin(f * 0.16));
  p.poly([[ex-70,690],[ex+70,660],[ex+85,735],[ex-55,765]], '#39d5ff', 14);
  txt(p, 'TERHAPUS?!', 262, 845, 64, '#ffe98a');
};
const drawTes = (f) => (p) => {
  panel(p, 300, 500, 520, 650, '#101a38');
  txt(p, '5 MOMEN?', 300, 240, 78, '#ffe98a');
  const cols = ['#ff5c7a','#ffb46c','#39ff9a','#7df9ff','#c792ff'];
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 90, bob = Math.sin(f * 0.14 + i) * 10;
    const lit = f > 72 + i * 26;
    panel(p, x, 450 + bob, 78, 150, lit ? cols[i] : '#33415e');
    txt(p, String(i+1), x, 450 + bob, 56, lit ? '#160f24' : '#8fa8c8');
  }
  txt(p, 'TIM A = 5', 300, 640, 58, '#39ff9a');
  txt(p, 'TIM B = <3', 300, 725, 58, '#ff8fa3');
};
const drawNgebut = (f) => (p) => {
  panel(p, 300, 500, 520, 650, '#12365e');
  for (let i = 0; i < 5; i++) p.line([[70,300+i*80],[190,300+i*80]], '#7df9ff', 13, false);
  p.ell(330, 470, 175, 175, '#fff7df', 16);
  p.ell(330, 470, 140, 140, '#101a38', 8);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    p.dot(330 + Math.cos(a) * 118, 470 + Math.sin(a) * 118, 9, '#ffffff');
  }
  const a = -Math.PI/2 + (f % 48) / 48 * Math.PI * 2;
  p.line([[330,470],[330+Math.cos(a)*108,470+Math.sin(a)*108]], '#ffe98a', 18);
  p.line([[330,470],[330+Math.cos(a*0.5)*78,470+Math.sin(a*0.5)*78]], '#ff5c7a', 14);
  p.dot(330, 470, 20, '#ffe98a');
  txt(p, 'NGEBUT!', 300, 745, 80, '#ffe98a');
};
const drawPenanda = (f) => (p) => {
  panel(p, 300, 500, 520, 650, '#160f24');
  // brain with memory pins
  p.ell(300, 420, 185, 140, '#ff9db8', 16);
  p.ell(215, 380, 95, 85, '#ffb8cc', 12);
  p.ell(385, 380, 95, 85, '#ffb8cc', 12);
  p.ell(300, 500, 130, 80, '#ff8fab', 12);
  p.arc(300, 420, 150, 105, -70, 70, 10, '#c94f78');
  p.arc(300, 420, 150, 105, 110, 250, 10, '#c94f78');
  const pins = [[200,365],[300,330],[400,365],[245,485],[360,485]];
  pins.forEach(([x,y], i) => {
    const bob = Math.sin(f * 0.18 + i * 1.3) * 8;
    p.dot(x, y + bob, 30, ['#ff5c7a','#ffe98a','#39ff9a','#7df9ff','#c792ff'][i]);
    txt(p, '!', x, y + bob, 38, '#160f24');
  });
  txt(p, 'PENANDA KENANGAN', 300, 715, 42, '#ffe98a');
  txt(p, 'BUKAN TANGGAL', 300, 795, 46, '#ff8fa3');
};
const drawKelas = (f) => (p) => {
  const shrink = 1 - 0.45 * smooth(ramp(f, 600, 690));
  panel(p, 300, 500, 520, 650, '#1c2b1c');
  // chalkboard + slow clock, whole board shrinks as memory fades
  const bw = 430 * shrink, bh = 330 * shrink;
  panel(p, 300, 420, bw, bh, '#24503a');
  txt(p, 'KELAS', 300, 420 - bh*0.28, 54 * shrink + 14, '#ffffff');
  p.ell(300, 440, 62 * shrink + 12, 62 * shrink + 12, '#fff7df', 10);
  const a = -Math.PI/2 + (f % 240) / 240 * Math.PI * 2;
  p.line([[300,440],[300+Math.cos(a)*48*shrink,440+Math.sin(a)*48*shrink]], '#160f24', 12);
  txt(p, 'LAMA... MENYUSUT', 300, 640, 42, '#ffe98a');
  txt(p, 'REBAHAN PUN SAMA', 252, 688, 38, '#8fa8c8');
  p.poly([[110,792],[470,792],[470,845],[110,845]], '#7df9ff', 12);
  p.poly([[110,740],[215,740],[215,802],[110,802]], '#39d5ff', 12);
  p.dot(185, 762, 44, '#f5c9a0');
  p.line([[225,780],[440,780]], '#2e9e5b', 46);
  p.line([[225,792],[440,792]], '#ffb46c', 16);
  txt(p, 'Z z', 415, 718, 42, '#ffffff');
};
const drawBaru = (f) => (p) => {
  panel(p, 300, 510, 520, 700, '#101a38');
  const pulse = 1 + Math.sin(f * 0.16) * 0.05;
  // big star = one new thing
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI/2 + i * Math.PI / 5, r = (i % 2 ? 78 : 165) * pulse;
    pts.push([300 + Math.cos(a) * r * 0.82, 335 + Math.sin(a) * r * 0.82]);
  }
  p.poly(pts, '#ffe98a', 16);
  txt(p, '1 HAL BARU', 285, 528, 56, '#39ff9a');
  p.poly([[165,575],[425,575],[425,705],[165,705]], '#fff7df', 14);
  p.poly([[165,575],[295,665],[425,575]], '#ffe98a', 12);
  txt(p, 'RAPORT', 295, 688, 40, '#e83a4f');
  // teman sebangku: sosok utuh menerima raport
  p.dot(125, 752, 36, '#f5c9a0');
  p.poly([[92,790],[158,790],[170,855],[80,855]], '#3d7bd9', 12);
  p.line([[152,812],[218,788]], '#f5c9a0', 16);
  txt(p, 'KIRIM KE TEMAN', 352, 758, 34, '#ffffff');
  txt(p, 'SEBANGKU!', 352, 808, 42, '#ffe98a');
};
export const fxAt = (f, T) => {
  const S = shotAt(f), bucket = Math.floor(f / 6);
  const P = (name, draw, pos, s) => FX(`${name}-${bucket}`, draw, pos, s, { order: 6 });
  switch (S.id) {
    case 'hook': return [P('calendar-erase', drawHook(f), [-22.6, DECK + 0.30, 0.22], 1.00)];
    case 'tes': return [P('tes-5', drawTes(f), [-22.5, DECK + 0.08, 0.50], 1.38)];
    case 'ngebut': return [P('clock-fast', drawNgebut(f), [-22.5, DECK + 0.10, 0.55], 1.38)];
    case 'penanda': return [P('memory-pins', drawPenanda(f), [-22.5, DECK + 0.10, 0.45], 1.32)];
    case 'kelas': return [P('class-shrink', drawKelas(f), [-22.5, DECK + 0.10, 0.45], 1.32)];
    case 'baru': return [P('one-new', drawBaru(f), [-22.5, DECK + 0.08, 0.50], 1.38)];
    case 'loop': return [P('calendar-loop', drawHook(5), [-22.6, DECK + 0.30, 0.22], 1.00)];
    default: return [];
  }
};
