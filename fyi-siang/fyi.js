// FYI Siang 22 Des 2026 - Jangan Kretek Leher Paksa (estimasi VO ~37 dtk)
// Skit custom engine asli thuann-vn/claude-3d-animated-shorts (stickrig + post).
// GANTI DURASI: ubah SATU konstanta DUR di bawah ke durasi VO final (detik).
// Semua beat memakai fraksi f = t / DUR, jadi timing ikut bergeser proporsional.
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
const DUR = 39.733; // <-- durasi VO final (detik); satu-satunya angka yang diganti
const Q = new URLSearchParams(location.search);
const WW = +(Q.get('w') || 1080), HH = +(Q.get('h') || 1920);
const SEG0 = +(Q.get('seg0') || 0), SEG1 = +(Q.get('seg1') || DUR);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// batas beat (fraksi): hook | A/B | diagram arteri | proses robek | gejala | share/loop
const B = { hook: 0.08, ab: 0.22, diag: 0.45, robek: 0.65, gejala: 0.82 };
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
// ---------- SET ruangan hangat berlapis (pakai ulang set pagi) ----------
// lantai kayu + garis papan (kontak kaki hero terbaca di sini)
box(7.5, 0.12, 7.5, 0x8a5a34, 0, -0.06, 0);
for (let i = -3; i <= 3; i++) box(7.5, 0.015, 0.045, 0x5f3c20, 0, 0.008, i * 0.95);
box(3.6, 0.04, 2.3, 0xb3543f, -0.2, 0.02, 0.75); // karpet di bawah hero
box(7.5, 4.4, 0.16, 0xe8d3ae, 0, 2.2, -2.4);     // dinding belakang krem hangat
box(0.16, 4.4, 7.5, 0xdcc096, -3.2, 2.2, 0);
box(0.16, 4.4, 7.5, 0xd6b98c, 3.2, 2.2, 0);
box(7.5, 0.22, 0.2, 0x9a6a3d, 0, 0.11, -2.28);    // plint
// jendela kiri + matahari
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
// sofa pijat rendah kanan (konteks pijat, rendah y<0.65, tidak menutup wajah)
box(1.5, 0.34, 0.72, 0x4f8a7d, 1.55, 0.32, -0.95, -0.18);
box(1.5, 0.16, 0.78, 0x67a894, 1.55, 0.55, -0.95, -0.18);
box(0.34, 0.14, 0.6, 0xf0eadc, 0.95, 0.68, -0.85, -0.18);   // bantal kepala
for (const [lx, lz] of [[0.95, -1.2], [2.15, -1.2], [0.95, -0.7], [2.15, -0.7]])
  box(0.09, 0.18, 0.09, 0x6e4525, lx, 0.09, lz);
console.log('fyi: room done');
// ---------- PANEL canvas: SELALU di atas/belakang (y>=2.75, z<=-1.5), wajah bebas ----------
function panel(draw, w = 1.9, h = 1.9) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: t, transparent: true }));
  m.visible = false; scene.add(m); return m;
}
// poster anatomi dinding (pengganti kalender/jam pagi): statis di dinding kanan-atas
const poster = panel(g => {
  g.fillStyle = '#fbf7ef'; g.fillRect(150, 60, 724, 904);
  g.strokeStyle = '#7a4f2a'; g.lineWidth = 18; g.strokeRect(150, 60, 724, 904);
  g.textAlign = 'center'; g.fillStyle = '#c0392b'; g.font = '900 92px Anton, sans-serif';
  g.fillText('LEHER', 512, 190);
  // kepala profil + otak + tulang leher + arteri merah
  g.fillStyle = '#f2d5b8'; g.beginPath(); g.arc(512, 420, 165, 0, 7); g.fill();
  g.lineWidth = 12; g.strokeStyle = '#17130f'; g.stroke();
  g.fillStyle = '#e88ca0'; g.beginPath(); g.ellipse(512, 380, 115, 88, 0, 0, 7); g.fill();
  g.strokeStyle = '#b3543f'; g.lineWidth = 8;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(460 + i * 55, 380, 30, 0.4, 5.6); g.stroke(); }
  g.fillStyle = '#f2d5b8'; g.fillRect(452, 560, 120, 240);
  g.fillStyle = '#d9c9a8';
  for (let i = 0; i < 4; i++) g.fillRect(472, 575 + i * 55, 80, 38);
  g.strokeStyle = '#d92323'; g.lineWidth = 20; g.lineCap = 'round';
  for (const sx of [-58, 58]) { g.beginPath(); g.moveTo(512 + sx, 800); g.lineTo(512 + sx, 470); g.stroke(); }
  g.fillStyle = '#17130f'; g.font = '900 54px Anton, sans-serif';
  g.fillText('ARTERI KE OTAK', 512, 905);
}, 1.25, 1.25);
poster.visible = true; poster.position.set(1.5, 3.05, -2.3);
const panelAB = panel(g => {
  g.fillStyle = 'rgba(24,16,10,0.94)'; g.fillRect(40, 250, 944, 524);
  g.strokeStyle = '#ffd166'; g.lineWidth = 16; g.strokeRect(40, 250, 944, 524);
  g.textAlign = 'center';
  g.fillStyle = '#ff8a5c'; g.font = '900 104px Anton, sans-serif';
  g.fillText('A  PIJAT KERAS', 512, 475);
  g.fillStyle = '#9fd8ff'; g.fillText('B  KOMPRES HANGAT', 512, 660);
}, 2.3, 2.3);
const panelDiag = panel(g => {
  g.fillStyle = 'rgba(24,16,10,0.94)'; g.fillRect(30, 90, 964, 844);
  g.strokeStyle = '#ffd166'; g.lineWidth = 16; g.strokeRect(30, 90, 964, 844);
  g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.font = '900 88px Anton, sans-serif';
  g.fillText('2 ARTERI KE OTAK', 512, 215);
  // kepala profil sederhana + otak
  g.fillStyle = '#f2d5b8'; g.beginPath(); g.arc(512, 455, 175, 0, 7); g.fill();
  g.lineWidth = 12; g.strokeStyle = '#17130f'; g.stroke();
  g.fillStyle = '#e88ca0'; g.beginPath(); g.ellipse(512, 415, 122, 94, 0, 0, 7); g.fill();
  g.strokeStyle = '#b3543f'; g.lineWidth = 8;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(455 + i * 58, 415, 32, 0.4, 5.6); g.stroke(); }
  g.fillStyle = '#17130f'; g.beginPath(); g.arc(600, 470, 14, 0, 7); g.fill(); // mata profil
  // leher + ruas tulang belakang
  g.fillStyle = '#f2d5b8'; g.fillRect(445, 600, 134, 260);
  g.fillStyle = '#d9c9a8';
  for (let i = 0; i < 4; i++) g.fillRect(467, 615 + i * 58, 90, 40);
  // dua arteri merah naik ke otak + panah aliran
  g.strokeStyle = '#ff2e2e'; g.lineWidth = 24; g.lineCap = 'round';
  for (const sx of [-72, 72]) {
    g.beginPath(); g.moveTo(512 + sx, 860); g.lineTo(512 + sx, 505); g.stroke();
    g.fillStyle = '#ff2e2e';
    g.beginPath(); g.moveTo(512 + sx, 462); g.lineTo(512 + sx - 30, 522); g.lineTo(512 + sx + 30, 522); g.closePath(); g.fill();
  }
}, 2.4, 2.4);
const panelRobek = panel(g => {
  g.fillStyle = 'rgba(24,16,10,0.94)'; g.fillRect(30, 90, 964, 844);
  g.strokeStyle = '#ff8a5c'; g.lineWidth = 16; g.strokeRect(30, 90, 964, 844);
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '900 84px Anton, sans-serif';
  g.fillText('BEKUAN -> SUMBATAN', 512, 215);
  // tabung arteri zoom: dinding berlapis horizontal
  g.fillStyle = '#c96f7d'; g.beginPath(); g.roundRect(90, 330, 844, 300, 90); g.fill();
  g.fillStyle = '#e8a0ac'; g.beginPath(); g.roundRect(90, 385, 844, 190, 70); g.fill();
  g.fillStyle = '#8f1d2c'; g.beginPath(); g.roundRect(90, 435, 844, 90, 45); g.fill(); // lumen darah
  // lapisan dalam robek: flap terangkat + darah masuk dinding (bercak gelap di dinding atas)
  g.fillStyle = '#5c0f1c'; g.beginPath(); g.ellipse(430, 392, 150, 52, -0.12, 0, 7); g.fill();
  g.fillStyle = '#f4e9c8';
  g.beginPath(); g.moveTo(330, 438); g.lineTo(520, 438); g.lineTo(455, 352); g.closePath(); g.fill();
  g.lineWidth = 8; g.strokeStyle = '#17130f'; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '900 56px Anton, sans-serif';
  g.fillText('LAPISAN ROBEK', 430, 320);
  // bekuan gelap menyumbat lumen kanan
  g.fillStyle = '#2b0a12'; g.beginPath(); g.ellipse(745, 480, 105, 68, 0.15, 0, 7); g.fill();
  g.beginPath(); g.ellipse(690, 445, 55, 40, 0, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.fillText('BEKUAN', 745, 700);
  // panah aliran dari kiri berhenti + tanda X besar di sumbatan
  g.strokeStyle = '#ffd166'; g.lineWidth = 26; g.lineCap = 'round';
  g.beginPath(); g.moveTo(140, 480); g.lineTo(300, 480); g.stroke();
  g.fillStyle = '#ffd166';
  g.beginPath(); g.moveTo(372, 480); g.lineTo(296, 438); g.lineTo(296, 522); g.closePath(); g.fill();
  g.strokeStyle = '#ff2e2e'; g.lineWidth = 34;
  g.beginPath(); g.moveTo(660, 395); g.lineTo(835, 565); g.stroke();
  g.beginPath(); g.moveTo(835, 395); g.lineTo(660, 565); g.stroke();
  g.fillStyle = '#ff8a5c'; g.font = '900 64px Anton, sans-serif';
  g.fillText('ALIRAN KE OTAK TERSUMBAT', 512, 830);
}, 2.4, 2.4);
const panelGejala = panel(g => {
  g.fillStyle = 'rgba(60,10,10,0.95)'; g.fillRect(60, 170, 904, 684);
  g.strokeStyle = '#ff2e2e'; g.lineWidth = 18; g.strokeRect(60, 170, 904, 684);
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '900 108px Anton, sans-serif';
  g.fillText('NYERI HEBAT?', 512, 370);
  g.fillText('PUSING?', 512, 530);
  g.fillStyle = '#ffd166'; g.font = '900 140px Anton, sans-serif';
  g.fillText('KE IGD!', 512, 740);
}, 2.25, 2.25);
console.log('fyi: panels done');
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
    } else if (kind === 'think') {   // A/B + diagram: mata melirik, alis miring
      eye(-150, -70, 76, 92, 34); eye(150, -70, 76, 92, 34);
      brow(-150, -240, 30); brow(150, -262, -18);
      g.strokeStyle = ink; g.lineWidth = 32; g.beginPath(); g.moveTo(-70, 185); g.lineTo(80, 165); g.stroke();
    } else if (kind === 'dizzy') {   // gejala: mata spiral pusing + mulut bergelombang
      for (const s of [-1, 1]) {
        g.strokeStyle = ink; g.lineWidth = 24; g.beginPath();
        for (let a = 0; a < Math.PI * 5; a += 0.25) {
          const r = 8 + a * 7.5, x = s * 150 + Math.cos(a) * r, y = -75 + Math.sin(a) * r;
          a === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
        }
        g.stroke();
      }
      brow(-150, -245, 34); brow(150, -245, -34);
      g.strokeStyle = ink; g.lineWidth = 30; g.beginPath();
      for (let x = -85; x <= 85; x += 10) {
        const y = 185 + Math.sin(x / 26) * 22;
        x === -85 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    } else if (kind === 'relief') {  // share/loop akhir: lega, senyum kecil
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
for (const k of ['wide', 'think', 'dizzy', 'relief', 'normal']) FACES[k] = SR.faceTex(faceDraw(k), false, false);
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
}, V(-0.55, 0, 0.55), 0.15);
const friend = SR.build({
  rick: true, clip: 'idle', at: 0.4, headCol: '#f6f2ea', headR: 0.37, bodyW: 1.55, limbK: 1.05,
  jacket: '#c94f4f', jacket2: '#a83e3e', armCol: '#c94f4f', legCol: '#2b3550',
  shoe: '#e8e2d4', sole: '#f4f1ea', shoeCol: '#e8e2d4', mitten: true, inkPx: 2.8,
  details: ['hoodie', 'pocket', 'strings'], face: faceDraw('normal')
}, V(0.35, 0, -0.05), -0.2);
hero.root.scale.setScalar(0.88); friend.root.scale.setScalar(0.88);
const heroBlob = blobShadow(0.52), friendBlob = blobShadow(0.52);
setFace(hero, 'wide'); setFace(friend, 'normal');
console.log('fyi: characters built', !!hero.faceMesh, !!friend.faceMesh);
// ---------- PROP beat (di luar wajah hero selalu) ----------
// tangan teman di SISI kepala hero (mitten + lengan merah), tidak menutup wajah
function grabHand(side) {
  const grp = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 18), mat(0xf2d5b8));
  palm.scale.set(0.72, 1.15, 1.05); palm.castShadow = true; grp.add(palm);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.62, 18), mat(0xc94f4f));
  sleeve.position.set(side * 0.34, -0.1, -0.22); sleeve.rotation.z = side * 1.15; sleeve.rotation.x = 0.5;
  sleeve.castShadow = true; grp.add(sleeve);
  scene.add(grp); return grp;
}
const grabL = grabHand(-1), grabR = grabHand(1);
// arteri merah menyala di sisi leher hero (tabung vertikal kecil, terlihat dari depan-samping)
const artery = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.36, 16),
  new THREE.MeshBasicMaterial({ color: 0xff2e2e }));
scene.add(artery);
const arteryGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.38, 16),
  new THREE.MeshBasicMaterial({ color: 0xff6b5c, transparent: true, opacity: 0.35 }));
scene.add(arteryGlow);
// tanda larangan merah besar di atas hero
const noSign = new THREE.Group();
const noRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.075, 14, 48),
  new THREE.MeshBasicMaterial({ color: 0xe02323 }));
noRing.castShadow = true; noSign.add(noRing);
const noBar = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.13, 0.09),
  new THREE.MeshBasicMaterial({ color: 0xe02323 }));
noBar.rotation.z = -Math.PI / 4; noSign.add(noBar);
scene.add(noSign);
// bintang pusing berputar di atas kepala hero (beat gejala)
const stars = [];
for (let i = 0; i < 5; i++) {
  const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.085),
    new THREE.MeshBasicMaterial({ color: 0xffd94d }));
  s.visible = false; scene.add(s); stars.push(s);
}
// kompres hangat: handuk oranye melingkari leher bawah, wajah bebas + uap hangat
const compress = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.095, 16, 40), mat(0xe07b39));
compress.rotation.x = Math.PI / 2 - 0.18; compress.castShadow = true; compress.visible = false;
scene.add(compress);
const steam = [];
for (let i = 0; i < 3; i++) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 }));
  s.visible = false; scene.add(s); steam.push(s);
}
// tangan STOP hero (telapak + jari) di samping badan, tidak menutup wajah
const stopHand = new THREE.Group();
const stopPalm = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 18), mat(0xf2d5b8));
stopPalm.scale.set(1, 1.15, 0.45); stopPalm.castShadow = true; stopHand.add(stopPalm);
for (let i = 0; i < 4; i++) {
  const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.17, 10), mat(0xf2d5b8));
  fin.position.set(-0.105 + i * 0.07, 0.22, 0); stopHand.add(fin);
}
stopHand.visible = false; scene.add(stopHand);
console.log('fyi: props done');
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
  og.fillStyle = '#ffd166'; og.font = '900 52px Anton, sans-serif';
  og.fillText('JANGAN KRETEK LEHER!', WW / 2, 126);
  if (f < B.hook || f >= 0.93) {             // hook frame 0 + loop akhir, ditahan
    line('LEHERMU DIPUTAR PAKSA?!', 320, 108, '#ffffff');
    line('ARTERINYA BISA ROBEK', 462, 108, '#ffd166');
  }
}
// ---------- KAMERA: shot 2-3,5 dtk, selalu bergerak (push/pan/ECU) ----------
// [f0, f1, pos0, pos1, target0, target1] — target y ~1.2-1.5 agar wajah hero di frame
const SHOTS = [
  [0.00, 0.08, V(0.15, 1.95, 4.7), V(-0.2, 1.8, 3.15), V(-0.2, 1.4, 0.1), V(-0.5, 1.5, 0.4)],   // ECU hero kaget, teman di belakang
  [0.08, 0.15, V(0.3, 2.1, 5.2), V(0.0, 2.0, 4.7), V(-0.2, 1.5, -0.4), V(-0.35, 1.55, -0.4)],  // A/B panel atas
  [0.15, 0.22, V(-0.05, 2.0, 4.7), V(-0.45, 1.9, 4.2), V(-0.4, 1.5, -0.3), V(-0.55, 1.45, 0.1)], // push hero menunjuk bergantian
  [0.22, 0.34, V(0.2, 2.05, 5.3), V(-0.15, 1.95, 4.9), V(-0.4, 1.5, -0.4), V(-0.55, 1.45, -0.1)], // diagram arteri + hero
  [0.34, 0.45, V(-0.25, 1.95, 4.9), V(-0.5, 1.85, 4.25), V(-0.55, 1.45, -0.1), V(-0.55, 1.4, 0.25)], // push ke leher hero/arteri
  [0.45, 0.55, V(0.25, 2.0, 5.25), V(-0.1, 1.95, 4.9), V(-0.3, 1.5, -0.4), V(-0.45, 1.5, -0.3)],  // panel robek arteri
  [0.55, 0.65, V(-0.1, 1.95, 4.9), V(-0.4, 1.85, 4.3), V(-0.45, 1.5, -0.3), V(-0.55, 1.45, 0.1)], // push bekuan/sumbatan
  [0.65, 0.74, V(0.2, 2.0, 5.1), V(-0.1, 1.9, 4.55), V(-0.35, 1.45, -0.2), V(-0.5, 1.5, 0.2)],    // gejala pusing, panel IGD
  [0.74, 0.82, V(-0.15, 1.9, 4.55), V(0.1, 1.95, 4.95), V(-0.5, 1.5, 0.2), V(-0.3, 1.5, -0.1)],   // goyah + bintang berputar
  [0.82, 0.90, V(0.35, 2.05, 5.3), V(0.1, 1.95, 4.9), V(0, 1.45, -0.2), V(-0.1, 1.45, 0.1)],       // teman masuk, hero STOP
  [0.90, 0.96, V(0.1, 1.95, 4.9), V(-0.1, 1.9, 4.45), V(-0.1, 1.45, 0.1), V(-0.35, 1.45, 0.3)],    // kompres hangat, hero lega
  [0.96, 1.00, V(-0.1, 1.9, 4.45), V(0.15, 1.95, 4.7), V(-0.35, 1.45, 0.3), V(-0.2, 1.4, 0.1)],    // loop = framing frame 0
];
function camAt(f) {
  const s = SHOTS.find(s => f >= s[0] && f < s[1]) || SHOTS[SHOTS.length - 1];
  const k = ease((f - s[0]) / Math.max(0.0001, s[1] - s[0]));
  camera.position.lerpVectors(s[2], s[3], k);
  camera.lookAt(s[4].clone().lerp(s[5], k));
}
// posisi hero per fraksi (x, z, rotY) diinterpolasi halus antar-keyframe
const HERO_KEYS = [
  [0.00, -0.55, 0.55, 0.15], [0.08, -0.55, 0.55, 0.05], [0.22, -0.55, 0.55, 0],
  [0.45, -0.55, 0.55, 0.1], [0.65, -0.55, 0.55, 0.05], [0.82, -0.55, 0.55, 0],
  [0.88, -0.7, 0.55, 0.35], [0.96, -0.6, 0.55, 0.2], [1.00, -0.55, 0.55, 0.15],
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
  lampLight.intensity = 14 + Math.sin(t * 7) * 0.6;
  sunDisc.scale.setScalar(1 + Math.sin(t * 2.2) * 0.04);
  // --- hero: berdiri kontak lantai (y=0 selalu), blob mengikuti ---
  let [hx, hz, hry] = heroKeyAt(f);
  let lean = 0, bob = Math.sin(t * 2.4) * 0.012;
  if (f < B.hook) {                          // kepala seolah mau diputar: goyang kecil, wajah bebas
    hry += Math.sin(t * 9) * 0.06; lean = Math.sin(t * 9) * 0.025;
  } else if (f >= B.hook && f < B.ab) {      // menunjuk A/B bergantian
    const side = Math.floor((f - B.hook) / 0.035) % 2 === 0 ? -1 : 1;
    hry += side * 0.42; lean = side * 0.07;
  } else if (f >= B.ab && f < B.diag) {      // menunjuk lehernya: miring ke sisi arteri
    lean = 0.09 + Math.sin(t * 2.2) * 0.02; hry += 0.18;
  } else if (f >= B.robek && f < B.gejala) { // pusing goyah, kaki tetap kontak lantai
    lean = Math.sin(t * 3.1) * 0.085; hry += Math.sin(t * 1.7) * 0.12;
    bob = Math.abs(Math.sin(t * 3.1)) * 0.015;
  } else if (f >= B.gejala) {                // lega: goyang senang kecil
    lean = Math.sin(t * 2.6) * 0.035; bob = Math.abs(Math.sin(t * 2.6)) * 0.02;
  }
  hero.root.position.set(hx, bob, hz);
  hero.root.rotation.set(0, hry, lean);
  heroBlob.position.set(hx, 0.045, hz);
  heroBlob.scale.setScalar(1 - bob * 1.6);
  setFace(hero,
    f < B.hook ? 'wide' : f < B.diag ? 'think' : f < B.robek ? 'wide' :
    f < B.gejala ? 'dizzy' : 'relief');
  // kepala hero kira-kira (skala 0.88, headR 0.37): pusat y~1.58, leher y~1.12
  const headY = 1.58 + bob, neckY = 1.14 + bob;
  // --- teman: di belakang hero saat hook, keluar kanan, masuk lagi beat share ---
  let frX, frZ, frVisible;
  if (f < B.hook + 0.03) {                   // belakang hero, wajah mengintip di sisi kanan
    const out = ease((f - B.hook) / 0.03);
    frX = lerp(0.35, 2.9, out); frZ = lerp(-0.05, 0.45, out); frVisible = out < 0.99;
  } else if (f >= B.gejala) {                // masuk dari kanan, berhenti saat di-STOP hero
    const frIn = ease((f - B.gejala) / 0.05);
    frX = lerp(2.9, 0.85, frIn); frZ = 0.45; frVisible = frIn > 0.01;
  } else { frX = 2.9; frZ = 0.45; frVisible = false; }
  friend.root.visible = frVisible;
  friend.root.position.set(frX, Math.abs(Math.sin(t * 5.6)) * 0.025, frZ);
  friend.root.rotation.set(0, -0.28, Math.sin(t * 2.6) * 0.03);
  friendBlob.visible = frVisible;
  friendBlob.position.set(frX, 0.045, frZ);
  setFace(friend, f < B.hook ? 'normal' : 'relief');
  // --- tangan teman memegang SISI kepala hero hanya saat hook (wajah tidak tertutup) ---
  const grabK = 1 - ease((f - B.hook) / 0.02);
  grabL.visible = grabR.visible = grabK > 0.01;
  if (grabL.visible) {
    const squeeze = Math.sin(t * 9) * 0.02;
    grabL.position.set(hx - 0.44 + squeeze, headY, hz + 0.02);
    grabR.position.set(hx + 0.44 - squeeze, headY, hz + 0.02);
    grabL.scale.setScalar(Math.max(0.01, grabK)); grabR.scale.setScalar(Math.max(0.01, grabK));
  }
  // --- arteri menyala di sisi kanan leher hero: denyut, paling terang hook/diagram/robek ---
  const artK = (f < B.ab || (f >= B.ab && f < B.gejala)) ? 1 : 0.35;
  const pulse = 1 + Math.sin(t * 6.5) * 0.22;
  artery.visible = arteryGlow.visible = artK > 0.4;
  artery.position.set(hx + 0.21, neckY, hz + 0.16);
  arteryGlow.position.copy(artery.position);
  artery.scale.set(pulse, 1, pulse);
  arteryGlow.scale.set(pulse, 1, pulse);
  arteryGlow.material.opacity = 0.22 + Math.abs(Math.sin(t * 6.5)) * 0.25;
  // --- tanda larangan di atas hero: hook + proses robek ---
  noSign.visible = f < B.hook || (f >= B.diag && f < B.robek);
  noSign.position.set(hx + 0.15, 2.62 + Math.sin(t * 3.2) * 0.04, hz - 0.1);
  noSign.rotation.z = Math.sin(t * 3.2) * 0.06;
  const noS = f < B.hook ? 1 : 0.72;
  noSign.scale.setScalar(noS * (1 + Math.sin(t * 6.5) * 0.03));
  // --- bintang pusing berputar di atas kepala (gejala) ---
  stars.forEach((s, i) => {
    s.visible = f >= B.robek && f < B.gejala;
    const a = t * 2.6 + i * (Math.PI * 2 / 5);
    s.position.set(hx + Math.cos(a) * 0.48, headY + 0.52 + Math.sin(t * 4 + i) * 0.05, hz + Math.sin(a) * 0.3);
    s.rotation.set(t * 3 + i, t * 4, 0);
  });
  // --- kompres hangat + uap (share/loop), wajah bebas ---
  const compK = ease((f - 0.885) / 0.03);
  compress.visible = compK > 0.01;
  compress.position.set(hx, neckY - 0.04, hz + 0.03);
  compress.scale.setScalar(Math.max(0.01, compK));
  steam.forEach((s, i) => {
    s.visible = compress.visible;
    const ph = (t * 0.55 + i / 3) % 1;
    s.position.set(hx - 0.22 + i * 0.22 + Math.sin(t * 3 + i * 2) * 0.03, neckY + 0.12 + ph * 0.42, hz + 0.22);
    s.scale.setScalar(0.6 + ph * 1.1);
    s.material.opacity = 0.42 * (1 - ph) * compK;
  });
  // --- tangan STOP hero menghadap teman (share, sebelum kompres terpasang penuh) ---
  stopHand.visible = f >= B.gejala + 0.015 && f < 0.95;
  stopHand.position.set(hx + 0.62, 1.38 + bob + Math.sin(t * 5) * 0.02, hz + 0.42);
  stopHand.rotation.set(0, 0.35, Math.sin(t * 5) * 0.06);
  // --- panel: atas/belakang, tidak pernah menutup wajah hero ---
  panelAB.visible = f >= B.hook && f < B.ab;
  panelAB.position.set(-0.15, 3.0, -1.55);
  panelDiag.visible = f >= B.ab && f < B.diag;
  panelDiag.position.set(0.05, 2.95, -1.55);
  panelRobek.visible = f >= B.diag && f < B.robek;
  panelRobek.position.set(0.05, 2.95, -1.55);
  panelGejala.visible = f >= B.robek && f < B.gejala;
  panelGejala.position.set(0.1, 3.0, -1.6);
  camAt(f);
  for (const p of [panelAB, panelDiag, panelRobek, panelGejala]) if (p.visible) p.lookAt(camera.position);
  noSign.lookAt(camera.position);
  SR.clipAt(hero, 'idle', 0.4 + t * 0.25);
  if (friend.root.visible) SR.clipAt(friend, 'idle', 0.4 + t * 0.28);
  SR.updateLimbs(hero);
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
