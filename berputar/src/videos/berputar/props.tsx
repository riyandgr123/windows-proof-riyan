// Prop RELEVAN per beat episode 11 "Semua Orang Wajib
// Berputar Terus". Bahasa visual: warga berputar terus
// seperti gasing (stage spin per beat, ring busur kuning
// di tanah mengelilingi warga) + gasing mainan besar
// objek aturan; hero jalan lurus TANPA balok garis gerak
// melayang. ANTI-VETO ep03-10: TANPA topi/aksesori
// kepala, TANPA prop dipegang tangan kecuali kontak
// klimaks tombol beat 18 + pegangan tiang komidi anak,
// TANPA balon kata/mulut overlay, TANPA lengan/kaki prop,
// TANPA panggung (cast tanah baseY=0, anak menapak
// cakram komidi), papan satu-dua baris jauh dari tepi;
// yang disebut narasi tampil (papan+gasing beat 1,
// lonceng+lampu merah beat 2, antre berputar beat 3,
// tukang roti berputar beat 4, nenek+zebra+kendaraan
// beat 6, polisi berompi beat 7/14, komidi putar+anak
// beat 11-20, tombol merah besar beat 14/15/17/18/19).
import React, { useMemo } from 'react';
import { CAROUSEL, carouselAngle, BUTTON_POS, buttonGeom, HORSE_PHI, TOPS, DIM, SIGNS } from './stage';
import * as THREE from 'three';

export const Box = ({ p, s, color, ry = 0, rx = 0, rz = 0, emissive, opacity }: any) => (
  <mesh position={p} rotation={[rx, ry, rz]}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={color} roughness={0.9} transparent={opacity !== undefined}
      opacity={opacity ?? 1} emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.3 : 0} />
  </mesh>
);
export const Ball = ({ p, r, color, emissive, sy = 1, sz = 1, opacity }: any) => (
  <mesh position={p} scale={[1, sy, sz]}>
    <sphereGeometry args={[r, 18, 14]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined}
      opacity={opacity ?? 1} emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.6 : 0} />
  </mesh>
);
export const Cyl = ({ p, r, h, color, rx = 0, rz = 0, emissive, opacity }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]}>
    <cylinderGeometry args={[r, r, h, 20]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined}
      opacity={opacity ?? 1} emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.4 : 0} />
  </mesh>
);
export const Cone = ({ p, r, h, color, rx = 0, rz = 0, opacity, sy = 1, sz = 1 }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]} scale={[1, sy, sz]}>
    <coneGeometry args={[r, h, 18]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);

// Segmen tali silinder antara dua titik dunia (jangkar jelas).
export const RopeSeg = ({ a, b, r = 0.028, color = '#5d4037' }: any) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va);
  const len = Math.max(0.01, dir.length());
  const quat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <mesh position={[mid.x, mid.y, mid.z]} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 10]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
};

// Papan teks besar terbaca (auto-fit terukur, sama ep07).
export const TextSign = ({ p, lines, w = 2.4, bg = '#fff3d6', fg = '#b3392e', ry = 0, post = true, hang = false }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = Math.round(1024 * (lines.length === 1 ? 0.3 : 0.52));
    const g = cv.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
    g.strokeStyle = fg; g.lineWidth = 30; g.strokeRect(15, 15, cv.width - 30, cv.height - 30);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let fs = 240;
    g.font = `900 ${fs}px Arial, sans-serif`;
    const widest = Math.max(...lines.map((l: string) => g.measureText(l).width));
    fs = Math.min(240, fs * (cv.width - 120) / widest, cv.height / lines.length * 0.74);
    g.font = `900 ${fs}px Arial, sans-serif`;
    lines.forEach((l: string, i: number) => g.fillText(l, cv.width / 2, cv.height * (i + 0.5) / lines.length));
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [lines.join('|'), bg, fg]);
  const h = w * (lines.length === 1 ? 0.3 : 0.52);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {hang && [-w / 2 + 0.3, w / 2 - 0.3].map((px) => (
        <Box key={'hang' + px} p={[px, -h / 2 - 0.02, -0.16]} s={[0.09, 0.55, 0.09]} color="#5d4037" />
      ))}
      {post && [-w / 2 + 0.25, w / 2 - 0.25].map((px) => {
        const len = Math.max(0.6, p[1] - h / 2 + 0.12);
        return <Box key={px} p={[px, -h / 2 - len / 2 + 0.12, -0.14]} s={[0.15, len, 0.15]} color="#6b4a2b" />;
      })}
      <Box p={[0, 0, -0.05]} s={[w + 0.16, h + 0.16, 0.1]} color="#8a5a33" />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

const Flag = ({ p, color, t, i }: any) => (
  <group position={p} rotation={[0, Math.sin(t * 3 + i) * 0.35, 0]}>
    <Box p={[0, 0.75, 0]} s={[0.07, 1.5, 0.07]} color="#6b4a2b" />
    <Box p={[0.34, 1.32, 0]} s={[0.62, 0.36, 0.04]} color={color} rz={Math.sin(t * 4 + i * 1.7) * 0.14} />
  </group>
);

// Grup menempel cast (posisi kaki + ry): prop koordinat lokal.
const CastGroup = ({ c, children }: any) => c ? (
  <group position={[c.p[0], c.p[1], c.p[2]]}
    rotation={[((c.pitch ?? 0) + (c.lean ?? 0)) * 0.3, c.ry ?? 0, c.roll ?? 0]}>
    {children}
  </group>
) : null;

// Posisi tangan ASLI kit dunia dari target IK (ry + baseY).
export const handWorld = (c: any, side: 'l' | 'r'): [number, number, number] => {
  const [lx, ly, lz] = c.hands[side];
  return [c.p[0] + lx * Math.cos(c.ry) + lz * Math.sin(c.ry), c.p[1] + ly,
    c.p[2] - lx * Math.sin(c.ry) + lz * Math.cos(c.ry)];
};

// Lengkung bunyi di SAMPING sumber (lonceng alarm).
const SoundArcs = ({ p, t, color = '#ffe66d', s = 1 }: any) => (
  <group position={p} scale={[s, s, s]}>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[i * 0.16, 0, 0.05]}>
        <ringGeometry args={[0.14 + i * 0.13 + Math.sin(t * 9 + i) * 0.02,
          0.2 + i * 0.13 + Math.sin(t * 9 + i) * 0.02, 20, 1, -0.9, 1.8]} />
        <meshBasicMaterial color={color} transparent opacity={0.85 - i * 0.22} />
      </mesh>
    ))}
  </group>
);

const Car = ({ p, color, ry = 0 }: any) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 0.52, 0]} s={[1.25, 0.55, 2.1]} color={color} />
    <Box p={[0, 1.02, -0.12]} s={[1.08, 0.5, 1.15]} color="#dff3ff" />
    <Box p={[0, 1.3, -0.12]} s={[1.16, 0.1, 1.25]} color={color} />
    {[-0.58, 0.58].map((x) => [-0.68, 0.68].map((z) => (
      <Cyl key={x + '-' + z} p={[x, 0.3, z]} r={0.3} h={0.16} color="#20202c" rz={Math.PI / 2} />
    )))}
    {[-0.4, 0.4].map((x) => (
      <Ball key={'h' + x} p={[x, 0.58, 1.06]} r={0.11} color="#ffe66d" emissive="#ffb400" />
    ))}
    <Box p={[0, 0.34, 1.06]} s={[0.72, 0.16, 0.05]} color="#ffffff" />
  </group>
);



// Ring busur kuning di TANAH mengelilingi warga berputar
// (mengikuti posisi + ry warga): keterbacaan berputar
// tanpa elemen melayang.
const SpinRing = ({ c }: any) => c && c.spin ? (
  <group position={[c.p[0], 0.05, c.p[2]]} rotation={[0, c.ry, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
      <ringGeometry args={[0.5, 0.63, 28, 1, 0, 4.4]} />
      <meshBasicMaterial color="#ffd93b" transparent opacity={0.6} depthWrite={false} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.57, 0.01, 0]} renderOrder={1}>
      <circleGeometry args={[0.11, 3]} />
      <meshBasicMaterial color="#ffb400" transparent opacity={0.85} depthWrite={false} />
    </mesh>
  </group>
) : null;

// Panah tanah lurus memanjang (jalur hero lurus).
const StraightArrow = ({ x, z, s = 1 }: any) => (
  <group position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} renderOrder={1}>
    <mesh>
      <planeGeometry args={[0.95 * s, 0.16 * s]} />
      <meshBasicMaterial color="#2ecc71" transparent opacity={0.85} depthWrite={false} />
    </mesh>
    <mesh position={[0.62 * s, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
      <coneGeometry args={[0.2 * s, 0.36 * s, 3]} />
      <meshBasicMaterial color="#2ecc71" transparent opacity={0.85} depthWrite={false} />
    </mesh>
  </group>
);

// Gasing mainan BESAR objek aturan: kerucut belang ujung
// menapak tanah + cakram + poros + bola atas, berputar
// cepat (segmen warna tepi cakram membuktikan putaran).
const Top = ({ p, t }: any) => (
  <group position={p}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
      <circleGeometry args={[0.62, 22]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
    </mesh>
    <group rotation={[0, t * 7, 0]}>
      <Cone p={[0, 0.58, 0]} r={0.52} h={1.05} color="#e73c3c" rx={Math.PI} />
      <Cyl p={[0, 0.06, 0]} r={0.05} h={0.12} color="#5d4037" />
      <Cyl p={[0, 1.12, 0]} r={0.56} h={0.15} color="#ff8c42" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = i * Math.PI / 3;
        return <Box key={i} p={[Math.sin(a) * 0.5, 1.12, Math.cos(a) * 0.5]}
          s={[0.2, 0.17, 0.2]} color={['#ffe66d', '#3498db', '#2ecc71'][i % 3]} ry={a} />;
      })}
      <Cyl p={[0, 1.42, 0]} r={0.07} h={0.5} color="#6b4a2b" />
      <Ball p={[0, 1.76, 0]} r={0.17} color="#f7c948" emissive="#d4a017" />
    </group>
  </group>
);

// Kuda komidi lokal: tiang vertikal + badan + kepala +
// kaki + pelana, menghadap tangensial arah putaran.
// REVISI 1: tiang kuda dari cakram (deckY 1,34) sampai
// lis atap (3,18) utuh terlihat; badan kuda y2,10
// (bawah 1,93) di atas kepalan anak yang memegang
// tiang y1,86, agar pegangan tiang TERLIHAT. Kaki kuda
// stance sempit (dz +-0,06) agar kaki depan tidak
// segaris ray kamera ke kepalan/tiang pegangan.
const Horse = ({ phi, color, saddle }: any) => (
  <group position={[CAROUSEL.r * Math.sin(phi), 0, CAROUSEL.r * Math.cos(phi)]}
    rotation={[0, phi + Math.PI / 2, 0]}>
    <Cyl p={[0, 2.26, 0]} r={0.035} h={1.84} color="#b8c4cc" />
    <Box p={[0, 2.1, 0]} s={[0.62, 0.34, 0.3]} color={color} />
    <Box p={[0.4, 2.37, 0]} s={[0.32, 0.36, 0.24]} color={color} rz={-0.45} />
    <Ball p={[0.5, 2.45, 0.13]} r={0.045} color="#20202c" />
    <Box p={[-0.38, 2.17, 0]} s={[0.12, 0.42, 0.12]} color="#5d4037" rz={0.5} />
    <Box p={[0, 2.32, 0]} s={[0.34, 0.12, 0.36]} color={saddle} />
    {[[-0.28, -0.06], [0.28, -0.06], [-0.28, 0.06], [0.28, 0.06]].map(([dx, dz], i) => (
      <Box key={i} p={[dx, 1.64, dz]} s={[0.09, 0.56, 0.09]} color={color} />
    ))}
  </group>
);

// Komidi putar festival (REVISI 1): alas + drum rendah
// + cakram biru (atas y=deckY 1,34 tempat kaki anak
// menapak TERLIHAT) + tiang tengah + atap kerucut
// dinaikkan (lis bawah 3,18, jauh di atas kepala anak
// 2,49) + ring lampu + 4 kuda celah berpusat di anak,
// berputar carouselAngle(shot,t) bersama anak.
const Carousel = ({ shot, t }: any) => (
  <group position={[CAROUSEL.cx, 0, CAROUSEL.cz]} rotation={[0, carouselAngle(shot, t), 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
      <circleGeometry args={[1.22, 26]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.28} depthWrite={false} />
    </mesh>
    <Cyl p={[0, 0.14, 0]} r={1.02} h={0.28} color="#8a5a33" />
    <Cyl p={[0, 0.71, 0]} r={0.94} h={1.06} color="#6b4a2b" />
    <Cyl p={[0, 1.28, 0]} r={CAROUSEL.discR} h={0.12} color="#3498db" />
    <Cyl p={[0, 2.28, 0]} r={0.15} h={2.0} color="#a63d2f" />
    <Ball p={[0, 2.04, 0]} r={0.3} color="#f7c948" emissive="#d4a017" sy={1.5} />
    <Cone p={[0, 3.74, 0]} r={1.22} h={0.95} color="#c0392b" />
    <Cyl p={[0, CAROUSEL.lisY, 0]} r={CAROUSEL.lisR} h={0.12} color="#f7c948" />
    <Ball p={[0, 4.34, 0]} r={0.18} color="#f7c948" emissive="#ffb400" />
    {Array.from({ length: 10 }, (_, i) => {
      const a = i * Math.PI / 5;
      return <Ball key={i} p={[Math.sin(a) * 1.15, 3.1, Math.cos(a) * 1.15]} r={0.09}
        color={['#ff6b9d', '#ffd93b', '#4ecdc4'][i % 3]}
        emissive={['#ff6b9d', '#ffb400', '#2ec4b6'][i % 3]} />;
    })}
    <Horse phi={HORSE_PHI} color="#ff8fb3" saddle="#c0392b" />
    <Horse phi={HORSE_PHI + Math.PI / 2} color="#7ed6a5" saddle="#2471a3" />
    <Horse phi={HORSE_PHI + Math.PI} color="#ffd93b" saddle="#7a3b5e" />
    <Horse phi={HORSE_PHI + 3 * Math.PI / 2} color="#8ecbff" saddle="#e67e22" />
    {/* REVISI 2 veto A: tiang pengaman tepi cakram
        sepasang berlawanan arah, berjangkar cakram
        biru (deckY) -> bawah lis atap, r=0,92 phi
        +0,45 dari anak. Yang di sisi kamera dipegang
        tangan kiri anak (kepalan persis di tiang,
        ruas atas+bawah terlihat kedua still); warna
        teal kontras kuda merah muda/baju kuning agar
        pegangan terbaca. Flensa kaki di cakram. */}
    {[CAROUSEL.gripPhi, CAROUSEL.gripPhi + Math.PI].map((phi) => (
      <group key={'grip' + phi}
        position={[CAROUSEL.gripR * Math.sin(phi), 0, CAROUSEL.gripR * Math.cos(phi)]}>
        <Cyl p={[0, (CAROUSEL.deckY + CAROUSEL.lisY - 0.06) / 2, 0]}
          r={0.05} h={CAROUSEL.lisY - 0.06 - CAROUSEL.deckY} color="#0e7c86" />
        <Cyl p={[0, CAROUSEL.deckY + 0.03, 0]} r={0.07} h={0.06} color="#0a5a62" />
        <Ball p={[0, CAROUSEL.lisY - 0.1, 0]} r={0.07} color="#0a5a62" />
      </group>
    ))}
  </group>
);

// Pos tombol merah BESAR berjangkar tanah: alas + tiang +
// panel + tombol silinder merah r=0,30 + ring kuning +
// lampu indikator (merah berkedip sebelum ditekan, hijau
// sesudah). Beat 18 panel menghadap hero dari samping.
const ButtonPost = ({ shot, t, green }: any) => {
  const [x, z] = BUTTON_POS[shot];
  // REVISI 1: panel/cakram direndahkan cy 0,73 (beat
  // 18 tetap cy 0,95 persis kontak klimaks lulus) agar
  // kaki anak di cakram komidi terlihat di atas panel.
  const cy = buttonGeom(shot).cy;
  return (
    <group position={[x, 0, z]} rotation={[0, shot === 18 ? -Math.PI / 2 : 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
        <circleGeometry args={[0.42, 20]} />
        <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
      </mesh>
      <Box p={[0, 0.07, 0]} s={[0.56, 0.14, 0.56]} color="#46538a" />
      <Box p={[0, cy / 2, 0]} s={[0.34, cy + 0.02, 0.34]} color="#5d6d9e" />
      <Box p={[0, cy, 0]} s={[0.74, 0.76, 0.16]} color="#2c3e70" />
      <Cyl p={[0, cy, 0.07]} r={0.37} h={0.06} color="#f7c948" rx={Math.PI / 2} />
      <Cyl p={[0, cy, 0.13]} r={0.3} h={0.14} color="#e73c3c" rx={Math.PI / 2}
        emissive="#c02828" />
      <Ball p={[0, cy, 0.21]} r={0.13} color="#ff8a8a" opacity={0.9} />
      <Ball p={[0.26, cy + 0.32, 0.1]} r={0.09 + (green ? 0 : Math.sin(t * 10) * 0.02)}
        color={green ? '#2ecc71' : '#e74c3c'} emissive={green ? '#1e8449' : '#ff2d20'} />
    </group>
  );
};

// Rompi polisi (tanpa topi): torso biru + garis emas + lencana.
const PoliceVest = ({ c }: any) => c ? (
  <CastGroup c={c}>
    <Box p={[0, c.who === 'dad' ? 0.95 : 0.72, 0.3]} s={[0.64, 0.72, 0.07]} color="#1d4e9e" />
    <Box p={[0, c.who === 'dad' ? 0.8 : 0.57, 0.36]} s={[0.64, 0.11, 0.04]} color="#f7c948" />
    <Ball p={[-0.18, c.who === 'dad' ? 1.12 : 0.89, 0.38]} r={0.09} color="#ffd93b" emissive="#ffb400" />
  </CastGroup>
) : null;

// Celemek tukang roti (tanpa nampan/topi).
const Apron = ({ c }: any) => c ? (
  <CastGroup c={c}>
    <Box p={[0, 1.0, 0.31]} s={[0.52, 0.56, 0.06]} color="#ffffff" />
    <Box p={[0, 1.24, 0.32]} s={[0.52, 0.09, 0.04]} color="#e67e22" />
  </CastGroup>
) : null;

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  const dad = byWho('dad');
  const sam = byWho('sam');
  const signs = (SIGNS[shot] || []).map((sg, i) => (
    <TextSign key={'sign' + i} p={sg.p} lines={sg.lines} w={sg.w}
      bg={sg.bg} fg={sg.fg} post={sg.post} hang={sg.hang} />
  ));
  const top = TOPS[shot] ? <Top p={TOPS[shot]} t={t} /> : null;
  const rings = live.map((c: any) => <SpinRing key={'ring' + c.who} c={c} />);
  const carousel = shot >= 11 ? <Carousel shot={shot} t={t} /> : null;
  const button = BUTTON_POS[shot]
    ? <ButtonPost shot={shot} t={t} green={shot >= 18} /> : null;
  switch (shot) {
    case 1: return (<>{signs}{top}{rings}
      <StraightArrow x={-0.58} z={-0.1} />
    </>);
    case 2: return (<>{signs}{rings}
      {/* menara alarm BESAR: lonceng + lampu merah + lengkung bunyi */}
      <group position={[0.15, 0, -3.45]}>
        <Box p={[0, 1.05, 0]} s={[0.36, 2.1, 0.36]} color="#46538a" />
        <Box p={[0, 2.32, 0]} s={[0.95, 0.16, 0.75]} color="#a63d2f" />
        <Cone p={[0, 1.98, 0.12]} r={0.4} h={0.64} color="#f7c948" rx={Math.PI} />
        <Ball p={[0, 1.66, 0.12]} r={0.15} color="#e67e22" />
        <Ball p={[0, 2.58, 0.12]} r={0.22 + Math.sin(t * 10) * 0.04}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[0.43, 2.0, -3.2]} t={t} color="#ffb400" s={0.8} />
      <SoundArcs p={[-0.13, 2.0, -3.2]} t={t} color="#ffb400" s={-0.85} />
    </>);
    case 3: return (<>{signs}{rings}
      <group position={[2.35, 0, -3.85]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 4: return (<>{signs}{rings}
      <Apron c={dad} />
      {/* etalase roti latar kanan (bukan di tangan) */}
      <group position={[1.95, 0, -3.3]} rotation={[0, -0.35, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.5, 1.1, 0.9]} color="#a9713f" />
        <Box p={[0, 2.05, 0]} s={[1.8, 0.14, 1.3]} color="#e67e22" />
        {[-0.45, 0, 0.45].map((dx, i) => (
          <Ball key={i} p={[dx, 1.24, 0.25]} r={0.19} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 5: return (<>{signs}{top}{rings}
      <StraightArrow x={0.8} z={-0.15} s={1.1} />
    </>);
    case 6: return (<>{signs}{rings}
      {/* zebra cross di bawah nenek + kendaraan menunggu */}
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((x) => (
        <Box key={x} p={[x, 0.035, -1.15]} s={[0.42, 0.03, 1.5]} color="#ffffff" />
      ))}
      <Car p={[-1.2, 0, -3.65]} color="#e74c3c" />
      <Box p={[-1.2, 0.04, -2.42]} s={[1.35, 0.03, 0.16]} color="#ffffff" />
      <Car p={[1.65, 0, -4.3]} color="#3498db" />
    </>);
    case 7: return (<>{signs}{rings}
      <PoliceVest c={dad} />
      <Car p={[-1.75, 0, -4.1]} color="#e74c3c" />
      <Car p={[1.8, 0, -4.1]} color="#3498db" />
      <group position={[0.22, 0, -1.35]}>
        <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#6b4a2b" />
        <Cyl p={[0, 1.18, 0]} r={0.32} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.18, 0.06]} s={[0.44, 0.14, 0.03]} color="#ffffff" />
      </group>
    </>);
    case 8: return (<>{signs}{rings}
      <StraightArrow x={-0.48} z={-0.15} s={1.1} />
    </>);
    case 9: return (<>
      <group position={[0, 0, -3.9]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[-1.12, 2.85, 0.32]} r={0.4} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <mesh position={[-1.12, 2.85, 0.38]}><ringGeometry args={[0.34, 0.42, 28]} />
          <meshBasicMaterial color="#20202c" /></mesh>
        <Box p={[-1.12, 2.98, 0.4]} s={[0.07, 0.28, 0.04]} color="#20202c" />
        <Box p={[-1.0, 2.85, 0.4]} s={[0.24, 0.07, 0.04]} color="#20202c" />
      </group>
      {signs}{rings}
    </>);
    case 10: return (<>{signs}{rings}</>);
    case 11: case 12: case 13: case 14: case 15: case 16: case 17:
      return (<>{signs}{rings}
        {carousel}{button}
        {shot === 14 && <PoliceVest c={sam} />}
        <Flag p={[-2.15, 0, -3.6]} color="#e74c3c" t={t} i={5} />
        <Flag p={[2.9, 0, -3.6]} color="#f7c948" t={t} i={6} />
      </>);
    case 18: return (<>{signs}
      {carousel}{button}
      <Flag p={[-2.15, 0, -3.6]} color="#2ecc71" t={t} i={7} />
      <Flag p={[2.9, 0, -3.6]} color="#f7c948" t={t} i={8} />
    </>);
    case 19: return (<>{signs}{rings}
      {carousel}{button}
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[i % 2 ? 2.05 + (i * 37 % 10) / 16 : -2.3 - (i * 37 % 10) / 20,
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.2 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
    </>);
    case 20: return (<>{signs}{top}{rings}
      {carousel}
      <StraightArrow x={0.62} z={-0.2} s={1.05} />
    </>);
    default: return null;
  }
};
