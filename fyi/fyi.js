// FYI Horor Tubuh #3 - Kasur Terasa Diduduki Padahal Sendirian (36.07s)
// Skit custom engine asli thuann-vn/claude-3d-animated-shorts (stickrig + post).
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
const Q = new URLSearchParams(location.search);
const WW = +(Q.get('w') || 1080), HH = +(Q.get('h') || 1920);
const SEG0 = +(Q.get('seg0') || 0), SEG1 = +(Q.get('seg1') || 36.07);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
for (const [fam, url] of [['Anton', './film/Anton.ttf'], ['InterB', './film/Inter-Black.otf']]) {
  try { const f = new FontFace(fam, `url(${url})`); await f.load(); document.fonts.add(f); } catch (e) {}
}
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(WW, HH); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.style.margin = '0'; document.body.appendChild(renderer.domElement);
const overlay = document.createElement('canvas'); overlay.width = WW; overlay.height = HH;
overlay.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none';
document.body.appendChild(overlay);
const og = overlay.getContext('2d');
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b1020);
scene.fog = new THREE.Fog(0x0b1020, 9, 18);
const camera = new THREE.PerspectiveCamera(42, WW / HH, 0.1, 60);
const SR = await makeStickRig(scene); SR.setInkRes(WW, HH);
const post = makePost({ renderer, scene, camera, W: WW, H: HH });
scene.add(new THREE.HemisphereLight(0x8fb4ff, 0x1a140f, 0.9));
const moon = new THREE.DirectionalLight(0xa9c6ff, 2.2); moon.position.set(-3.5, 4.5, 2.5);
moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); scene.add(moon);
const lampLight = new THREE.PointLight(0xffb36b, 14, 7, 1.8); lampLight.position.set(2.15, 1.55, -1.55); scene.add(lampLight);
const rim = new THREE.DirectionalLight(0xbfd4ff, 1.1); rim.position.set(2.5, 2.5, -3); scene.add(rim);
const mat = (c, o = {}) => SR.toon(c, { rim: 0.35, kick: 0.25, flat2: true, ...o });
function box(w, h, d, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
function cyl(rt, rb, h, c, x, y, z, seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
// ---- kamar kos malam ----
box(7, 0.12, 7, 0x4a3423, 0, -0.06, 0);
for (let i = -3; i <= 3; i++) box(7, 0.015, 0.045, 0x2e1f14, 0, 0.008, i * 0.95);
box(7, 4.2, 0.16, 0x2b3550, 0, 2.1, -2.35);
box(0.16, 4.2, 7, 0x232c44, -3.1, 2.1, 0);
box(0.16, 4.2, 7, 0x202943, 3.1, 2.1, 0);
box(3.4, 0.05, 2.4, 0x5b2d3a, 0.15, 0.03, 0.75);
box(1.55, 1.9, 0.09, 0x101a30, -1.85, 2.35, -2.24);
box(1.35, 1.7, 0.05, 0x16264a, -1.85, 2.35, -2.18);
const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(0.27, 40), new THREE.MeshBasicMaterial({ color: 0xf4ecd2 }));
moonDisc.position.set(-2.15, 2.75, -2.14); scene.add(moonDisc);
box(0.07, 1.7, 0.06, 0x0d1426, -1.85, 2.35, -2.13); box(1.35, 0.07, 0.06, 0x0d1426, -1.85, 2.35, -2.13);
box(0.34, 2.0, 0.08, 0x3d2b52, -2.72, 2.3, -2.12); box(0.34, 2.0, 0.08, 0x3d2b52, -0.98, 2.3, -2.12);
box(0.95, 2.25, 0.1, 0x3a2a1c, 2.35, 1.13, -2.24);
cyl(0.045, 0.045, 0.08, 0xd9b36a, 2.02, 1.08, -2.16).rotation.x = Math.PI / 2;
box(0.92, 1.25, 0.05, 0xd8d2c2, 0.75, 2.55, -2.24);
box(1.25, 0.09, 0.62, 0x5a3d24, 2.05, 0.82, -1.62);
box(0.09, 0.82, 0.55, 0x45301c, 1.52, 0.41, -1.62); box(0.09, 0.82, 0.55, 0x45301c, 2.58, 0.41, -1.62);
cyl(0.16, 0.2, 0.08, 0x222222, 2.18, 0.91, -1.62); cyl(0.035, 0.035, 0.5, 0x222222, 2.18, 1.18, -1.62);
const shade = cyl(0.19, 0.27, 0.34, 0xffc98a, 2.18, 1.52, -1.62);
shade.material = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
const clockG = new THREE.Group(); clockG.position.set(1.15, 3.05, -2.2); scene.add(clockG);
const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 40), mat(0xf2ead8));
clockFace.rotation.x = Math.PI / 2; clockG.add(clockFace);
const handH = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.2, 0.03), mat(0x141414));
handH.geometry.translate(0, 0.08, 0); handH.position.z = 0.06; clockG.add(handH);
const handM = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.29, 0.03), mat(0xb03030));
handM.geometry.translate(0, 0.12, 0); handM.position.z = 0.07; clockG.add(handM);
// kasur + lekukan jelas di tepi kanan
box(2.15, 0.28, 3.15, 0x4b3320, -0.15, 0.22, -0.15);
box(2.0, 0.3, 3.0, 0xb9c4d6, -0.15, 0.5, -0.15);
box(2.02, 0.1, 3.02, 0x8fa3c4, -0.15, 0.67, -0.15);
box(1.15, 0.22, 0.68, 0xf0eadc, -0.45, 0.78, -1.28);
const blanket = box(1.55, 0.16, 1.75, 0x2e7d6b, -0.42, 0.76, 0.48);
box(1.55, 0.07, 0.3, 0x35937f, -0.42, 0.86, -0.32);
const dent = new THREE.Mesh(new THREE.SphereGeometry(0.52, 36, 18),
  new THREE.MeshBasicMaterial({ color: 0x10131f, transparent: true, opacity: 0.55 }));
dent.scale.set(1, 0.16, 1); dent.position.set(0.58, 0.74, 0.28); scene.add(dent);
const dentRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 10, 48),
  new THREE.MeshBasicMaterial({ color: 0x2a3350 }));
dentRing.rotation.x = Math.PI / 2; dentRing.scale.set(1, 1, 0.35); dentRing.position.set(0.58, 0.75, 0.28); scene.add(dentRing);
const blob = new THREE.Mesh(new THREE.CircleGeometry(0.62, 40),
  new THREE.MeshBasicMaterial({ color: 0x05070d, transparent: true, opacity: 0.5 }));
blob.rotation.x = -Math.PI / 2; blob.position.set(0.62, 0.735, 0.3); scene.add(blob);
// ---- wajah: koordinat canvas 1024, origin di tengah (sesuai faceTex engine) ----
function faceDraw(kind) {
  return g => {
    g.lineCap = 'round'; g.lineJoin = 'round';
    const ink = '#17130f', wh = '#fbf7ef';
    const eye = (x, y, rx, ry, pupil = true) => {
      g.fillStyle = wh; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
      g.lineWidth = 16; g.strokeStyle = ink; g.stroke();
      if (pupil) { g.fillStyle = ink; g.beginPath(); g.arc(x + 14, y + 6, rx * 0.34, 0, 7); g.fill(); }
    };
    const brow = (x, y, a) => { g.strokeStyle = ink; g.lineWidth = 30; g.beginPath(); g.moveTo(x - 85, y + a); g.lineTo(x + 85, y - a); g.stroke(); };
    if (kind === 'sleep' || kind === 'pretend') {
      g.strokeStyle = ink; g.lineWidth = 34;
      for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 150, -70, 78, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
      g.beginPath(); g.arc(0, 150, 62, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke();
      if (kind === 'pretend') { brow(-150, -215, -34); brow(150, -215, 34); }
    } else if (kind === 'wide' || kind === 'pale') {
      eye(-150, -80, 86, 112); eye(150, -80, 86, 112);
      brow(-150, -255, -42); brow(150, -255, 42);
      g.fillStyle = ink; g.beginPath(); g.ellipse(0, 185, 52, 78, 0, 0, 7); g.fill();
      if (kind === 'pale') { g.strokeStyle = 'rgba(90,120,180,0.8)'; g.lineWidth = 22;
        for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 150, 55, 82, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } }
    } else if (kind === 'relief') {
      eye(-150, -80, 78, 96); eye(150, -80, 78, 96);
      g.strokeStyle = ink; g.lineWidth = 34; g.beginPath(); g.arc(0, 95, 105, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    } else { // dark: mata putih kecil di kepala hitam
      g.fillStyle = wh;
      for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 135, -70, 44, 62, 0, 0, 7); g.fill(); }
      g.strokeStyle = wh; g.lineWidth = 26; g.beginPath(); g.arc(0, 210, 95, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke();
    }
  };
}
const FACES = {};
for (const k of ['sleep', 'pretend', 'wide', 'pale', 'relief', 'dark']) FACES[k] = SR.faceTex(faceDraw(k), false, true);
function setFace(c, k) {
  if (c && c.faceMesh && c.faceMesh.material) { c.faceMesh.material.map = FACES[k]; c.faceMesh.material.needsUpdate = true; }
}
// ---- karakter: mode rick engine asli, opsi lengkap ----
const hero = SR.build({
  rick: true, clip: 'idle', at: 0.4, headCol: '#f6f2ea', headR: 0.37, bodyW: 1.55, limbK: 1.05,
  jacket: '#2e7d5b', jacket2: '#256b4d', armCol: '#2e7d5b', legCol: '#26324d',
  shoe: '#e8e2d4', sole: '#f4f1ea', shoeCol: '#e8e2d4', mitten: true, inkPx: 2.6,
  details: ['hoodie', 'pocket', 'strings'], face: faceDraw('wide')
}, V(-0.45, 0.82, 0.25), 0);
const figure = SR.build({
  rick: true, clip: 'idle', at: 0.4, headR: 0.44, bodyW: 2.05, limbK: 1.2,
  jacket: '#11131c', jacket2: '#0c0e16', armCol: '#11131c', legCol: '#0c0e16',
  shoe: '#0c0e16', sole: '#0c0e16', shoeCol: '#0c0e16', mitten: '#11131c', inkPx: 2.8,
  details: ['hoodie'], face: faceDraw('dark')
}, V(0.62, 0.18, 0.28), -0.22);
hero.root.scale.setScalar(0.84); figure.root.scale.setScalar(1.02);
const figMats = [];
figure.root.traverse(m => {
  if (m.isMesh && m.material && m.material.isMaterial) {
    m.material = m.material.clone(); m.material.transparent = true; figMats.push(m.material);
  }
});
setFace(hero, 'wide'); setFace(figure, 'dark');
// ---- panel diagram ----
function panel(draw) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7),
    new THREE.MeshBasicMaterial({ map: t, transparent: true }));
  m.visible = false; scene.add(m); return m;
}
const panelAB = panel(g => {
  g.fillStyle = 'rgba(10,14,28,0.92)'; g.fillRect(60, 240, 904, 544);
  g.strokeStyle = '#f4e9c8'; g.lineWidth = 14; g.strokeRect(60, 240, 904, 544);
  g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.font = '900 150px Anton, sans-serif';
  g.fillText('A  BANGUN', 512, 470); g.fillStyle = '#9fd8ff'; g.fillText('B  PURA-PURA', 512, 660);
});
const panelBrain = panel(g => {
  g.fillStyle = 'rgba(10,14,28,0.92)'; g.fillRect(60, 140, 904, 744);
  g.strokeStyle = '#f4e9c8'; g.lineWidth = 14; g.strokeRect(60, 140, 904, 744);
  g.fillStyle = '#e88ca0'; g.beginPath(); g.ellipse(512, 470, 250, 185, 0, 0, 7); g.fill();
  g.strokeStyle = '#8c3b52'; g.lineWidth = 18;
  for (const [x, y, r] of [[420, 420, 70], [590, 400, 60], [500, 530, 75], [650, 520, 55]]) {
    g.beginPath(); g.arc(x, y, r, 0.3, 4.6); g.stroke();
  }
  g.fillStyle = '#ffd166'; g.font = '900 120px Anton, sans-serif'; g.textAlign = 'center';
  g.fillText('ALARM OTAK', 512, 800);
  g.strokeStyle = '#ff5252'; g.lineWidth = 26;
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
    g.beginPath(); g.moveTo(512 + Math.sin(a) * 300, 470 - Math.cos(a) * 240);
    g.lineTo(512 + Math.sin(a) * 380, 470 - Math.cos(a) * 320); g.stroke();
  }
});
const panelChart = panel(g => {
  g.fillStyle = 'rgba(10,14,28,0.92)'; g.fillRect(60, 140, 904, 744);
  g.strokeStyle = '#f4e9c8'; g.lineWidth = 14; g.strokeRect(60, 140, 904, 744);
  g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.font = '900 130px Anton, sans-serif';
  g.fillText('1 DARI 4 ORANG', 512, 300);
  for (let i = 0; i < 4; i++) {
    const x = 212 + i * 200, hot = i === 0;
    g.fillStyle = hot ? '#ff5252' : '#5b6b8c';
    g.beginPath(); g.arc(x, 480, 62, 0, 7); g.fill();
    g.fillRect(x - 58, 555, 116, 190);
  }
  g.fillStyle = '#f4e9c8'; g.font = '900 74px Anton, sans-serif';
  g.fillText('HALUSINASI HIPNAGOGIK', 512, 840);
});
// ---- overlay teks ----
function caption(t) {
  og.clearRect(0, 0, WW, HH); og.textAlign = 'center';
  og.fillStyle = 'rgba(5,8,18,0.55)'; og.fillRect(0, 70, WW, 92);
  og.fillStyle = '#ffd166'; og.font = '900 54px Anton, sans-serif';
  og.fillText('HOROR TUBUH #3', WW / 2, 135);
  const title = (t < 2.4) || (t >= 34.2);
  if (title) {
    og.font = '900 118px Anton, sans-serif'; og.lineWidth = 18; og.strokeStyle = '#0a0d18';
    og.fillStyle = '#ffffff';
    og.strokeText('KASURMU DIDUDUKI', WW / 2, 330); og.fillText('KASURMU DIDUDUKI', WW / 2, 330);
    og.fillStyle = '#ff5252';
    og.strokeText('PADAHAL SENDIRIAN', WW / 2, 470); og.fillText('PADAHAL SENDIRIAN', WW / 2, 470);
  }
  let cap = '';
  if (t >= 2.4 && t < 7.5) cap = 'BANGUN... ATAU PURA-PURA TIDUR?';
  else if (t >= 7.5 && t < 15) cap = 'OTAKMU SETENGAH TIDUR';
  else if (t >= 15 && t < 23) cap = 'ALARM OTAK BERBUNYI';
  else if (t >= 23 && t < 29) cap = '1 DARI 4 ORANG MENGALAMINYA';
  else if (t >= 29 && t < 33) cap = 'CUMA HALUSINASI... KAN?';
  else if (t >= 33 && t < 34.2) cap = 'TAPI KASURNYA...';
  if (cap) {
    og.font = '900 72px Anton, sans-serif'; og.lineWidth = 14; og.strokeStyle = '#0a0d18';
    og.fillStyle = '#ffffff'; og.strokeText(cap, WW / 2, HH - 170); og.fillText(cap, WW / 2, HH - 170);
  }
}
// ---- timeline 36.07 detik ----
function renderAt(t) {
  const sitUp = t < 2.4 ? 0 : t < 7.5 ? (Math.floor((t - 2.4) / 1.275) % 2 === 0 ? ease(((t - 2.4) % 1.275) / 0.5) : 1 - ease(((t - 2.4) % 1.275) / 0.5))
    : t < 29 ? 0.12 : t < 33 ? ease((t - 29) / 2) : 1 - ease((t - 33) / 1.6);
  hero.root.rotation.x = lerp(-Math.PI / 2, -0.12, sitUp);
  hero.root.position.set(-0.45, lerp(0.82, 0.62, sitUp), lerp(0.25, -0.55, sitUp));
  hero.root.rotation.y = lerp(0, 0.35, sitUp);
  setFace(hero, t < 2.4 ? 'wide' : t < 7.5 ? (sitUp > 0.5 ? 'wide' : 'pretend')
    : t < 23 ? 'pale' : t < 29 ? 'wide' : t < 33 ? 'relief' : 'wide');
  let figOp = 1, figScale = 1;
  if (t >= 7.5 && t < 15) figScale = 1 + 0.22 * ease((t - 7.5) / 7.5);
  else if (t >= 15) figScale = 1.22;
  if (t >= 23 && t < 29) figOp = 1 - 0.88 * ease((t - 23) / 6);
  else if (t >= 29 && t < 33) figOp = 0;
  else if (t >= 33) figOp = ease((t - 33) / 2.2);
  figure.root.visible = figOp > 0.01;
  figure.root.scale.setScalar(1.02 * figScale);
  figure.root.position.set(0.62, 0.18, 0.28);
  figure.root.rotation.y = -0.22 + Math.sin(t * 0.7) * 0.05;
  for (const m of figMats) m.opacity = figOp;
  const dentK = figOp * (1 + 0.07 * Math.sin(t * 2.2));
  dent.scale.set(Math.max(0.01, dentK), 0.16, Math.max(0.01, dentK));
  dentRing.scale.set(Math.max(0.01, dentK), Math.max(0.01, dentK), 0.35);
  blob.scale.setScalar(Math.max(0.01, figOp * figScale));
  blob.material.opacity = 0.5 * figOp;
  const clockSpeed = (t >= 7.5 && t < 15) ? 14 : 1;
  handM.rotation.z = -t * clockSpeed * 0.5; handH.rotation.z = -2.4 - t * clockSpeed * 0.04;
  lampLight.intensity = 14 + Math.sin(t * 13) * ((t >= 33) ? 3.2 : 0.7);
  panelAB.visible = t >= 2.4 && t < 7.5;
  panelBrain.visible = t >= 15 && t < 23;
  panelChart.visible = t >= 23 && t < 29;
  panelAB.position.set(1.15, 2.15, -1.7);
  panelBrain.position.set(1.05, 2.0, -1.55);
  panelChart.position.set(1.05, 2.0, -1.55);
  // kamera: wide -> ECU -> medium -> push-in -> OTS -> medium -> wide loop
  let cp, ct;
  if (t < 1.2) { const k = ease(t / 1.2); cp = V(lerp(0.4, 0.1, k), lerp(2.5, 2.15, k), lerp(5.6, 4.7, k)); ct = V(-0.1, 1.0, -0.3); }
  else if (t < 2.4) { const k = ease((t - 1.2) / 1.2); cp = V(lerp(0.1, -0.05, k), lerp(2.15, 1.75, k), lerp(4.7, 1.15, k)); ct = V(-0.4, 0.95, -0.75); }
  else if (t < 7.5) { cp = V(0.55, 2.0, 4.1); ct = V(-0.15, 0.95, -0.4); }
  else if (t < 15) { const k = ease((t - 7.5) / 7.5); cp = V(lerp(0.55, 0.35, k), lerp(2.0, 1.7, k), lerp(4.1, 2.35, k)); ct = V(0.1, 1.05, -0.2); }
  else if (t < 23) { cp = V(-1.55, 1.95, 2.6); ct = V(0.55, 1.35, -0.9); }
  else if (t < 29) { cp = V(-1.35, 1.9, 3.1); ct = V(0.5, 1.3, -0.85); }
  else if (t < 33) { cp = V(0.3, 2.05, 4.3); ct = V(-0.2, 1.0, -0.45); }
  else { const k = ease((t - 33) / 3.07); cp = V(lerp(0.3, 0.4, k), lerp(2.05, 2.5, k), lerp(4.3, 5.6, k)); ct = V(-0.1, 1.0, -0.3); }
  camera.position.copy(cp); camera.lookAt(ct);
  for (const p of [panelAB, panelBrain, panelChart]) if (p.visible) p.lookAt(camera.position);
  SR.clipAt(hero, 'idle', 0.4 + t * 0.25); SR.clipAt(figure, 'idle', 0.4 + t * 0.18);
  SR.updateLimbs(hero); if (figure.root.visible) SR.updateLimbs(figure);
  caption(t);
  post.render();
}
const comp = document.createElement('canvas'); comp.width = WW; comp.height = HH;
const cg = comp.getContext('2d');
window.DUR = SEG1 - SEG0;
window.frame = t => {
  renderAt(SEG0 + t);
  cg.drawImage(renderer.domElement, 0, 0, WW, HH);
  cg.drawImage(overlay, 0, 0, WW, HH);
  return comp.toDataURL('image/jpeg', 0.96);
};
renderAt(SEG0);
window.__ready = true;
