// FYI Horor Tubuh #3 - Kasur Terasa Diduduki Padahal Sendirian (36.07s)
// Custom skit for thuann-vn/claude-3d-animated-shorts engine (stickrig + post).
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
for (const [fam, url] of [['Anton', './film/Anton.ttf'], ['InterB', './film/Inter-Black.otf']]) { try { const f = new FontFace(fam, `url(${url})`); await f.load(); document.fonts.add(f); } catch (e) {} }
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(WW, HH); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.style.margin = '0'; document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b1020);
scene.fog = new THREE.Fog(0x0b1020, 9, 18);
const camera = new THREE.PerspectiveCamera(42, WW / HH, 0.1, 60);
const SR = makeStickRig(THREE); if (SR.setInkRes) SR.setInkRes(WW, HH);
const post = makePost(renderer, scene, camera, WW, HH, { outline: 1.8, bloom: 0.22, dof: false });
scene.add(new THREE.HemisphereLight(0x8fb4ff, 0x1a140f, 0.85));
const moon = new THREE.DirectionalLight(0xa9c6ff, 2.2); moon.position.set(-3.5, 4.5, 2.5); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); scene.add(moon);
const lampLight = new THREE.PointLight(0xffb36b, 14, 7, 1.8); lampLight.position.set(2.15, 1.55, -1.55); scene.add(lampLight);
const rim = new THREE.DirectionalLight(0xbfd4ff, 1.1); rim.position.set(2.5, 2.5, -3); scene.add(rim);
const mat = (c, o = {}) => SR.toon(c, { rim: 0.35, kick: 0.25, flat2: true, ...o });
function box(w, h, d, c, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; }
function cyl(rt, rb, h, c, x, y, z, seg = 28) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; }
// ---- kamar kos malam ----
box(7, 0.12, 7, 0x4a3423, 0, -0.06, 0); // lantai
for (let i = -3; i <= 3; i++) box(7, 0.015, 0.045, 0x2e1f14, 0, 0.008, i * 0.95);
box(7, 4.2, 0.16, 0x2b3550, 0, 2.1, -2.35); // dinding belakang
box(0.16, 4.2, 7, 0x232c44, -3.1, 2.1, 0);
box(0.16, 4.2, 7, 0x202943, 3.1, 2.1, 0);
box(3.4, 0.05, 2.4, 0x5b2d3a, 0.15, 0.03, 0.75); // karpet
// jendela + bulan
box(1.55, 1.9, 0.09, 0x101a30, -1.85, 2.35, -2.24);
box(1.35, 1.7, 0.05, 0x16264a, -1.85, 2.35, -2.18);
const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(0.27, 40), new THREE.MeshBasicMaterial({ color: 0xf4ecd2 })); moonDisc.position.set(-2.12, 2.82, -2.14); scene.add(moonDisc);
box(0.07, 1.7, 0.06, 0x0d1426, -1.85, 2.35, -2.13); box(1.35, 0.07, 0.06, 0x0d1426, -1.85, 2.35, -2.13);
box(0.34, 2.0, 0.08, 0x3d2b52, -2.72, 2.3, -2.12); box(0.34, 2.0, 0.08, 0x3d2b52, -0.98, 2.3, -2.12);
// pintu + poster
box(0.95, 2.25, 0.1, 0x3a2a1c, 2.35, 1.13, -2.24); cyl(0.045, 0.045, 0.08, 0xd9b36a, 2.02, 1.08, -2.16).rotation.x = Math.PI / 2;
box(0.92, 1.25, 0.05, 0xd8d2c2, 0.75, 2.55, -2.24);
// meja + lampu
box(1.25, 0.09, 0.62, 0x5a3d24, 2.05, 0.82, -1.62); box(0.09, 0.82, 0.55, 0x45301c, 1.52, 0.41, -1.62); box(0.09, 0.82, 0.55, 0x45301c, 2.58, 0.41, -1.62);
cyl(0.16, 0.2, 0.08, 0x222222, 2.18, 0.91, -1.62); cyl(0.035, 0.035, 0.5, 0x222222, 2.18, 1.18, -1.62);
const shade = cyl(0.19, 0.27, 0.34, 0xffc98a, 2.18, 1.52, -1.62); shade.material = new THREE.MeshBasicMaterial({ color: 0xffc98a });
// jam dinding
const clockG = new THREE.Group(); clockG.position.set(1.15, 3.05, -2.2); scene.add(clockG);
const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 40), mat(0xf2ead8)); clockFace.rotation.x = Math.PI / 2; clockG.add(clockFace);
const handH = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.2, 0.03), mat(0x141414)); handH.geometry.translate(0, 0.09, 0); handH.position.z = 0.06; clockG.add(handH);
const handM = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.29, 0.03), mat(0xb03030)); handM.geometry.translate(0, 0.13, 0); handM.position.z = 0.07; clockG.add(handM);
// kasur: frame, matras, bantal, selimut, lekukan
box(2.15, 0.28, 3.15, 0x4b3320, -0.15, 0.22, -0.15);
box(2.0, 0.3, 3.0, 0xb9c4d6, -0.15, 0.5, -0.15);
box(2.02, 0.1, 3.02, 0x8fa3c4, -0.15, 0.67, -0.15);
box(1.15, 0.22, 0.68, 0xf0eadc, -0.45, 0.78, -1.28);
const blanket = box(1.55, 0.16, 1.75, 0x2e7d6b, -0.42, 0.76, 0.48);
box(1.55, 0.07, 0.3, 0x35937f, -0.42, 0.86, -0.32);
const dent = new THREE.Mesh(new THREE.SphereGeometry(0.52, 36, 18), new THREE.MeshBasicMaterial({ color: 0x10131f, transparent: true, opacity: 0.72 }));
dent.scale.set(1.05, 0.16, 1.25); dent.position.set(0.62, 0.71, 0.32); scene.add(dent);
const dentRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.035, 10, 48), mat(0x6f84ad)); dentRing.rotation.x = Math.PI / 2; dentRing.scale.set(1.05, 1.25, 1); dentRing.position.set(0.62, 0.73, 0.32); scene.add(dentRing);
const shadowBlob = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40), new THREE.MeshBasicMaterial({ color: 0x05070f, transparent: true, opacity: 0.55 }));
shadowBlob.rotation.x = -Math.PI / 2; shadowBlob.position.set(0.72, 0.745, 0.34); scene.add(shadowBlob);
// ---- wajah ----
function faceDraw(kind) { return (g, w, h) => { g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.strokeStyle = '#161616'; g.fillStyle = '#161616'; const ex = w * 0.30, ey = h * 0.42;
  if (kind === 'dark') { g.fillStyle = '#dfe9ff'; g.beginPath(); g.arc(w/2-ex*0.55, ey, w*0.035, 0, 7); g.arc(w/2+ex*0.55, ey, w*0.035, 0, 7); g.fill(); return; }
  g.lineWidth = w * 0.045;
  if (kind === 'sleep' || kind === 'pretend') { for (const s of [-1,1]) { g.beginPath(); g.arc(w/2+s*ex, ey, w*0.11, 0.15*Math.PI, 0.85*Math.PI); g.stroke(); } }
  else { for (const s of [-1,1]) { g.beginPath(); g.ellipse(w/2+s*ex, ey, w*0.105, h*(kind==='wide'?0.13:0.09), 0, 0, 7); g.fillStyle='#fff'; g.fill(); g.stroke(); g.fillStyle='#161616'; g.beginPath(); g.arc(w/2+s*ex, ey, w*(kind==='wide'?0.035:0.05), 0, 7); g.fill(); }
    g.lineWidth = w*0.04; for (const s of [-1,1]) { g.beginPath(); g.moveTo(w/2+s*ex-w*0.11, ey-h*0.17); g.lineTo(w/2+s*ex+w*0.11, ey-h*(kind==='wide'?0.22:0.15)); g.stroke(); } }
  g.lineWidth = w * 0.045; g.beginPath();
  if (kind === 'wide') { g.ellipse(w/2, h*0.68, w*0.09, h*0.09, 0, 0, 7); g.stroke(); }
  else if (kind === 'relief') { g.arc(w/2, h*0.60, w*0.16, 0.15*Math.PI, 0.85*Math.PI); g.stroke(); }
  else if (kind === 'sleep' || kind === 'pretend') { g.moveTo(w*0.42, h*0.66); g.lineTo(w*0.58, h*0.66); g.stroke(); }
  else { g.arc(w/2, h*0.74, w*0.13, 1.15*Math.PI, 1.85*Math.PI); g.stroke(); }
  if (kind === 'wide' || kind === 'pale') { g.strokeStyle = '#7fc4ff'; g.lineWidth = w*0.035; g.beginPath(); g.moveTo(w*0.82, h*0.30); g.quadraticCurveTo(w*0.88, h*0.42, w*0.82, h*0.48); g.stroke(); }
}; }
const FACES = {}; for (const k of ['sleep','pretend','wide','pale','relief','dark']) FACES[k] = SR.faceTex(faceDraw(k), false, true);
function setFace(c, kind) { if (c._face !== kind) { c._face = kind; c.faceMesh.material.map = FACES[kind]; c.faceMesh.material.needsUpdate = true; } }
// ---- karakter ----
const hero = SR.build({ headCol: 0xffffff, headR: 0.30, bodyW: 1.0, jacket: 0x2e7d6b, jacket2: 0x1f5c4e });
hero.root.scale.setScalar(0.82); scene.add(hero.root);
const figure = SR.build({ headCol: 0x171b28, headR: 0.34, bodyW: 1.22, jacket: 0x11131c, jacket2: 0x0a0c13 });
figure.root.scale.setScalar(0.98); scene.add(figure.root);
figure.root.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; } });
setFace(hero, 'sleep'); setFace(figure, 'dark');
// ---- panel diagram (canvas texture) ----
function panel(w, h, draw) { const cv = document.createElement('canvas'); cv.width = 640; cv.height = Math.round(640*h/w); const g = cv.getContext('2d'); draw(g, cv.width, cv.height); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); scene.add(m); return m; }
function panelBg(g, w, h, title) { g.fillStyle = 'rgba(10,16,34,0.92)'; g.strokeStyle = '#e8eefc'; g.lineWidth = 10; g.beginPath(); g.roundRect(8, 8, w-16, h-16, 36); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `64px Anton, sans-serif`; g.fillText(title, w/2, 92); }
const brainPanel = panel(1.65, 1.45, (g,w,h) => { panelBg(g,w,h,'ALARM OTAK'); g.strokeStyle='#ffb3c8'; g.fillStyle='#ff8fab'; g.lineWidth=12; g.beginPath(); g.ellipse(w/2, h*0.58, 150, 105, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle='#7a2438'; for (let i=0;i<5;i++){ g.beginPath(); g.arc(w/2-90+i*45, h*0.58+((i%2)*36-18), 34, 0, 7); g.stroke(); } g.strokeStyle='#ffd166'; g.lineWidth=16; for (const a of [-0.8,-0.4,0,0.4,0.8]) { g.beginPath(); g.moveTo(w/2+Math.sin(a)*185, h*0.58-Math.cos(a)*135); g.lineTo(w/2+Math.sin(a)*225, h*0.58-Math.cos(a)*170); g.stroke(); } });
brainPanel.position.set(1.15, 2.15, -1.15); brainPanel.rotation.y = -0.28;
const chartPanel = panel(1.8, 1.5, (g,w,h) => { panelBg(g,w,h,'1 DARI 4 ORANG'); for (let i=0;i<4;i++){ const x=95+i*125; g.fillStyle=i===0?'#ffd166':'#33415e'; g.strokeStyle='#fff'; g.lineWidth=7; g.beginPath(); g.arc(x, h*0.48, 42, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.roundRect(x-42, h*0.60, 84, 120, 28); g.fill(); g.stroke(); } g.fillStyle='#fff'; g.font='44px InterB, sans-serif'; g.fillText('pernah mengalaminya', w/2, h-48); });
chartPanel.position.set(0.95, 2.05, -1.05); chartPanel.rotation.y = -0.24;
const abPanel = panel(1.9, 0.85, (g,w,h) => { panelBg(g,w,h,'A BANGUN   B PURA-PURA'); });
abPanel.position.set(0, 3.05, -1.7);
// ---- overlay teks ----
const out = document.createElement('canvas'); out.width = WW; out.height = HH; const og = out.getContext('2d');
function overlay(t) { og.drawImage(renderer.domElement, 0, 0, WW, HH); og.textAlign = 'center'; og.lineJoin = 'round';
  const cap = (txt, y, size, col = '#ffffff') => { og.font = `${size}px Anton, sans-serif`; og.lineWidth = size*0.16; og.strokeStyle = 'rgba(0,0,0,0.88)'; og.strokeText(txt, WW/2, y); og.fillStyle = col; og.fillText(txt, WW/2, y); };
  if (t < 2.4) { cap('KASURMU DIDUDUKI', HH*0.14, WW*0.105, '#ffd166'); cap('PADAHAL SENDIRIAN', HH*0.205, WW*0.105, '#ffffff'); cap('HOROR TUBUH #3', HH*0.92, WW*0.052, '#bcd2ff'); }
  else if (t < 7.5) cap('BANGUN... ATAU PURA-PURA TIDUR?', HH*0.90, WW*0.062);
  else if (t < 15) cap('OTAKMU MASIH SETENGAH TIDUR', HH*0.90, WW*0.066);
  else if (t < 23) cap('ALARM OTAK: ADA YANG SALAH', HH*0.90, WW*0.066, '#ffd166');
  else if (t < 29) cap('HALUSINASI HIPNAGOGIK', HH*0.90, WW*0.072);
  else if (t < 33) cap('TERNYATA TIDAK ADA SIAPA-SIAPA', HH*0.90, WW*0.060);
  else { cap('TAPI KASURNYA...', HH*0.88, WW*0.078, '#ffd166'); cap('KASURMU DIDUDUKI', HH*0.14, WW*0.09, '#ffd166'); }
}
function look(px,py,pz, tx,ty,tz, fov=42) { camera.position.set(px,py,pz); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(tx,ty,tz); }
function poseHero(t, sitK, face) { SR.reset(hero); SR.clipAt(hero, 'idle', t*0.55);
  hero.root.position.set(-0.48, lerp(0.86, 0.62, sitK), lerp(-0.18, -0.55, sitK));
  hero.root.rotation.set(lerp(-Math.PI/2+0.10, -0.28, sitK), 0, 0.04*Math.sin(t*0.8));
  setFace(hero, face); SR.updateLimbs(hero); }
function poseFigure(t, alpha, grow) { SR.reset(figure); SR.clipAt(figure, 'idle', t*0.35);
  figure.root.position.set(0.62, 0.10, 0.30); figure.root.rotation.set(0.10, -0.42, 0);
  const s = 0.98*grow; figure.root.scale.setScalar(s);
  figure.root.visible = alpha > 0.02;
  figure.root.traverse(o => { if (o.material) o.material.opacity = alpha; });
  setFace(figure, 'dark'); SR.updateLimbs(figure);
  dent.material.opacity = 0.72*alpha; dentRing.visible = alpha > 0.05;
  shadowBlob.material.opacity = 0.55*alpha; const bs = grow; shadowBlob.scale.set(bs, bs*1.25, 1); }
function renderAt(t) {
  brainPanel.visible = t >= 15 && t < 23; chartPanel.visible = t >= 23 && t < 29; abPanel.visible = t >= 2.4 && t < 7.5;
  handM.rotation.z = -t * (t>=7.5 && t<15 ? 2.4 : 0.35); handH.rotation.z = -2.2 - t*0.05;
  lampLight.intensity = 13 + Math.sin(t*7)*0.7;
  if (t < 2.4) { const k=ease(t/2.4); poseHero(t,0,'wide'); poseFigure(t,1,1.08); look(lerp(3.1,2.45,k),lerp(2.7,2.15,k),lerp(4.6,3.7,k), 0,0.85,-0.25, 44); }
  else if (t < 7.5) { const ph=(t-2.4)/5.1; const awake = Math.sin(ph*Math.PI*4)>0; poseHero(t, awake?0.22:0, awake?'wide':'pretend'); poseFigure(t,1,1.08+0.03*Math.sin(t*1.4)); look(2.15,1.75,3.15, -0.15,0.85,-0.35, 40); }
  else if (t < 15) { const k=ease((t-7.5)/7.5); poseHero(t,0.05,'pale'); poseFigure(t,1,lerp(1.08,1.28,k)); look(lerp(2.15,1.15,k),lerp(1.75,1.35,k),lerp(3.15,1.85,k), 0.05,0.95,-0.35, lerp(40,34,k)); }
  else if (t < 23) { const k=ease((t-15)/8); poseHero(t,0.12,'pale'); poseFigure(t,0.92,1.24); brainPanel.position.y=2.15+0.06*Math.sin(t*2); look(lerp(-1.9,-1.45,k),1.85,2.65, 0.45,1.15,-0.55, 42); }
  else if (t < 29) { const k=ease((t-23)/6); poseHero(t,0.18,'pale'); poseFigure(t,lerp(0.92,0.08,k),lerp(1.24,1.02,k)); chartPanel.position.y=2.05+0.05*Math.sin(t*1.7); look(1.85,1.8,3.25, 0.1,1.0,-0.4, 42); }
  else if (t < 33) { const k=ease((t-29)/4); poseHero(t,lerp(0.18,0.72,k),'relief'); poseFigure(t,0,1); look(2.0,1.9,3.5, -0.25,0.95,-0.45, 42); }
  else { const k=ease((t-33)/3.07); poseHero(t,lerp(0.72,0,k), k>0.55?'wide':'relief'); poseFigure(t,ease((k-0.35)/0.65),lerp(1.0,1.08,k)); look(lerp(2.0,2.45,k),lerp(1.9,2.15,k),lerp(3.5,3.7,k), 0,0.85,-0.25, 44); }
  post.render(); overlay(t);
  return out.toDataURL('image/jpeg', 0.96);
}
window.DUR = Math.max(0.01, SEG1 - SEG0);
window.frame = t => renderAt(SEG0 + t);
window.__ready = true;
renderAt(SEG0);
