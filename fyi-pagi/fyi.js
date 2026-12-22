// FYI Pagi 22 Des 2026 - Setahun Terasa Menyusut Saat Dewasa (estimasi VO 37-40 dtk)
// Skit custom engine asli thuann-vn/claude-3d-animated-shorts (stickrig + post).
// GANTI DURASI: ubah SATU konstanta DUR di bawah ke durasi VO final (detik).
// Semua beat memakai fraksi f = t / DUR, jadi timing ikut bergeser proporsional.
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
const DUR = 39.229; // <-- durasi VO final (detik); satu-satunya angka yang diganti
const Q = new URLSearchParams(location.search);
const WW = +(Q.get('w') || 1080), HH = +(Q.get('h') || 1920);
const SEG0 = +(Q.get('seg0') || 0), SEG1 = +(Q.get('seg1') || DUR);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// fraksi beat -> detik (untuk log/debug); logika utama memakai f langsung
const B = { hook: 0.07, ab: 0.20, prop: 0.38, rutin: 0.58, libur: 0.72, share: 0.88 };
console.log('fyi: start', WW, HH, SEG0, SEG1, 'DUR', DUR);
try {
  await Promise.race([
    Promise.all([document.fonts.load('900 100px Anton'), document.fonts.load('900 100px Inter')]),
    new Promise(r => setTimeout(r, 4000))
  ]);
} catch (e) {}
console.log('fyi: fonts done');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(WW, HH); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.style.margin = '0'; document.body.appendChild(renderer.domElement);
const overlay = document.createElement('canvas'); overlay.width = WW; overlay.height = HH;
overlay.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none';
document.body.appendChild(overlay);
const og = overlay.getContext('2d');
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x2a1e16);
scene.fog = new THREE.Fog(0x2a1e16, 10, 20);
const camera = new THREE.PerspectiveCamera(42, WW / HH, 0.1, 60);
const SR = await makeStickRig(scene); SR.setInkRes(WW, HH);
console.log('fyi: rig loaded');
const post = makePost({ renderer, scene, camera, W: WW, H: HH });
scene.add(new THREE.HemisphereLight(0xffe3c0, 0x3a2a1c, 1.05));
const sun = new THREE.DirectionalLight(0xffd9a0, 2.4); sun.position.set(-3.5, 4.5, 2.5);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); scene.add(sun);
const lampLight = new THREE.PointLight(0xffb36b, 14, 8, 1.8); lampLight.position.set(2.35, 1.7, -1.4); scene.add(lampLight);
const rim = new THREE.DirectionalLight(0xbfd4ff, 0.9); rim.position.set(2.5, 2.5, -3); scene.add(rim);
const mat = (c, o = {}) => SR.toon(c, { rim: 0.35, kick: 0.25, flat2: true, ...o });
function box(w, h, d, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
function cyl(rt, rb, h, c, x, y, z, seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
// ---------- SET ruangan hangat berlapis ----------
// lantai kayu + garis papan (kontak kaki hero terbaca di sini)
box(7.5, 0.12, 7.5, 0x8a5a34, 0, -0.06, 0);
for (let i = -3; i <= 3; i++) box(7.5, 0.015, 0.045, 0x5f3c20, 0, 0.008, i * 0.95);
box(3.6, 0.04, 2.3, 0xb3543f, -0.2, 0.02, 0.75); // karpet di bawah hero
box(7.5, 4.4, 0.16, 0xe8d3ae, 0, 2.2, -2.4);     // dinding belakang krem hangat
box(0.16, 4.4, 7.5, 0xdcc096, -3.2, 2.2, 0);
box(0.16, 4.4, 7.5, 0xd6b98c, 3.2, 2.2, 0);
box(7.5, 0.22, 0.2, 0x9a6a3d, 0, 0.11, -2.28);    // plint
// jendela kiri + matahari (membesar saat liburan)
box(1.5, 1.9, 0.09, 0x7a4f2a, -2.0, 2.5, -2.3);
box(1.32, 1.72, 0.05, 0xbfe3f2, -2.0, 2.5, -2.24);
const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), new THREE.MeshBasicMaterial({ color: 0xffd94d }));
sunDisc.position.set(-2.3, 2.85, -2.2); scene.add(sunDisc);
box(0.07, 1.72, 0.06, 0x7a4f2a, -2.0, 2.5, -2.19); box(1.32, 0.07, 0.06, 0x7a4f2a, -2.0, 2.5, -2.19);
box(0.32, 2.0, 0.08, 0xc96f4a, -2.82, 2.45, -2.18); box(0.32, 2.0, 0.08, 0xc96f4a, -1.18, 2.45, -2.18);
// rak + buku (lapisan tengah kanan, tidak menutup wajah: jauh di belakang)
box(1.1, 0.07, 0.3, 0x7a4f2a, 2.45, 2.5, -2.2);
for (let i = 0; i < 5; i++) box(0.13, 0.42, 0.22, [0xc94f4f, 0x4f7dc9, 0x53a05a, 0xe0a83c, 0x8a5fb0][i], 2.1 + i * 0.17, 2.75, -2.2);
// lampu lantai kanan
cyl(0.17, 0.21, 0.07, 0x4a3423, 2.5, 0.035, -1.45); cyl(0.035, 0.035, 1.45, 0x4a3423, 2.5, 0.78, -1.45);
const shade = cyl(0.2, 0.29, 0.38, 0xffc98a, 2.5, 1.68, -1.45);
shade.material = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
// tanaman pojok kiri
cyl(0.2, 0.15, 0.34, 0xb3543f, -2.7, 0.17, -1.5);
for (let i = 0; i < 5; i++) {
  const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.62, 10), mat(0x3f8a4d));
  leaf.position.set(-2.7 + Math.cos(i * 1.26) * 0.13, 0.62, -1.5 + Math.sin(i * 1.26) * 0.13);
  leaf.rotation.z = Math.cos(i * 1.26) * 0.45; leaf.castShadow = true; scene.add(leaf);
}
// meja kerja (beat rutinitas) tengah-belakang, rendah
box(1.15, 0.07, 0.55, 0x8a5a34, 0.15, 0.78, -1.85);
box(0.07, 0.78, 0.5, 0x6e4525, -0.35, 0.39, -1.85); box(0.07, 0.78, 0.5, 0x6e4525, 0.65, 0.39, -1.85);
box(0.52, 0.34, 0.04, 0x2b3550, 0.15, 1.0, -1.98);           // monitor
box(0.46, 0.28, 0.02, 0x9fd8ff, 0.15, 1.0, -1.95);
box(0.5, 0.5, 0.08, 0x5b7a8c, 0.15, 0.62, -1.35);             // sandaran kursi
box(0.5, 0.07, 0.45, 0x5b7a8c, 0.15, 0.45, -1.35);
// ranjang mini kiri-belakang (loop rutinitas meja<->ranjang)
box(1.5, 0.22, 0.8, 0x7a4f2a, -1.95, 0.28, -1.8);
box(1.44, 0.18, 0.74, 0xf0eadc, -1.95, 0.47, -1.8);
box(1.0, 0.1, 0.74, 0x4f8a7d, -1.75, 0.58, -1.8);
box(0.42, 0.13, 0.55, 0xffffff, -2.48, 0.6, -1.8);
box(0.09, 0.85, 0.8, 0x6e4525, -2.68, 0.55, -1.8);
// ---------- JAM DINDING: selalu kecepatan NORMAL (kontras kalender ngebut) ----------
const clockG = new THREE.Group(); clockG.position.set(-0.15, 3.3, -2.28); scene.add(clockG);
const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 40), mat(0x8a5a34));
clockRim.rotation.x = Math.PI / 2; clockG.add(clockRim);
const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 40), mat(0xfbf7ef));
clockFace.rotation.x = Math.PI / 2; clockG.add(clockFace);
for (let i = 0; i < 12; i++) {
  const tick = new THREE.Mesh(new THREE.BoxGeometry(0.03, i % 3 === 0 ? 0.09 : 0.05, 0.02), mat(0x333333));
  tick.position.set(Math.sin(i * Math.PI / 6) * 0.29, Math.cos(i * Math.PI / 6) * 0.29, 0.05);
  tick.rotation.z = -i * Math.PI / 6; clockG.add(tick);
}
const handH = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.03), mat(0x141414));
handH.geometry.translate(0, 0.08, 0); handH.position.z = 0.06; clockG.add(handH);
const handM = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.3, 0.03), mat(0xb03030));
handM.geometry.translate(0, 0.12, 0); handM.position.z = 0.07; clockG.add(handM);
// ---------- KALENDER RAKSASA kanan: halaman beterbangan ----------
const calG = new THREE.Group(); calG.position.set(1.02, 2.0, -2.05); scene.add(calG);
const calBack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.5, 0.06), mat(0xfbf7ef));
calBack.castShadow = true; calG.add(calBack);
const calHead = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.08), mat(0xc0392b));
calHead.position.set(0, 0.58, 0.02); calG.add(calHead);
for (const sx of [-0.42, 0.42]) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 8, 20), mat(0x555555));
  ring.position.set(sx, 0.8, 0.02); calG.add(ring);
}
const PAGE_COLS = [0xffd166, 0x9fd8ff, 0xffa8c5, 0xa8e6a1, 0xffc59f, 0xd3b8ff, 0xfff3b0, 0xa0e7e5];
const pages = [];
for (let i = 0; i < 8; i++) {
  const pivot = new THREE.Group(); pivot.position.set(0, 0.42, 0.06 + i * 0.004); calG.add(pivot);
  const m = new THREE.MeshBasicMaterial({ color: PAGE_COLS[i], side: THREE.DoubleSide });
  const page = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 1.08), m);
  page.position.y = -0.54; pivot.add(page);
  // garis tanggal di halaman (kotak-kotak kecil) via strip tipis
  for (let r = 0; r < 4; r++) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.025),
      new THREE.MeshBasicMaterial({ color: 0x8a7a5f, side: THREE.DoubleSide }));
    strip.position.set(0, -0.28 - r * 0.22, 0.002); pivot.add(strip);
  }
  pages.push({ pivot, m, col: new THREE.Color(PAGE_COLS[i]) });
}
const GREY = new THREE.Color(0x9a958c);
// koper liburan (rendah, kanan hero, tidak menutup wajah)
const suit = new THREE.Group(); suit.position.set(0.55, 0, 0.35); scene.add(suit);
const suitBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.8, 0.26), mat(0xe07b39));
suitBody.position.y = 0.44; suitBody.castShadow = true; suit.add(suitBody);
const suitStripe = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.12, 0.28), mat(0xc0392b));
suitStripe.position.y = 0.44; suit.add(suitStripe);
const suitHandle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 24, Math.PI), mat(0x4a3423));
suitHandle.position.y = 0.86; suit.add(suitHandle);
for (const sx of [-0.2, 0.2]) {
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), mat(0x222222));
  wheel.rotation.z = Math.PI / 2; wheel.position.set(sx, 0.06, 0); suit.add(wheel);
}
suit.visible = false;
// kartu warna-warni beterbangan (beat liburan, zona atas saja)
const cards = [];
for (let i = 0; i < 10; i++) {
  const c = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42),
    new THREE.MeshBasicMaterial({ color: PAGE_COLS[i % 8], side: THREE.DoubleSide }));
  c.visible = false; scene.add(c); cards.push(c);
}
console.log('fyi: room done');
// ---------- WAJAH ----------
function faceDraw(kind) {
  return g => {
    g.lineCap = 'round'; g.lineJoin = 'round';
    const ink = '#17130f', wh = '#fbf7ef';
    const eye = (x, y, rx, ry, dx = 14) => {
      g.fillStyle = wh; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
      g.lineWidth = 16; g.strokeStyle = ink; g.stroke();
      g.fillStyle = ink; g.beginPath(); g.arc(x + dx, y + 6, rx * 0.34, 0, 7); g.fill();
    };
    const brow = (x, y, a) => { g.strokeStyle = ink; g.lineWidth = 30; g.beginPath(); g.moveTo(x - 85, y + a); g.lineTo(x + 85, y - a); g.stroke(); };
    if (kind === 'wide') {           // kaget ECU frame 0
      eye(-150, -80, 88, 116); eye(150, -80, 88, 116);
      brow(-150, -262, -46); brow(150, -262, 46);
      g.fillStyle = ink; g.beginPath(); g.ellipse(0, 190, 54, 82, 0, 0, 7); g.fill();
    } else if (kind === 'think') {   // A/B + proporsi: mata melirik, alis miring
      eye(-150, -70, 76, 92, 34); eye(150, -70, 76, 92, 34);
      brow(-150, -240, 30); brow(150, -262, -18);
      g.strokeStyle = ink; g.lineWidth = 32; g.beginPath(); g.moveTo(-70, 185); g.lineTo(80, 165); g.stroke();
    } else if (kind === 'tired') {   // rutinitas: mata setengah, mulut datar
      eye(-150, -60, 80, 58); eye(150, -60, 80, 58);
      g.strokeStyle = ink; g.lineWidth = 30;
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 150 - 88, -118); g.lineTo(s * 150 + 88, -118); g.stroke(); }
      brow(-150, -205, 12); brow(150, -205, -12);
      g.lineWidth = 30; g.beginPath(); g.moveTo(-75, 180); g.lineTo(75, 180); g.stroke();
    } else if (kind === 'happy') {   // liburan: mata lengkung + senyum lebar
      g.strokeStyle = ink; g.lineWidth = 36;
      for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 150, -45, 80, 1.12 * Math.PI, 1.88 * Math.PI); g.stroke(); }
      brow(-150, -235, -26); brow(150, -235, 26);
      g.fillStyle = ink; g.beginPath(); g.arc(0, 110, 105, 0.08 * Math.PI, 0.92 * Math.PI); g.closePath(); g.fill();
      g.fillStyle = '#e88ca0'; g.beginPath(); g.ellipse(0, 185, 58, 30, 0, 0, 7); g.fill();
    } else if (kind === 'relief') {  // share/loop akhir: paham, senyum kecil
      eye(-150, -80, 78, 96); eye(150, -80, 78, 96);
      brow(-150, -240, -20); brow(150, -240, 20);
      g.strokeStyle = ink; g.lineWidth = 34; g.beginPath(); g.arc(0, 95, 105, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    } else {                          // normal
      eye(-150, -75, 74, 92); eye(150, -75, 74, 92);
      brow(-150, -238, -14); brow(150, -238, 14);
      g.strokeStyle = ink; g.lineWidth = 30; g.beginPath(); g.arc(0, 120, 78, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
    }
  };
}
const FACES = {};
for (const k of ['wide', 'think', 'tired', 'happy', 'relief', 'normal']) FACES[k] = SR.faceTex(faceDraw(k), false, false);
console.log('fyi: faces done');
function setFace(c, k) {
  if (c && c.faceMesh && c.faceMesh.material) { c.faceMesh.material.map = FACES[k]; c.faceMesh.material.needsUpdate = true; }
}
// ---------- KARAKTER: semua BERDIRI, kaki di y=0, blob shadow selalu ----------
function blobShadow(r) {
  const b = new THREE.Mesh(new THREE.CircleGeometry(r, 40),
    new THREE.MeshBasicMaterial({ color: 0x2a1a0d, transparent: true, opacity: 0.45 }));
  b.rotation.x = -Math.PI / 2; b.position.y = 0.045; scene.add(b); return b;
}
const hero = SR.build({
  rick: true, clip: 'idle', at: 0.4, headCol: '#f6f2ea', headR: 0.37, bodyW: 1.55, limbK: 1.05,
  jacket: '#2e7d5b', jacket2: '#256b4d', armCol: '#2e7d5b', legCol: '#26324d',
  shoe: '#e8e2d4', sole: '#f4f1ea', shoeCol: '#e8e2d4', mitten: true, inkPx: 2.8,
  details: ['hoodie', 'pocket', 'strings'], face: faceDraw('wide')
}, V(-0.85, 0, 0.55), 0.15);
const kid = SR.build({
  rick: true, clip: 'idle', at: 0.4, headCol: '#f6f2ea', headR: 0.4, bodyW: 1.35, limbK: 0.95,
  jacket: '#e0a83c', jacket2: '#c98f2b', armCol: '#e0a83c', legCol: '#7a4f8c',
  shoe: '#ffffff', sole: '#f4f1ea', shoeCol: '#ffffff', mitten: true, inkPx: 2.8,
  details: ['hoodie', 'pocket'], face: faceDraw('happy')
}, V(-1.7, 0, 0.35), 0.2);
const friend = SR.build({
  rick: true, clip: 'idle', at: 0.4, headCol: '#f6f2ea', headR: 0.37, bodyW: 1.55, limbK: 1.05,
  jacket: '#c94f4f', jacket2: '#a83e3e', armCol: '#c94f4f', legCol: '#2b3550',
  shoe: '#e8e2d4', sole: '#f4f1ea', shoeCol: '#e8e2d4', mitten: true, inkPx: 2.8,
  details: ['hoodie', 'pocket', 'strings'], face: faceDraw('wide')
}, V(2.8, 0, 0.45), -0.3);
hero.root.scale.setScalar(0.88); kid.root.scale.setScalar(0.52); friend.root.scale.setScalar(0.88);
const heroBlob = blobShadow(0.52), kidBlob = blobShadow(0.34), friendBlob = blobShadow(0.52);
setFace(hero, 'wide'); setFace(kid, 'happy'); setFace(friend, 'wide');
console.log('fyi: characters built', !!hero.faceMesh, !!kid.faceMesh, !!friend.faceMesh);
// ---------- PANEL canvas: SELALU di atas/belakang (y>=2.75, z<=-1.5), wajah bebas ----------
function panel(draw, w = 1.9, h = 1.9) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: t, transparent: true }));
  m.visible = false; scene.add(m); return m;
}
const panelAB = panel(g => {
  g.fillStyle = 'rgba(24,16,10,0.94)'; g.fillRect(40, 250, 944, 524);
  g.strokeStyle = '#ffd166'; g.lineWidth = 16; g.strokeRect(40, 250, 944, 524);
  g.textAlign = 'center';
  g.fillStyle = '#ff8a5c'; g.font = '900 104px Anton, sans-serif';
  g.fillText('A  NGEBUT BANGET', 512, 475);
  g.fillStyle = '#9fd8ff'; g.fillText('B  BIASA AJA', 512, 660);
}, 1.55, 1.55);
const panelProp = panel(g => {
  g.fillStyle = 'rgba(24,16,10,0.94)'; g.fillRect(30, 120, 964, 784);
  g.strokeStyle = '#ffd166'; g.lineWidth = 16; g.strokeRect(30, 120, 964, 784);
  g.textAlign = 'center'; g.fillStyle = '#f4e9c8'; g.font = '900 60px Anton, sans-serif';
  g.fillText('SETAHUN = BERAPA % HIDUPMU?', 512, 235);
  // bar anak 10% (panjang) vs dewasa 2,5% (seperempatnya) — skala jujur 4:1
  g.textAlign = 'left'; g.fillStyle = '#ffd166'; g.font = '900 64px Anton, sans-serif';
  g.fillText('UMUR 10', 90, 360);
  g.fillStyle = '#3a2c1c'; g.fillRect(90, 390, 844, 92);
  g.fillStyle = '#ffb703'; g.fillRect(90, 390, 844 * 0.10 * 4, 92); // diskala x4 agar terbaca, rasio tetap
  g.fillStyle = '#ffffff'; g.font = '900 150px Anton, sans-serif'; g.textAlign = 'right';
  g.fillText('10%', 934, 560);
  g.textAlign = 'left'; g.fillStyle = '#9fd8ff'; g.font = '900 64px Anton, sans-serif';
  g.fillText('UMUR 40', 90, 660);
  g.fillStyle = '#3a2c1c'; g.fillRect(90, 690, 844, 92);
  g.fillStyle = '#4f9dc9'; g.fillRect(90, 690, 844 * 0.025 * 4, 92);
  g.fillStyle = '#ffffff'; g.font = '900 150px Anton, sans-serif'; g.textAlign = 'right';
  g.fillText('2,5%', 934, 860);
}, 1.6, 1.6);
const panelRutin = panel(g => {
  g.fillStyle = 'rgba(30,30,34,0.94)'; g.fillRect(90, 300, 844, 424);
  g.strokeStyle = '#9a958c'; g.lineWidth = 14; g.strokeRect(90, 300, 844, 424);
  g.textAlign = 'center'; g.fillStyle = '#cfc9bd'; g.font = '900 104px Anton, sans-serif';
  g.fillText('HARI YANG SAMA', 512, 490);
  g.fillStyle = '#8f8a80'; g.font = '900 84px Anton, sans-serif';
  g.fillText('LAGI... LAGI... LAGI', 512, 630);
}, 1.5, 1.5);
const panelBubble = panel(g => {
  g.fillStyle = '#fbf7ef';
  g.beginPath(); g.roundRect(60, 300, 904, 330, 70); g.fill();
  g.lineWidth = 14; g.strokeStyle = '#17130f'; g.stroke();
  g.beginPath(); g.moveTo(430, 628); g.lineTo(512, 770); g.lineTo(590, 628); g.closePath();
  g.fillStyle = '#fbf7ef'; g.fill(); g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#17130f'; g.font = '900 108px Anton, sans-serif';
  g.fillText('KOK SUDAH', 512, 455);
  g.fillStyle = '#c0392b'; g.fillText('DESEMBER?!', 512, 585);
}, 1.25, 1.25);
console.log('fyi: panels done');
// ---------- OVERLAY: teks utuh auto-fit maxW 980, zona aman atas ----------
function caption(t) {
  const f = t / DUR;
  og.clearRect(0, 0, WW, HH); og.textAlign = 'center';
  const fit = (txt, base, maxW) => {
    let s = base; og.font = '900 ' + s + 'px Anton, sans-serif';
    while (og.measureText(txt).width > maxW && s > 30) { s -= 4; og.font = '900 ' + s + 'px Anton, sans-serif'; }
    return s;
  };
  const line = (txt, y, base, col) => {
    fit(txt, base, 980); og.lineWidth = 18; og.strokeStyle = '#171008';
    og.fillStyle = col; og.strokeText(txt, WW / 2, y); og.fillText(txt, WW / 2, y);
  };
  og.fillStyle = 'rgba(24,16,10,0.55)'; og.fillRect(0, 64, WW, 88);
  og.fillStyle = '#ffd166'; fit('KENAPA SETAHUN TERASA NGEBUT?', 52, 940);
  og.fillText('KENAPA SETAHUN TERASA NGEBUT?', WW / 2, 126);
  if (f < B.hook || f >= B.share) {           // hook frame 0 + loop akhir, ditahan
    line('SETAHUNMU MENYUSUT!', 320, 108, '#ffffff');
    line('JAMNYA TIDAK BERUBAH', 462, 108, '#ffd166');
  } else if (f >= B.rutin && f < B.libur) {
    line('HAL BARU = INGATAN BARU', 320, 96, '#ffffff');
  }
}
// ---------- KAMERA: shot 2-3,5 dtk, selalu bergerak (push/pan/ECU) ----------
// [f0, f1, pos0, pos1, target0, target1] — target y ~1.2-1.5 agar wajah hero di frame
const SHOTS = [
  [0.00, 0.07, V(0.1, 1.9, 4.6), V(-0.25, 1.75, 3.1), V(-0.3, 1.35, 0), V(-0.7, 1.45, 0.3)],   // ECU hero kaget + kalender kanan
  [0.07, 0.14, V(0.3, 2.1, 5.2), V(0.0, 2.0, 4.7), V(-0.2, 1.5, -0.4), V(-0.3, 1.55, -0.4)],  // A/B panel atas
  [0.14, 0.20, V(-0.1, 2.0, 4.7), V(-0.45, 1.9, 4.2), V(-0.4, 1.5, -0.3), V(-0.6, 1.45, 0)],  // push hero menunjuk
  [0.20, 0.29, V(0.2, 2.05, 5.3), V(-0.15, 1.95, 4.9), V(-0.5, 1.45, -0.4), V(-0.7, 1.4, -0.2)], // anak vs dewasa + panel
  [0.29, 0.38, V(-0.3, 1.95, 4.9), V(-0.55, 1.85, 4.3), V(-0.7, 1.4, -0.2), V(-0.8, 1.4, 0.1)],   // push angka 2,5%
  [0.38, 0.48, V(0.25, 2.0, 5.2), V(-0.2, 1.95, 5.0), V(-0.3, 1.3, -0.6), V(-0.6, 1.3, -0.6)],    // rutinitas pan kiri
  [0.48, 0.58, V(-0.2, 1.95, 5.0), V(0.15, 2.0, 5.2), V(-0.6, 1.3, -0.6), V(-0.2, 1.35, -0.6)],    // rutinitas pan balik
  [0.58, 0.65, V(0.1, 2.0, 5.0), V(-0.2, 1.9, 4.4), V(-0.4, 1.4, -0.2), V(-0.6, 1.45, 0.1)],       // liburan push-in
  [0.65, 0.72, V(-0.2, 1.9, 4.4), V(0.05, 2.0, 4.9), V(-0.6, 1.45, 0.1), V(-0.3, 1.5, -0.2)],       // kartu beterbangan
  [0.72, 0.80, V(0.35, 2.05, 5.3), V(0.1, 1.95, 4.9), V(0, 1.45, -0.2), V(-0.1, 1.45, 0)],          // teman masuk kanan
  [0.80, 0.88, V(0.1, 1.95, 4.9), V(-0.15, 1.9, 4.5), V(-0.1, 1.45, 0), V(-0.3, 1.45, 0.1)],         // gelembung Desember
  [0.88, 1.00, V(-0.15, 1.9, 4.5), V(0.1, 1.9, 4.6), V(-0.3, 1.4, 0.1), V(-0.3, 1.35, 0)],          // loop = framing frame 0
];
function camAt(f) {
  const s = SHOTS.find(s => f >= s[0] && f < s[1]) || SHOTS[SHOTS.length - 1];
  const k = ease((f - s[0]) / Math.max(0.0001, s[1] - s[0]));
  camera.position.lerpVectors(s[2], s[3], k); camera.position.z += 1.15; camera.position.x *= 0.7;
  camera.lookAt(s[4].clone().lerp(s[5], k));
}
// posisi hero per fraksi (x, z, rotY) diinterpolasi halus antar-keyframe
const HERO_KEYS = [
  [0.00, -0.62, 0.55, 0.18], [0.07, -0.62, 0.55, 0.1], [0.20, -0.62, 0.55, 0],
  [0.24, -0.3, 0.5, -0.15], [0.38, -0.3, 0.5, -0.1], [0.42, -0.85, 0.45, 0],
  [0.58, -0.85, 0.5, 0.05], [0.62, -0.8, 0.55, 0.15], [0.72, -0.9, 0.55, 0.3],
  [0.88, -0.68, 0.55, 0.25], [0.93, -0.62, 0.55, 0.18], [1.00, -0.62, 0.55, 0.18],
];
function heroKeyAt(f) {
  for (let i = 0; i < HERO_KEYS.length - 1; i++) {
    const a = HERO_KEYS[i], b = HERO_KEYS[i + 1];
    if (f >= a[0] && f <= b[0]) {
      const k = ease((f - a[0]) / Math.max(0.0001, b[0] - a[0]));
      return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)];
    }
  }
  const L = HERO_KEYS[HERO_KEYS.length - 1]; return [L[1], L[2], L[3]];
}
function renderAt(t) {
  const f = clamp(t / DUR, 0, 1);
  // --- kalender: ngebut di hook/loop, lambat+abu di rutinitas, sedang di liburan ---
  const rutinK = ease((f - 0.36) / 0.05) * (1 - ease((f - 0.56) / 0.05));
  const liburK = ease((f - 0.57) / 0.04) * (1 - ease((f - 0.71) / 0.04));
  const calSpeed = (f < B.hook || f >= B.share) ? 3.2 : f < B.prop ? 1.1 : f < B.rutin ? 0.22 : f < B.libur ? 1.4 : 0.7;
  pages.forEach((p, i) => {
    const ph = (t * calSpeed * 0.55 + i / pages.length) % 1;
    p.pivot.rotation.x = -Math.PI * 0.92 * ease(ph);
    p.m.color.copy(p.col).lerp(GREY, rutinK * 0.92);
  });
  calG.rotation.z = Math.sin(t * (calSpeed > 2 ? 9 : 1.2)) * (calSpeed > 2 ? 0.012 : 0.003);
  // --- jam dinding: SELALU normal, tidak ikut ngebut ---
  handM.rotation.z = -0.9 - t * 0.35; handH.rotation.z = -2.4 - t * 0.03;
  lampLight.intensity = 14 + Math.sin(t * 7) * 0.6;
  sunDisc.scale.setScalar(1 + liburK * 0.85 + Math.sin(t * 2.2) * 0.04);
  // --- hero: berdiri kontak lantai (y=0 selalu), blob mengikuti ---
  let [hx, hz, hry] = heroKeyAt(f);
  let lean = 0, bob = Math.sin(t * 2.4) * 0.012;
  if (f >= B.hook && f < B.ab) {           // menunjuk A/B bergantian
    const side = Math.floor((f - B.hook) / 0.0325) % 2 === 0 ? -1 : 1;
    hry += side * 0.42; lean = side * 0.07;
  } else if (f >= B.prop && f < B.rutin) { // loop meja<->ranjang di foreground
    hx = -0.65 + Math.sin((f - B.prop) / (B.rutin - B.prop) * Math.PI * 4) * 0.55;
    hry = Math.cos((f - B.prop) / (B.rutin - B.prop) * Math.PI * 4) > 0 ? 0.55 : -0.55;
    bob = Math.abs(Math.sin(t * 5.2)) * 0.03;
  } else if (f >= B.rutin && f < B.libur) { // liburan: goyang senang, kaki tetap kontak
    lean = Math.sin(t * 3.4) * 0.06; bob = Math.abs(Math.sin(t * 3.4)) * 0.025;
  }
  hero.root.position.set(hx, bob, hz);
  hero.root.rotation.set(0, hry, lean);
  heroBlob.position.set(hx, 0.045, hz);
  heroBlob.scale.setScalar(1 - bob * 1.6);
  setFace(hero,
    f < B.hook ? 'wide' : f < B.ab ? 'think' : f < B.prop ? 'think' :
    f < B.rutin ? 'tired' : f < B.libur ? 'happy' : f < B.share ? 'relief' : 'wide');
  // --- anak kecil: hanya beat proporsi, kiri, kontak lantai ---
  const kidK = ease((f - 0.20) / 0.03) * (1 - ease((f - 0.355) / 0.025));
  kid.root.visible = kidK > 0.01;
  kid.root.scale.setScalar(0.52 * Math.max(0.01, kidK));
  kid.root.position.set(kidK > 0.01 ? -1.45 : 12, Math.abs(Math.sin(t * 4.2)) * 0.02, 0.35);
  kid.root.rotation.set(0, 0.25 + Math.sin(t * 1.8) * 0.1, Math.sin(t * 4.2) * 0.04);
  kidBlob.visible = kid.root.visible;
  kidBlob.position.set(-1.45, 0.045, 0.35); kidBlob.scale.setScalar(Math.max(0.01, kidK));
  // --- teman: masuk kanan beat share, keluar saat loop ---
  const frIn = ease((f - 0.72) / 0.04), frOut = ease((f - 0.885) / 0.03);
  const frX = lerp(2.8, 0.72, frIn) + frOut * 1.9;
  friend.root.visible = frIn > 0.01 && frOut < 0.99;
  friend.root.position.set(friend.root.visible ? frX : 12, Math.abs(Math.sin(t * 5.6)) * 0.025 * (frIn < 1 || frOut > 0 ? 1 : 0.3), 0.45);
  friend.root.rotation.set(0, -0.32, Math.sin(t * 2.6) * 0.03);
  friendBlob.visible = friend.root.visible;
  friendBlob.position.set(frX, 0.045, 0.45);
  setFace(friend, f < 0.80 ? 'wide' : 'think');
  // --- koper + kartu liburan (kartu hanya zona atas y>2.1) ---
  suit.visible = f >= 0.565 && f < B.libur + 0.01;
  suit.position.set(0.38, Math.abs(Math.sin(t * 3.4)) * 0.02, 0.35);
  suit.rotation.y = -0.25 + Math.sin(t * 1.7) * 0.06;
  cards.forEach((c, i) => {
    c.visible = liburK > 0.02;
    const a = t * (0.55 + i * 0.045) + i * 0.63;
    c.position.set(Math.cos(a) * (1.15 + (i % 3) * 0.4), 2.55 + Math.sin(t * 1.3 + i * 1.7) * 0.42, -0.7 + Math.sin(a) * 0.55);
    c.rotation.set(Math.sin(t * 2.1 + i) * 0.7, a, Math.cos(t * 1.8 + i) * 0.5);
    c.scale.setScalar(Math.max(0.01, liburK));
  });
  // --- panel: atas/belakang, tidak pernah menutup wajah hero ---
  panelAB.visible = f >= B.hook && f < B.ab;
  panelAB.position.set(0, 2.85, -1.7);
  panelProp.visible = f >= B.ab && f < B.prop;
  panelProp.position.set(0, 2.8, -1.7);
  panelRutin.visible = f >= 0.42 && f < 0.56;
  panelRutin.position.set(0, 2.9, -1.7);
  panelBubble.visible = f >= 0.755 && f < B.share;
  panelBubble.position.set(0.45, 2.95, -0.7); // di atas kepala teman, ekor menunjuk dia
  camAt(f);
  for (const p of [panelAB, panelProp, panelRutin, panelBubble]) if (p.visible) p.lookAt(camera.position);
  SR.clipAt(hero, 'idle', 0.4 + t * 0.25);
  if (kid.root.visible) SR.clipAt(kid, 'idle', 0.4 + t * 0.4);
  if (friend.root.visible) SR.clipAt(friend, 'idle', 0.4 + t * 0.28);
  SR.updateLimbs(hero);
  if (kid.root.visible) SR.updateLimbs(kid);
  if (friend.root.visible) SR.updateLimbs(friend);
  caption(t);
  post.render();
}
const comp = document.createElement('canvas'); comp.width = WW; comp.height = HH;
const cg = comp.getContext('2d');
window.DUR = SEG1 - SEG0;
let firstFrame = true;
window.frame = t => {
  if (firstFrame) { console.log('fyi: first frame', t); firstFrame = false; }
  renderAt(SEG0 + t);
  cg.drawImage(renderer.domElement, 0, 0, WW, HH);
  cg.drawImage(overlay, 0, 0, WW, HH);
  return comp.toDataURL('image/jpeg', 0.96);
};
console.log('fyi: ready');
window.__ready = true;
window.ready = true;
