// FYI sore 24 Des 2026 — Horor Tubuh #5: napas di sebelahmu, kamar kosong.
// REVISI 7 PERBAIKAN QC 83 (1 beat tersisa rev6: lampu). Bocor strip
// putih+hijau tepi kanan 8-10,5 dtk terukur dari preview rev6: tepi
// kanan plane di ±97,2% lebar frame (strip ±2,8%), bersih 11 dtk saat
// kamera menyempit. Rev7 HANYA beat lampu: skala plane 2,16->2,28 DAN
// plane digeser z-0,08 (frame kanan = -z; 1 unit z ±35% frame di jarak
// kamera-plane ±6,7, jadi +2,8% frame) -> tepi kanan hitungan ±102,8%,
// tepi kiri tetap ±-4,2% (model pusat plane 46,5% frame rev6). Isi
// dikompensasi agar tidak terpotong/misalign: saklar cx448->424 sejajar
// tangan aktor 3D (tetap), lemari digeser -24px agar tidak tertimpa
// saklar. Sticky 0/1/3+: kartu diperlebar jaraknya (pusat 52/108/164,
// lebar 46, celah 10px, kalender x22 w180) + glyph txtClean 700 TANPA
// stroke (txt() 900+stroke = glyph separuh tertimpa kartu sebelah,
// veto QC rev6); 3+ tetap ±24% frame, kiri kepala aktor ±30%.
// Beat lain, HP, gigi, VO, caption PERSIS rev6.
// REVISI 6 PERBAIKAN QC 81 (3 veto tersisa rev5): (1) teks HP dua baris
// font 700 TANPA stroke gelap (akar blob rev5: txt() 900+stroke di atas
// fill gelap) di gelembung lebih besar + jendela tetangga digeser kanan
// agar kepala tetangga utuh tidak terpotong HP; (2) sticky 3+ digeser
// kiri menjauhi kepala aktor (kalender x30, pusat sticky 56/106/156)
// dan bocor awan/hijau tepi kanan ditutup skala plane per-beat: stills
// rev5 terukur tepi kanan plane lampu/kipas/pintu di ±96,5% lebar frame
// (strip bocor ±3,5%), rev6 s2,16 di 3 beat itu -> tepi kanan ±101%,
// tepi kiri ±-4% (isi scene digeser seperlunya agar prop utuh: kipas
// cx224, kepala/torso kipas -12px, hhh kipas cx348 tidak tertutup
// torso, bantal lampu +14px); loop s2,08 menutup strip kiri + gigi
// lebih besar. Beat lain s1,95 PERSIS rev5. (3) gigi geraham satu
// poligon: mahkota lebar dua tonjolan + gusi pink di atas, akar pendek
// tumpul berlekuk tengah, TANPA oval mata/kilau, tanpa kaki taring.
// REVISI 5 PERBAIKAN QC 74 di atas basis rev4. REVISI 4 KALIBRASI EMPIRIS (stills rev3 run 51616803464 GAGAL lebih buruk:
// plane scene tenggelam di bawah lantai kit, langit+awan bocor di atas,
// lantai kayu ±35%, kepala terpotong lantai, scene cuma strip tengah;
// simulasi PIL lokal TIDAK memprediksi render). Akar: anchor rev3
// DECK-2,82 menurunkan plane 2,37 unit dari basis terbukti rev2.
// Bukti ukur stills rev2 asli (1080x1920): plane dinding x-23,6 s1,70
// anchor DECK-0,45, kamera pos x±-17,4 look x-21,2..-21,9 fov37-45 ->
// tepi plane x 6%-94% lebar frame, atas 5,7% tinggi, horizon lantai
// ±76% (hook ±80%), jam canvas cy300 -> 32,3% frame, lampu string
// cy~70 -> 12,8%. Turunan linear: canvas cy0->6,9%, cy1000->91,7%,
// zona terlihat di atas horizon cy<=~815; cx0->6%, cx600->94%.
// Rev4: gambar scene pose-nyata rev3 DIPERTAHANKAN (terbaring ECU, duduk
// profil, POV, insert kipas, OTS pintu, ECU HP; aktor 3D hanya beat
// lampu), geometri diganti basis rev2 terukur: KAMERA PERSIS rev2,
// plane x-23,6, anchor DECK+0,27 (naik 0,72 unit = geser isi canvas
// -110px agar scene cy170-920 rev3 masuk zona terlihat cy60-810),
// skala s1,95 (lebar 88% x 1,95/1,70 = ±101% menutup bocor langit sisi,
// atas plane keluar frame, bawah plane 81% frame tersembunyi di bawah
// horizon lantai 76%). Foreground rev3 (POV/OTS/HP/kabut) digabung ke
// plane yang sama (tanpa lapis s1,55 spekulatif). Wajah hook diameter
// 276/600 canvas x 101% = ±46% lebar frame. Lantai kit strip bawah
// ±20-24% seperti rev2. Sains lewat kejadian, bukan panel/papan tulis.
// Engine riyenz30 stickman asli via Windows GitHub Actions, tanpa fallback.
// VO Ardi terolah 40,80 dtk DIPERTAHANKAN persis; caption.ass hanya
// ditambah event tahan grup terakhir selama jeda (sinkron kata sama).
// 24 fps, TOTAL 984 frame, loop visual ke hook sejak frame 948.
export const FPS = 24, TOTAL = 984, DECK = 6;
export const SHOTS = [
  { id: 'hook',      a: 0,   b: 74,  light: 'night' }, // ECU terbaring: wajah besar, bantal sebelah kosong berdenyut
  { id: 'bangun',    a: 75,  b: 180, light: 'night' }, // duduk PROFIL tepi kasur, jam 02.51, menoleh bantal kosong
  { id: 'lampu',     a: 181, b: 295, light: 'night' }, // wide kamar kosong, aktor sepertiga kanan jangkau saklar
  { id: 'transisi',  a: 296, b: 477, light: 'night' }, // POV dari kasur: selimut+kaki siluet, dinding berkabut meleleh
  { id: 'kipas',     a: 478, b: 573, light: 'night' }, // insert kipas besar + kepala profil telinga ke kipas + keran
  { id: 'waspada',   a: 574, b: 722, light: 'night' }, // OTS bahu hero, pintu menganga, napas di celah gelap
  { id: 'kirim',     a: 723, b: 789, light: 'night' }, // ECU HP di dua tangan, chat ke teman kos
  { id: 'loop',      a: 790, b: 983, light: 'night' }, // duduk -> rebahan, gigi mimpi jatuh, loop ECU hook
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const LIGHTS = {
  night: { az: 8, el: 9, sky: '#1c2450', ground: '#2a2140', hemi: 0.55, sun: '#cdd8ff', sunI: 0.9, fog: '#232a55', fogNear: 60, fogFar: 760,
    skyTop: '#141a3d', skyHor: '#3a3f7a', sunDisc: '#e8ecff', sunSize: 0.0035, sat: 1.05, gain: '#e8ecff', waterDeep: '#1c2450', waterShal: '#3a3f7a',
    glint: '#ffffff', vig: 0.38, shadowExt: 18 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
// Kamera PERSIS rev2 (basis terukur stills asli).
const CAMS = {
  hook:     [{ f: 0,   pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 36 },
             { f: 74,  pos: [-17.6, 6.72, 0.00], look: [-21.9, 7.00, 0.00], fov: 35 }],
  bangun:   [{ f: 75,  pos: [-17.6, 6.70, 0.15], look: [-21.2, 7.10, 0.10], fov: 42 },
             { f: 180, pos: [-17.4, 6.72, 0.12], look: [-21.2, 7.10, 0.08], fov: 41 }],
  lampu:    [{ f: 181, pos: [-16.9, 6.80, -0.10], look: [-21.4, 7.05, -0.10], fov: 41 },
             { f: 295, pos: [-17.1, 6.78, -0.08], look: [-21.4, 7.05, -0.08], fov: 40 }],
  transisi: [{ f: 296, pos: [-18.0, 6.85, 0.00], look: [-21.2, 7.25, 0.10], fov: 38 },
             { f: 477, pos: [-18.3, 6.83, 0.00], look: [-21.2, 7.25, 0.10], fov: 37 }],
  kipas:    [{ f: 478, pos: [-17.4, 6.70, 0.10], look: [-21.3, 7.05, 0.00], fov: 43 },
             { f: 573, pos: [-17.6, 6.72, 0.08], look: [-21.3, 7.05, 0.00], fov: 42 }],
  waspada:  [{ f: 574, pos: [-17.3, 6.70, 0.10], look: [-21.3, 7.05, 0.00], fov: 43 },
             { f: 722, pos: [-17.5, 6.72, 0.08], look: [-21.3, 7.05, 0.00], fov: 42 }],
  kirim:    [{ f: 723, pos: [-17.7, 6.70, 0.15], look: [-21.2, 7.05, 0.10], fov: 42 },
             { f: 789, pos: [-17.9, 6.72, 0.12], look: [-21.2, 7.05, 0.08], fov: 41 }],
  loop:     [{ f: 790, pos: [-17.1, 6.78, 0.05], look: [-21.3, 7.05, 0.05], fov: 44 },
             { f: 947, pos: [-17.6, 6.70, 0.15], look: [-21.2, 7.10, 0.10], fov: 42 },
             { f: 983, pos: [-17.3, 6.75, 0.00], look: [-21.9, 7.00, 0.00], fov: 36 }],
};
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id]; let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: 0 };
  }
  c.roll = S.id === 'transisi' ? 2.2 * Math.sin(f * 0.045) : 0;
  c.flash = 0; return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => ({ focus: dist(camAt(f).pos, [-23.6, 7.2, 0]), cinf: 7 });
export const worldAt = (f) => ({ collapse: 0, banner: 'wave', bannerFall: 0, old: false, braceFall: 0, helmet: null });
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
const HERO_OUTFIT = { tunic: '#e8641e', skin: '#f5c9a0', hair: '#241a12' };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
// Aktor 3D HANYA beat lampu: sepertiga kanan, menjangkau saklar, lalu
// menoleh memeriksa kamar kosong. Semua beat lain hero di dalam scene.
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id !== 'lampu') return out;
  const t = smooth(ramp(f, 188, 240));
  out.push(R(T, HERO_OUTFIT,
    { seed: 7, blink: blinkAt(f, 7), bob: q(Math.sin(f * 0.08) * 0.008, 3),
      expr: f > 245 ? 'neutral' : 'shock', L: 'cheek', R: 'reach', look: -0.55, headTilt: -4 },
    [-21.2, DECK + Math.abs(Math.sin(f * 0.55)) * 0.05 * (t > 0 && t < 1 ? 1 : 0), lerp(0.12, -0.05, t)],
    { tint: '#e8ecff' }));
  return out;
};
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
// --- Primitif canvas 600x1000, scene full-bleed. Zona aman cx60-540
// cy70-930. Warna hero sama aktor: kulit #f5c9a0, rambut #241a12,
// baju oranye #e8641e.
const rect = (p, x, y, w, h, fill, lw = 6) => p.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, lw);
const txt = (p, t, x, y, size, col = '#ffffff', maxW = 300) => {
  const g = p.g; g.save();
  let s = size; g.font = `900 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `900 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.min(9, Math.max(5, s / 10));
  g.strokeStyle = '#160f24'; g.strokeText(t, x, y);
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
// Teks diegetik BERSIH: weight 700, TANPA stroke (stroke gelap txt()
// di atas fill gelap = huruf blob smeared, veto QC rev4+rev5).
const txtClean = (p, t, x, y, size, col = '#06351f', maxW = 180) => {
  const g = p.g; g.save();
  let s = size; g.font = `700 ${s}px Arial, sans-serif`;
  const w = g.measureText(t).width;
  if (w > maxW) { s = Math.floor(s * maxW / w); g.font = `700 ${s}px Arial, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = col; g.fillText(t, x, y); g.restore();
};
const breath = (p, cx, cy, f, col = '#9fd8ff', amp = 1) => {
  for (let i = 0; i < 3; i++) {
    const r = (26 + i * 30 + 9 * Math.sin(f * 0.22 - i * 1.1)) * amp;
    p.line([[cx - r, cy + 18], [cx - r * 0.4, cy - r * 0.55], [cx + r * 0.4, cy - r * 0.55], [cx + r, cy + 18]], col, 10, false);
  }
};
const clock = (p, cx, cy, r, f, warp = 0) => {
  p.ell(cx, cy, r, r * (1 - warp * 0.18), '#fff3d6', 10);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    p.ell(cx + (r - 13) * Math.cos(a), cy + (r - 13) * Math.sin(a) * (1 - warp * 0.18), 5, 5, '#160f24', 4); }
  const ha = -Math.PI / 2 + (2.85 / 12) * Math.PI * 2;
  const ma = -Math.PI / 2 + (51 / 60) * Math.PI * 2 + f * 0.002;
  p.line([[cx, cy], [cx + r * 0.5 * Math.cos(ha), cy + r * 0.5 * Math.sin(ha)]], '#160f24', 11, false);
  p.line([[cx, cy], [cx + r * 0.78 * Math.cos(ma), cy + r * 0.78 * Math.sin(ma)]], '#e83a4f', 8, false);
  p.ell(cx, cy, 9, 9, '#160f24', 5);
};
const stringLights = (p, f, lit = false) => {
  for (let i = 0; i < 9; i++) {
    const lx = 36 + i * 66, ly = 196 + 22 * Math.sin(i * 1.1);
    p.ell(lx, ly, 11, 14, lit || i % 2 ? '#ffd93d' : '#ff8fa3', 5);
  }
};
const moonWindow = (p, x, y, w, h, lit = false) => {
  rect(p, x, y, w, h, '#11173a', 10);
  p.ell(x + w * 0.66, y + h * 0.3, w * 0.17, w * 0.17, '#ffe98a', 6);
  p.ell(x + w * 0.58, y + h * 0.25, w * 0.14, w * 0.14, '#11173a', 5);
  for (let i = 0; i < 7; i++) p.ell(x + 18 + (i * 37) % (w - 36), y + 24 + (i * 53) % (h - 48), 4, 4, '#ffffff', 4);
  p.line([[x + w / 2, y], [x + w / 2, y + h]], '#0c1130', 9, false);
  p.line([[x, y + h / 2], [x + w, y + h / 2]], '#0c1130', 9, false);
  p.poly([[x - 14, y - 14], [x + 34, y - 14], [x + 22, y + h + 10], [x - 18, y + h + 10]], lit ? '#9e3d5e' : '#5e2440', 7);
  p.poly([[x + w - 34, y - 14], [x + w + 14, y - 14], [x + w + 18, y + h + 10], [x + w - 22, y + h + 10]], lit ? '#9e3d5e' : '#5e2440', 7);
};
// Kepala hero menghadap kamera (ECU terbaring / duduk menoleh).
const headFront = (p, cx, cy, r, f, lookX = 0, mouth = 'o') => {
  const br = 3 * Math.sin(f * 0.12), blink = blinkAt(f, 7);
  p.ell(cx, cy + br, r, r * 0.92, '#f5c9a0', 11);
  p.poly([[cx - r, cy - r * 0.18 + br], [cx - r * 0.92, cy - r * 0.78 + br], [cx - r * 0.4, cy - r * 1.02 + br],
          [cx + r * 0.4, cy - r * 1.02 + br], [cx + r * 0.92, cy - r * 0.78 + br], [cx + r, cy - r * 0.18 + br],
          [cx + r * 0.55, cy - r * 0.42 + br], [cx, cy - r * 0.3 + br], [cx - r * 0.55, cy - r * 0.42 + br]], '#241a12', 9);
  const ey = cy + r * 0.08 + br, ex = r * 0.38, dart = lookX * r * 0.16 + 4 * Math.sin(f * 0.3);
  if (blink > 0.4) {
    p.line([[cx - ex - r * 0.14, ey], [cx - ex + r * 0.14, ey]], '#160f24', 9, false);
    p.line([[cx + ex - r * 0.14, ey], [cx + ex + r * 0.14, ey]], '#160f24', 9, false);
  } else {
    p.ell(cx - ex, ey, r * 0.17, r * 0.2, '#ffffff', 7);
    p.ell(cx + ex, ey, r * 0.17, r * 0.2, '#ffffff', 7);
    p.ell(cx - ex + dart, ey + 2, r * 0.075, r * 0.1, '#160f24', 5);
    p.ell(cx + ex + dart, ey + 2, r * 0.075, r * 0.1, '#160f24', 5);
  }
  p.line([[cx - ex - r * 0.16, ey - r * 0.34], [cx - ex + r * 0.12, ey - r * 0.26]], '#241a12', 9, false);
  p.line([[cx + ex + r * 0.16, ey - r * 0.34], [cx + ex - r * 0.12, ey - r * 0.26]], '#241a12', 9, false);
  if (mouth === 'o') p.ell(cx + lookX * 8, cy + r * 0.52 + br, r * 0.15, r * 0.19, '#8a3b2e', 7);
  else p.line([[cx - r * 0.2, cy + r * 0.55 + br], [cx + r * 0.2, cy + r * 0.5 + br]], '#8a3b2e', 9, false);
  p.ell(cx - r * 0.68, cy + r * 0.38 + br, r * 0.14, r * 0.09, '#f0a868', 5);
  p.ell(cx + r * 0.68, cy + r * 0.38 + br, r * 0.14, r * 0.09, '#f0a868', 5);
};
// Kepala hero PROFIL (dir=1 menghadap kanan, -1 kiri): hidung, satu mata,
// telinga besar ke arah sumber suara.
const headProfile = (p, cx, cy, r, f, dir = 1, earBig = false) => {
  const br = 3 * Math.sin(f * 0.12), blink = blinkAt(f, 7);
  p.ell(cx, cy + br, r * 0.94, r, '#f5c9a0', 11);
  p.poly([[cx - dir * r * 0.98, cy + r * 0.3 + br], [cx - dir * r * 0.9, cy - r * 0.7 + br],
          [cx - dir * r * 0.3, cy - r * 1.02 + br], [cx + dir * r * 0.55, cy - r * 0.92 + br],
          [cx + dir * r * 0.92, cy - r * 0.4 + br], [cx + dir * r * 0.6, cy - r * 0.34 + br],
          [cx, cy - r * 0.44 + br], [cx - dir * r * 0.55, cy - r * 0.2 + br]], '#241a12', 9);
  p.poly([[cx + dir * r * 0.86, cy + r * 0.02 + br], [cx + dir * r * 1.14, cy + r * 0.22 + br],
          [cx + dir * r * 0.84, cy + r * 0.34 + br]], '#f5c9a0', 8); // hidung
  const ey = cy - r * 0.02 + br;
  if (blink > 0.4) p.line([[cx + dir * r * 0.3, ey], [cx + dir * r * 0.62, ey]], '#160f24', 9, false);
  else {
    p.ell(cx + dir * r * 0.46, ey, r * 0.15, r * 0.19, '#ffffff', 7);
    p.ell(cx + dir * r * 0.54, ey + 2, r * 0.07, r * 0.1, '#160f24', 5);
  }
  p.line([[cx + dir * r * 0.26, ey - r * 0.36], [cx + dir * r * 0.66, ey - r * 0.28]], '#241a12', 9, false);
  p.ell(cx - dir * r * 0.08, cy + r * 0.14 + br, r * (earBig ? 0.24 : 0.16), r * (earBig ? 0.3 : 0.21), '#f0b888', 8); // telinga
  p.ell(cx + dir * r * 0.62, cy + r * 0.58 + br, r * 0.13, r * 0.17, '#8a3b2e', 7); // mulut o
};
// 1. HOOK ECU TERBARING: wajah besar di bantal kiri, bantal kanan kosong
// berdenyut persis di sebelah wajah, badan di bawah selimut diagonal.
const sceneHook = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  stringLights(p, f);
  rect(p, -40, 250, 680, 230, '#4a2e6e', 10);                            // sandaran kasur
  for (let i = 0; i < 6; i++) p.line([[60 + i * 100, 268], [60 + i * 100, 462]], '#3a2358', 8, false);
  rect(p, 24, 330, 310, 230, '#ffffff', 11);                              // bantal hero
  rect(p, 368, 330, 224, 230, '#cfd6ff', 11);                             // bantal KOSONG
  const sink = 6 + 5 * Math.sin(f * 0.22);                               // lekukan napas di bantal kosong
  p.ell(480, 455 + sink, 74, 34, '#aab6e8', 7);
  breath(p, 480, 430, f, '#9fd8ff', 1.15);
  txt(p, 'hhh…', 480, 292 + 4 * Math.sin(f * 0.22), 54, '#9fd8ff', 200);
  headFront(p, 182, 452, 138, f, 1, 'o');                                // wajah ±55% lebar frame
  p.poly([[-40, 612], [300, 566], [640, 640], [640, 1040], [-40, 1040]], '#2a6ea8', 10); // selimut diagonal
  p.poly([[-40, 612], [300, 566], [640, 640], [640, 712], [300, 642], [-40, 692]], '#3580bd', 6); // lipatan atas selimut
  for (let i = 0; i < 4; i++) p.line([[60 + i * 150, 700], [116 + i * 150, 990]], '#1f5585', 7, false);
  for (let i = 0; i < 3; i++) p.line([[40, 760 + i * 96], [300, 724 + i * 96], [600, 792 + i * 96]], '#1f5585', 6, false); // lipatan horizontal
  for (let i = 0; i < 12; i++) p.line([[30 + i * 50, 668 + (i % 2) * 8], [58 + i * 50, 660 + (i % 2) * 8]], '#9fd8ff', 5, false); // jahitan
  const grip = 4 * Math.sin(f * 0.3);
  p.line([[268, 640], [322, 596 + grip]], '#e8641e', 40, false);         // lengan oranye mencengkeram selimut
  p.ell(330, 592 + grip, 30, 26, '#f5c9a0', 9);
};
// 2. BANGUN DUDUK PROFIL tepi kasur: paha horizontal, betis menjuntai,
// menoleh ke bantal kosong di belakang, jam 02.51 besar.
const sceneBangun = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  moonWindow(p, 66, 226, 168, 236);
  clock(p, 448, 330, 82, f);
  stringLights(p, f);
  rect(p, -40, 520, 680, 150, '#4a2e6e', 10);                            // sandaran + kasur belakang
  rect(p, 330, 500, 240, 130, '#cfd6ff', 10);                             // bantal kosong di belakang hero
  breath(p, 450, 548, f, '#9fd8ff', 0.95);
  txt(p, 'hhh…', 450, 462 + 4 * Math.sin(f * 0.22), 44, '#9fd8ff', 170);
  rect(p, -40, 640, 680, 130, '#6a4a9e', 10);                             // matras
  rect(p, -40, 640, 680, 44, '#8a6ac0', 8);
  p.poly([[-40, 770], [640, 770], [640, 1040], [-40, 1040]], '#5e3d8a', 9); // sisi kasur
  p.poly([[360, 770], [640, 770], [640, 1040], [360, 1040]], '#2a6ea8', 8); // selimut menjuntai kanan
  const sway = 7 * Math.sin(f * 0.16);
  // hero duduk profil menghadap kiri, pantat di matras cy640
  p.line([[238, 660], [128, 676]], '#e8641e', 52, false);                // paha horizontal
  p.line([[128, 676], [122 + sway, 856]], '#e8641e', 42, false);         // betis menjuntai vertikal
  p.ell(104 + sway, 884, 48, 18, '#160f24', 8);                          // telapak kaki menapak
  p.line([[62 + sway, 896], [150 + sway, 896]], '#160f24', 9, false);    // sol kaki
  p.poly([[196, 430], [292, 430], [306, 668], [206, 668]], '#e8641e', 10); // torso tegak
  p.ell(244, 448, 52, 30, '#e8641e', 8);                                 // bahu bulat
  p.line([[226, 500], [158, 636]], '#e8641e', 38, false);                // lengan bertumpu matras
  p.ell(152, 648, 28, 24, '#f5c9a0', 9);
  headProfile(p, 252, 356, 88, f, 1);                                    // kepala menoleh kanan ke bantal kosong
};
// 3. LAMPU wide kamar terbukti kosong (aktor 3D sepertiga kanan di depan).
const sceneLampu = (f) => (p) => {
  const lit = f > 245, flick = lit && f < 258 && f % 4 < 2;
  rect(p, -40, -40, 680, 1080, lit && !flick ? '#5a5484' : '#232a55', 2);
  rect(p, -40, -40, 680, 210, lit && !flick ? '#6a6396' : '#1a2148', 2); // plafon
  p.line([[238, 170], [238, 236]], '#0c1130', 8, false);
  p.poly([[186, 292], [290, 292], [260, 236], [216, 236]], lit && !flick ? '#ffd93d' : '#4a4470', 8);
  if (lit && !flick) p.ell(238, 322, 104, 38, '#ffe98a', 6);
  moonWindow(p, 62, 300, 150, 210, lit);
  // kalender sticky 0/1/3+ kiri jauh dari kepala aktor (rev7: pusat
  // 52/108/164, kartu w46 celah 10px, glyph txtClean tanpa stroke =
  // utuh tidak tertimpa kartu sebelah; 3+ ±24% frame vs kepala ±30%)
  rect(p, 22, 532, 180, 168, '#fff3d6', 8);
  [['0', '#39c98a'], ['1', '#ffd93d'], ['3+', '#ff8fa3']].forEach(([n, col], i) => {
    const x = 52 + i * 56, bob = Math.sin(f * 0.16 + i * 2) * 4;
    rect(p, x - 23, 562 + bob, 46, 62, col, 6); txtClean(p, n, x, 594 + bob, 31, '#160f24', 40);
  });
  txt(p, 'MALAM INI?', 112, 668, 25, '#160f24', 150);
  // lemari terbuka KOSONG tengah (rev7 -24px: kompensasi skala+geser
  // plane lampu, tidak tertimpa saklar yang digeser ke cx424)
  rect(p, 282, 330, 138, 330, lit ? '#7a5a3a' : '#4a3626', 10);
  rect(p, 295, 348, 112, 294, lit ? '#3a2c1e' : '#241a12', 8);
  p.line([[295, 446], [407, 446]], '#7a5a3a', 8, false);
  p.line([[295, 544], [407, 544]], '#7a5a3a', 8, false);
  p.poly([[282, 330], [244, 366], [244, 626], [282, 660]], lit ? '#8a6a44' : '#5e4630', 8);
  // saklar kanan setinggi tangan aktor (rev7 cx424 kompensasi plane)
  rect(p, 424, 470, 54, 82, lit ? '#fff3d6' : '#cfd6ff', 7);
  rect(p, 442, lit ? 486 : 502, 18, 32, '#e83a4f', 5);
  // kasur bawah + lantai kayu strip bawah berkarpet (bukan kosong)
  rect(p, -40, 700, 400, 120, '#6a4a9e', 10);
  rect(p, 38, 640, 170, 84, '#ffffff', 9);
  rect(p, 228, 640, 170, 84, '#cfd6ff', 9);
  if (!lit) { breath(p, 313, 668, f, '#9fd8ff', 0.8); txt(p, 'hhh…', 313, 606, 38, '#9fd8ff', 150); }
  p.poly([[-40, 820], [640, 820], [640, 1040], [-40, 1040]], lit ? '#8a6a44' : '#5e4630', 8);
  for (let i = 0; i < 6; i++) p.line([[40 + i * 110, 830], [10 + i * 110, 1030]], lit ? '#6e5436' : '#463322', 6, false);
  p.poly([[120, 852], [480, 852], [540, 1040], [60, 1040]], '#7a2e4a', 8); // karpet
  p.ell(300, 946, 150, 52, '#8a3a5a', 6);                               // pola karpet (bukan oval cahaya)
  p.ell(300, 946, 92, 32, '#9e4a66', 5);
};
// 4. TRANSISI POV dari kasur: selimut + ujung kaki siluet foreground,
// dinding berkabut meleleh, napas merah, jam melengkung.
const sceneTransisi = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1d2449', 2);
  moonWindow(p, 70, 240, 160, 224);
  const warp = 0.5 + 0.5 * Math.sin(f * 0.06);
  clock(p, 176, 522, 68, f, warp);
  for (let i = 0; i < 5; i++) // dinding meleleh
    p.line([[90 + i * 115, 250], [106 + i * 115 + 16 * Math.sin(f * 0.08 + i), 470], [86 + i * 115, 700]], '#363d78', 14, false);
  breath(p, 398, 500, f, '#ff8fa3', 1.15);
  txt(p, 'hhh…', 398, 392 + 6 * Math.sin(f * 0.2), 54, '#ff8fa3', 190);
  for (let i = 0; i < 5; i++) { // kabut melayang: gumpalan lembut berlapis
    const fx = 80 + i * 115 + 24 * Math.sin(f * 0.05 + i * 1.7), fy = 668 + (i % 2) * 64;
    p.ell(fx, fy, 104, 26, '#262e5e', 4);
    p.ell(fx - 34, fy - 16, 62, 22, '#2c3468', 4);
    p.ell(fx + 40, fy - 10, 56, 20, '#232a58', 4);
  }
};
const fgPOV = (f) => (p) => { // foreground POV: selimut + dua ujung kaki
  p.ell(238, 742, 44, 62, '#2a6ea8', 9);                                 // tonjolan kaki kiri di bawah selimut
  p.ell(366, 742, 44, 62, '#2a6ea8', 9);                                 // tonjolan kaki kanan
  p.poly([[-40, 800], [180, 752], [420, 752], [640, 800], [640, 1040], [-40, 1040]], '#1f5585', 10);
  for (let i = 0; i < 4; i++) p.line([[70 + i * 150, 820], [118 + i * 150, 1000]], '#173f63', 7, false);
};
// 5. KIPAS insert: kipas besar kiri berputar, kepala profil kanan telinga
// besar menghadap kipas, keran menetes, dengung jadi pola napas.
const sceneKipas = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  stringLights(p, f);
  // wastafel + keran kanan atas
  p.line([[438, 348], [438, 640]], '#9aa6c8', 15, false);                // pipa penopang kiri wastafel
  p.line([[536, 348], [536, 640]], '#9aa6c8', 15, false);                // pipa penopang kanan wastafel
  p.line([[438, 470], [487, 512], [536, 470]], '#7e8ab0', 12, false);    // perangkap pipa
  rect(p, 402, 300, 170, 48, '#cfd6ff', 8);
  p.line([[540, 300], [540, 216], [478, 216]], '#9aa6c8', 16, false);
  const drop = (f % 36) / 36;
  p.ell(478, 232 + drop * 52, 8, 13, '#9fd8ff', 6);
  p.ell(478, 312, 24 + 5 * Math.sin(f * 0.3), 7, '#9fd8ff', 5);
  // kipas besar kiri-tengah (rev6 cx224 agar tepi kiri utuh di s2,16)
  p.line([[224, 700], [224, 920]], '#160f24', 18, false);
  p.line([[132, 920], [316, 920]], '#160f24', 18, false);
  p.ell(224, 520, 168, 168, '#d6f2ff', 12);
  for (let i = 0; i < 3; i++) { const a = f * 0.55 + i * 2.094;
    p.ell(224 + 82 * Math.cos(a), 520 + 82 * Math.sin(a), 70, 42, '#7ec8f7', 8); }
  p.ell(224, 520, 38, 38, '#e8641e', 9);
  for (let i = 0; i < 3; i++) { const rr = 192 + i * 36 + 6 * Math.sin(f * 0.4 - i);
    p.line([[224 + rr * 0.66, 520 - rr * 0.52], [224 + rr * 0.88, 520], [224 + rr * 0.66, 520 + rr * 0.52]], '#9fd8ff', 8, false); }
  breath(p, 360, 640, f, '#ff8fa3', 0.9);
  txt(p, 'hhh…', 348, 752 + 4 * Math.sin(f * 0.22), 42, '#ff8fa3', 150); // utuh, tidak tertutup torso
  // kepala profil tepi kanan, telinga besar ke kipas (rev6 -12px)
  p.poly([[436, 640], [554, 640], [574, 1040], [412, 1040]], '#e8641e', 10); // bahu/badan kanan bawah
  p.ell(488, 652, 66, 34, '#e8641e', 8);                                 // bahu bulat
  headProfile(p, 454, 520, 100, f, -1, true);
};
// 6. WASPADA OTS pintu: pintu menganga tengah-kanan, napas di celah,
// bahu + belakang kepala hero siluet foreground kiri.
const sceneWaspada = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#1d2449', 2);
  clock(p, 128, 330, 66, f);
  stringLights(p, f);
  rect(p, 268, 250, 300, 700, '#0d1230', 12);                            // lubang pintu gelap
  p.poly([[268, 250], [178, 322], [178, 880], [268, 950]], '#5e3d8a', 10); // daun pintu terbuka ke kiri
  p.ell(222, 620, 14, 14, '#ffd93d', 6);                                 // gagang
  const sway = 9 * Math.sin(f * 0.14);
  p.ell(430 + sway, 600, 58, 140, '#232a55', 6);                         // bayangan samar di celah
  p.ell(430 + sway, 448, 40, 46, '#2c3266', 6);
  breath(p, 430 + sway, 540, f, '#9fd8ff', 1.0);
  txt(p, 'hhh…', 430 + sway, 356 + 4 * Math.sin(f * 0.22), 48, '#9fd8ff', 180);
  rect(p, 286, 928, 264, 16, '#ffe98a', 5);                              // cahaya bocor bawah pintu
  p.poly([[300, 952], [536, 952], [566, 1020], [270, 1020]], '#4a2e5e', 7); // keset depan pintu
};
const fgOTS = (f) => (p) => { // foreground: belakang kepala + bahu hero kiri
  const tremble = 3 * Math.sin(f * 0.5);
  p.poly([[-40, 1040], [-40, 760], [60, 680], [220, 660], [300, 760], [320, 1040]], '#c24e14', 10); // bahu oranye gelap
  p.ell(128 + tremble, 560, 108, 118, '#241a12', 11);                    // belakang kepala (rambut)
  p.ell(232 + tremble, 586, 26, 36, '#f0b888', 8);                       // telinga kanan
  p.line([[250, 800], [330, 660]], '#c24e14', 42, false);                // lengan terulur ke gagang pintu
  p.ell(338, 650, 30, 26, '#f5c9a0', 9);
};
// 7. KIRIM ECU HP di dua tangan, jendela tetangga menyala di latar.
const sceneKirim = (f) => (p) => {
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  rect(p, 430, 240, 150, 210, '#ffe9b8', 10);                            // jendela kamar sebelah kanan HP (rev6)
  p.ell(505, 336, 36, 42, '#8a5a34', 7);                                 // kepala tetangga UTUH terlihat
  p.poly([[458, 450], [552, 450], [534, 388], [476, 388]], '#2a6ea8', 7); // bahu tetangga
  p.line([[505, 240], [505, 450]], '#8a6a34', 8, false);
  moonWindow(p, 60, 250, 150, 210);
  stringLights(p, f);
  rect(p, -40, 820, 680, 220, '#4a2e6e', 9);                             // kasur bawah
  p.poly([[-40, 820], [640, 820], [640, 884], [-40, 884]], '#5e3d8a', 7); // lipatan selimut kasur
};
const fgPhone = (f) => (p) => { // foreground: HP besar + dua tangan
  const bob = 5 * Math.sin(f * 0.18), tap = Math.abs(Math.sin(f * 0.6)) * 10;
  rect(p, 168, 300 + bob, 264, 520, '#160f24', 14);
  rect(p, 186, 322 + bob, 228, 452, '#d6f2ff', 8);
  rect(p, 198, 340 + bob, 204, 152, '#39c98a', 8);                       // satu gelembung chat besar
  txtClean(p, 'denger', 300, 388 + bob, 56, '#06351f', 184);             // dua baris font 700 tanpa stroke:
  txtClean(p, 'ga?', 300, 452 + bob, 56, '#06351f', 184);                // terbaca seketika tanpa crop
  for (let i = 0; i < 3; i++) // titik mengetik berurutan
    p.ell(252 + i * 48, 548 + bob - (Math.floor(f / 8) % 3 === i ? 10 : 0), 14, 14, '#9aa6c8', 5);
  rect(p, 204, 632 + bob, 140, 56, '#ffffff', 7);                        // kolom ketik kosong
  p.ell(382, 660 + bob, 30, 30, '#39c98a', 7);                           // tombol kirim
  p.poly([[372, 660 + bob], [394, 648 + bob], [390, 672 + bob]], '#ffffff', 5); // panah kirim
  p.ell(158, 700 + bob, 52, 86, '#f5c9a0', 10);                          // tangan kiri memegang HP
  p.ell(442, 700 + bob - tap, 52, 86, '#f5c9a0', 10);                    // tangan kanan mengetik
  for (let i = 0; i < 3; i++) {                                          // jari melingkari tepi HP
    p.ell(196, 646 + i * 52 + bob, 20, 15, '#f5c9a0', 7);
    p.ell(404, 646 + i * 52 + bob - tap, 20, 15, '#f5c9a0', 7);
  }
  p.poly([[60, 1040], [110, 780], [190, 760], [210, 1040]], '#e8641e', 9); // lengan kiri oranye
  p.poly([[540, 1040], [490, 780], [410, 760], [390, 1040]], '#e8641e', 9); // lengan kanan oranye
};
// 8. LOOP: duduk tepi kasur -> rebahan, gigi jatuh di kabut mimpi,
// f>=948 persis ECU hook.
const sceneLoop = (f) => (p) => {
  if (f >= 948) return sceneHook(f - 948)(p);
  rect(p, -40, -40, 680, 1080, '#232a55', 2);
  moonWindow(p, 66, 226, 168, 236);
  clock(p, 448, 330, 82, f);
  stringLights(p, f);
  rect(p, -40, 520, 680, 150, '#4a2e6e', 10);
  rect(p, 330, 500, 240, 130, '#cfd6ff', 10);
  breath(p, 450, 548, f, '#9fd8ff', 0.95);
  txt(p, 'hhh…', 450, 462 + 4 * Math.sin(f * 0.22), 44, '#9fd8ff', 170);
  rect(p, -40, 640, 680, 130, '#6a4a9e', 10);
  rect(p, -40, 640, 680, 44, '#8a6ac0', 8);
  p.poly([[-40, 770], [640, 770], [640, 1040], [-40, 1040]], '#5e3d8a', 9);
  const lie = smooth(ramp(f, 880, 947));                                 // duduk -> rebahan
  const sway = 7 * Math.sin(f * 0.16) * (1 - lie);
  rect(p, 72, 548, 230, 118, '#ffffff', 10);                             // bantal kepala hero
  p.ell(238, 662, 120, 22, '#5e3d8a', 5);                                // lekukan matras di bawah badan
  p.line([[238, 660], [lerp(128, 110, lie), lerp(676, 656, lie)]], '#e8641e', 52, false);
  p.line([[lerp(128, 110, lie), lerp(676, 656, lie)], [lerp(122, 84, lie) + sway, lerp(856, 676, lie)]], '#e8641e', 42, false);
  if (lie < 0.7) { p.ell(104 + sway, 884, 48, 18, '#160f24', 8); p.line([[62 + sway, 896], [150 + sway, 896]], '#160f24', 9, false); }
  p.poly([[lerp(196, 150, lie), lerp(430, 578, lie)], [lerp(292, 312, lie), lerp(430, 596, lie)],
          [312, 686], [206, 686]], '#e8641e', 10);                       // torso rebahan menempel matras
  p.ell(lerp(244, 232, lie), lerp(448, 596, lie), 54, 30, '#e8641e', 8); // bahu bulat
  if (lie > 0.45) p.poly([[84, 664], [330, 640], [348, 726], [84, 740]], '#2a6ea8', 8); // selimut menutup kaki rebahan
  headProfile(p, lerp(252, 196, lie), lerp(356, 540, lie), 88, f, 1);   // kepala di atas bantal
  // gigi copot jatuh di kabut mimpi kanan bawah (cliffhanger)
  const drop = ((f - 790) % 72) / 72, gy = 668 + drop * 128, gx = 470 + 20 * Math.sin(f * 0.25);
  for (let i = 0; i < 3; i++) p.ell(360 + i * 110, 900 + (i % 2) * 46, 92, 34, '#3a3f7a', 5);
  p.ell(gx, gy - 72, 80, 28, '#e87a9a', 9);                              // gusi pink di atas mahkota
  p.poly([[gx - 72, gy - 36], [gx - 60, gy - 68], [gx - 28, gy - 76], [gx - 6, gy - 58],
          [gx + 16, gy - 76], [gx + 50, gy - 70], [gx + 72, gy - 38], [gx + 76, gy + 8],
          [gx + 58, gy + 36], [gx + 46, gy + 80], [gx + 20, gy + 86], [gx + 8, gy + 44],
          [gx - 8, gy + 44], [gx - 20, gy + 86], [gx - 46, gy + 80], [gx - 58, gy + 36],
          [gx - 76, gy + 8]], '#ffffff', 11);                            // geraham: mahkota lebar 2 tonjolan,
                                                                          // akar pendek TUMPUL berlekuk, tanpa oval mata
  p.line([[gx - 40, gy - 34], [gx - 16, gy - 12], [gx - 28, gy + 16]], '#c8d2e8', 7, false); // retak gigi
};
const fgFog = (f) => (p) => {
  for (let i = 0; i < 5; i++) {
    const fx = 60 + i * 125 + 24 * Math.sin(f * 0.05 + i * 1.7), fy = 800 + (i % 2) * 80;
    p.ell(fx, fy, 112, 22, i % 2 ? '#272e5c' : '#2e3568', 4);
  }
};
// Susunan lapis rev4: SATU plane scene basis rev2 terukur (x-23,6,
// anchor DECK+0,27, s1,95) -> aktor lampu x-21,2 di depannya. Foreground
// rev3 digambar menyatu di plane yang sama sesudah scene.
export const fxAt = (f, T) => {
  const S = shotAt(f), b = Math.floor(f / 6);
  // rev7: lampu s2,28 + plane z-0,08 menutup bocor tepi kanan 8-10,5dtk
  // (terukur preview rev6 tepi kanan ±97,2% -> hitungan ±102,8%, kiri
  // tetap ±-4,2%); kipas/waspada s2,16 + loop s2,08 rev6, lain s1,95.
  const PS = { lampu: 2.28, kipas: 2.16, waspada: 2.16, loop: 2.08 }[S.id] || 1.95;
  const PZ = S.id === 'lampu' ? -0.08 : 0;
  const SCENE = (draw) => FX(`scene-${b}`, draw, [-23.6, DECK + 0.27, PZ], PS, { order: 4 });
  const both = (a, c) => (p) => { a(p); c(p); };
  switch (S.id) {
    case 'hook': return [SCENE(sceneHook(f))];
    case 'bangun': return [SCENE(sceneBangun(f))];
    case 'lampu': return [SCENE(sceneLampu(f))];
    case 'transisi': return [SCENE(both(sceneTransisi(f), fgPOV(f)))];
    case 'kipas': return [SCENE(sceneKipas(f))];
    case 'waspada': return [SCENE(both(sceneWaspada(f), fgOTS(f)))];
    case 'kirim': return [SCENE(both(sceneKirim(f), fgPhone(f)))];
    case 'loop': return f >= 948 ? [SCENE(sceneHook(f - 948))] : [SCENE(both(sceneLoop(f), fgFog(f)))];
    default: return [];
  }
};
