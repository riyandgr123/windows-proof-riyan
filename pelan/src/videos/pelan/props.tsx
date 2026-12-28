// Prop RELEVAN per beat episode 10 "Semua Orang Wajib
// Bergerak Sangat Pelan". Bahasa visual: warga slow-motion
// (stage speed 0,04-0,06 easing tanh) + jam pasir raksasa +
// siput besar + jejak kaki jarang; hero bergerak normal +
// garis gerak. ANTI-VETO ep03-09: TANPA topi/aksesori
// kepala, TANPA prop dipegang tangan kecuali tali balon
// klimaks beat 18 (kontak IK), TANPA balon kata/mulut
// overlay, TANPA lengan/kaki prop, TANPA panggung (semua
// menapak baseY=0), papan satu-dua baris jauh dari tepi;
// yang disebut narasi tampil (papan aturan+jam pasir beat
// 1, lonceng+lampu merah beat 2, antre+siput beat 3,
// tukang roti menguap beat 4, nenek+zebra+kendaraan beat
// 5, polisi berompi beat 7/14, balon merah bertali ke
// tanah/tangan/tiang beat 11-20, gerbang festival).
import React, { useMemo } from 'react';
import { BALLOONS, BALLOON18, BALLOON_POLE, HOURGLASS, SNAIL, DIM, SIGNS } from './stage';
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



// Jejak kaki jarang di tanah (langkah slow-mo warga):
// oval renggang berderet arah jalan.
const FootTrail = ({ x, z, n = 4 }: any) => (<>
  {Array.from({ length: n }, (_, i) => (
    <group key={i} position={[x + (i % 2) * 0.22, 0.045, z - i * 0.55]}
      rotation={[-Math.PI / 2, 0, 0.15]} renderOrder={1}>
      <mesh scale={[0.8, 1.5, 1]}>
        <circleGeometry args={[0.11, 16]} />
        <meshBasicMaterial color="#4a6b3a" transparent opacity={0.5} depthWrite={false} />
      </mesh>
    </group>
  ))}
</>);

// Panah tanah lurus memanjang (jalur hero normal).
const StraightArrow = ({ x, z, s = 1 }: any) => (
  <group position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} renderOrder={1}>
    <mesh>
      <planeGeometry args={[0.95 * s, 0.16 * s]} />
      <meshBasicMaterial color="#ff6b6b" transparent opacity={0.85} depthWrite={false} />
    </mesh>
    <mesh position={[0.62 * s, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
      <coneGeometry args={[0.2 * s, 0.36 * s, 3]} />
      <meshBasicMaterial color="#ff6b6b" transparent opacity={0.85} depthWrite={false} />
    </mesh>
  </group>
);

// Garis gerak hero normal (ngebut) di SAMPING badan, bukan
// menutup wajah: tiga garis putih/kuning horizontal.
const SpeedLines = ({ c, t }: any) => c ? (
  <group position={[c.p[0], 0, c.p[2]]}>
    {[0.55, 0.95, 1.35].map((y, i) => (
      <Box key={i} p={[-0.85 - (i % 2) * 0.18 + Math.sin(t * 9 + i * 2) * 0.05, y, -0.05]}
        s={[0.72 - i * 0.1, 0.07, 0.04]} color={i % 2 ? '#ffe66d' : '#ffffff'} />
    ))}
  </group>
) : null;

// Jam pasir RAKSASA objek aturan: rangka kayu menapak tanah
// + bayangan kontak, dua kerucut kaca, pasir emas menetes
// sangat pelan (butir jatuh lambat). Tinggi total ~2,5.
const Hourglass = ({ p, t }: any) => (
  <group position={p}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
      <circleGeometry args={[0.52, 22]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
    </mesh>
    <Box p={[0, 0.09, 0]} s={[0.95, 0.18, 0.95]} color="#6b4a2b" />
    <Box p={[0, 2.42, 0]} s={[0.95, 0.18, 0.95]} color="#6b4a2b" />
    {[-0.4, 0.4].map((dx) => [-0.4, 0.4].map((dz) => (
      <Cyl key={dx + '-' + dz} p={[dx, 1.25, dz]} r={0.06} h={2.35} color="#8a5a33" />
    )))}
    <Cone p={[0, 1.78, 0]} r={0.42} h={1.05} color="#cfefff" rx={Math.PI} opacity={0.55} />
    <Cone p={[0, 0.72, 0]} r={0.42} h={1.05} color="#cfefff" opacity={0.55} />
    <Cone p={[0, 1.95, 0]} r={0.34} h={0.72} color="#f7c948" rx={Math.PI} />
    <Cone p={[0, 0.42, 0]} r={0.3} h={0.48} color="#f7c948" />
    <Cyl p={[0, 1.02, 0]} r={0.018} h={0.55} color="#f7c948" />
    <Ball p={[0, 1.32 - ((t * 0.12) % 0.55), 0]} r={0.035} color="#ffe66d" emissive="#ffb400" />
  </group>
);

// Siput BESAR di tanah: badan hijau memanjang, cangkang
// oranye spiral (cakram + ring), kepala + antena bermata.
// Bergerak sangat pelan (geser z lambat dari t).
const Snail = ({ p, t, s = 1 }: any) => (
  <group position={[p[0], 0, p[2] + Math.sin(t * 0.22) * 0.05]} scale={[s, s, s]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} renderOrder={2}>
      <circleGeometry args={[0.55, 22]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.28} depthWrite={false} />
    </mesh>
    <Ball p={[0, 0.2, 0]} r={0.42} color="#7ec850" sy={0.5} sz={1.55} />
    <Ball p={[-0.05, 0.62, -0.28]} r={0.44} color="#ff9a3d" sz={0.62} />
    <mesh position={[-0.05, 0.62, -0.02]}>
      <ringGeometry args={[0.2, 0.3, 24]} />
      <meshBasicMaterial color="#c96a1e" />
    </mesh>
    <mesh position={[-0.05, 0.62, 0.0]}>
      <ringGeometry args={[0.07, 0.14, 20]} />
      <meshBasicMaterial color="#c96a1e" />
    </mesh>
    <Ball p={[0.08, 0.42, 0.58]} r={0.24} color="#7ec850" sy={1.15} />
    {[-0.1, 0.14].map((dx) => (
      <group key={dx}>
        <Cyl p={[0.08 + dx, 0.78, 0.62]} r={0.03} h={0.42} color="#4a9e3f" rz={dx * 1.4} />
        <Ball p={[0.08 + dx * 1.7, 1.02, 0.62]} r={0.085} color="#ffe66d" emissive="#ffb400" />
      </group>
    ))}
    <Ball p={[0.0, 0.48, 0.8]} r={0.045} color="#20202c" />
    <Ball p={[0.17, 0.48, 0.8]} r={0.045} color="#20202c" />
  </group>
);

// Balon merah BESAR bertali: bola merah + kilau + simpul,
// tali dua segmen dari simpul ke jangkar (tanah/tangan/
// tiang) dengan lengkung ringan. Tidak tanpa jangkar.
const BalloonProp = ({ c, r, anchor, t }: any) => {
  const sway = Math.sin(t * 0.9) * 0.04;
  const cc: [number, number, number] = [c[0] + sway, c[1] + Math.sin(t * 1.3) * 0.03, c[2]];
  const knot: [number, number, number] = [cc[0], cc[1] - r - 0.07, cc[2]];
  const mid: [number, number, number] = [
    (knot[0] + anchor[0]) / 2 + 0.14, (knot[1] + anchor[1]) / 2, (knot[2] + anchor[2]) / 2];
  return (<>
    <Ball p={cc} r={r} color="#e73c3c" sy={1.08} />
    <Ball p={[cc[0] - r * 0.38, cc[1] + r * 0.42, cc[2] + r * 0.82]} r={r * 0.3}
      color="#ffb3b3" opacity={0.85} />
    <Cone p={knot} r={0.09} h={0.16} color="#b02828" rx={Math.PI} />
    <RopeSeg a={knot} b={mid} r={0.022} color="#5d4037" />
    <RopeSeg a={mid} b={anchor} r={0.022} color="#5d4037" />
    {anchor[1] === 0 && (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[anchor[0], 0.05, anchor[2]]} renderOrder={2}>
        <circleGeometry args={[0.16, 18]} />
        <meshBasicMaterial color="#5d4037" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    )}
  </>);
};

// Gerbang festival latar: dua tiang + balok atas + bendera
// kecil, di z=-4,3 jauh di belakang cast/balon.
const FestivalGate = ({ t }: any) => (
  <group position={[0.55, 0, -4.35]}>
    {[-1.9, 1.9].map((dx) => (
      <group key={dx}>
        <Box p={[dx, 1.9, 0]} s={[0.34, 3.8, 0.34]} color="#a63d2f" />
        <Ball p={[dx, 3.98, 0.1]} r={0.24} color="#f7c948" emissive="#d4a017" />
      </group>
    ))}
    <Box p={[0, 3.72, 0]} s={[4.3, 0.42, 0.4]} color="#c0392b" />
    {[-1.4, -0.7, 0, 0.7, 1.4].map((dx, i) => (
      <Cone key={i} p={[dx, 3.32 + Math.sin(t * 2.4 + i) * 0.03, 0.12]} r={0.2} h={0.42}
        color={['#e74c3c', '#f7c948', '#3498db', '#2ecc71', '#ff6b9d'][i]} rx={Math.PI} />
    ))}
  </group>
);

// Rompi polisi (tanpa topi): torso biru + garis emas + lencana.
const PoliceVest = ({ c }: any) => c ? (
  <CastGroup c={c}>
    <Box p={[0, 0.95, 0.3]} s={[0.64, 0.72, 0.07]} color="#1d4e9e" />
    <Box p={[0, 0.8, 0.36]} s={[0.64, 0.11, 0.04]} color="#f7c948" />
    <Ball p={[-0.18, 1.12, 0.38]} r={0.09} color="#ffd93b" emissive="#ffb400" />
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
  const signs = (SIGNS[shot] || []).map((sg, i) => (
    <TextSign key={'sign' + i} p={sg.p} lines={sg.lines} w={sg.w}
      bg={sg.bg} fg={sg.fg} post={sg.post} hang={sg.hang} />
  ));
  const balloon = BALLOONS[shot] ? (
    <BalloonProp c={BALLOONS[shot].c} r={BALLOONS[shot].r}
      anchor={BALLOONS[shot].anchor} t={t} />
  ) : null;
  const hourglass = HOURGLASS[shot] ? <Hourglass p={HOURGLASS[shot]} t={t} /> : null;
  const snail = SNAIL[shot] ? <Snail p={SNAIL[shot]} t={t} /> : null;
  switch (shot) {
    case 1: return (<>{signs}{hourglass}{snail}
      <SpeedLines c={hero} t={t} />
      <FootTrail x={0.28} z={-0.55} n={3} />
      <StraightArrow x={-0.68} z={-0.1} />
    </>);
    case 2: return (<>{signs}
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
      <SpeedLines c={hero} t={t} />
    </>);
    case 3: return (<>{signs}{snail}
      <group position={[2.35, 0, -3.85]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
      <SpeedLines c={hero} t={t} />
      <FootTrail x={-0.35} z={-0.5} n={3} />
    </>);
    case 4: return (<>{signs}
      <Apron c={dad} />
      {/* etalase roti latar kanan (bukan di tangan) */}
      <group position={[1.95, 0, -3.3]} rotation={[0, -0.35, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.5, 1.1, 0.9]} color="#a9713f" />
        <Box p={[0, 2.05, 0]} s={[1.8, 0.14, 1.3]} color="#e67e22" />
        {[-0.45, 0, 0.45].map((dx, i) => (
          <Ball key={i} p={[dx, 1.24, 0.25]} r={0.19} color="#e8a856" sy={0.75} />
        ))}
      </group>
      {/* lengkung menguap di samping kepala tukang roti */}
      {dad && <SoundArcs p={[dad.p[0] + 0.62, 1.62, dad.p[2] + 0.15]} t={t * 0.25}
        color="#b9c6d2" s={0.6} />}
      <SpeedLines c={hero} t={t} />
    </>);
    case 5: return (<>{signs}
      {/* zebra cross di bawah nenek + kendaraan menunggu */}
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((x) => (
        <Box key={x} p={[x, 0.035, -1.15]} s={[0.42, 0.03, 1.5]} color="#ffffff" />
      ))}
      <Car p={[-1.75, 0, -3.9]} color="#e74c3c" />
      <Car p={[1.8, 0, -3.9]} color="#3498db" />
      <SpeedLines c={hero} t={t} />
    </>);
    case 6: return (<>{signs}{hourglass}{snail}
      <SpeedLines c={hero} t={t} />
      <StraightArrow x={0.92} z={-0.15} s={1.1} />
      <FootTrail x={-0.62} z={-0.7} n={3} />
    </>);
    case 7: return (<>{signs}
      <PoliceVest c={dad} />
      <Car p={[-1.75, 0, -4.1]} color="#e74c3c" />
      <Car p={[1.8, 0, -4.1]} color="#3498db" />
      <group position={[0.22, 0, -1.35]}>
        <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#6b4a2b" />
        <Cyl p={[0, 1.18, 0]} r={0.32} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.18, 0.06]} s={[0.44, 0.14, 0.03]} color="#ffffff" />
      </group>
      <SpeedLines c={hero} t={t} />
    </>);
    case 8: return (<>{signs}
      <SpeedLines c={hero} t={t} />
      <StraightArrow x={-0.55} z={-0.15} s={1.1} />
      <FootTrail x={0.55} z={-0.9} n={3} />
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
        {/* jarum jam nyaris diam: waktu slow-mo */}
        <Box p={[-1.12, 2.98, 0.4]} s={[0.07, 0.28, 0.04]} color="#20202c" />
        <Box p={[-1.0, 2.85, 0.4]} s={[0.24, 0.07, 0.04]} color="#20202c" />
      </group>
      {signs}
      <SpeedLines c={hero} t={t} />
    </>);
    case 10: return (<>{signs}
      <SpeedLines c={hero} t={t} />
      <FootTrail x={-0.62} z={-0.55} n={3} />
    </>);
    case 11: case 12: case 13: case 14: case 15: case 16: case 17:
      return (<>{signs}
        <FestivalGate t={t} />
        {balloon}{snail}
        {shot === 14 && <PoliceVest c={dad} />}
        {shot === 17 && <SpeedLines c={hero} t={t} />}
        <Flag p={[-2.15, 0, -3.6]} color="#e74c3c" t={t} i={5} />
        <Flag p={[2.9, 0, -3.6]} color="#f7c948" t={t} i={6} />
      </>);
    case 18: return (<>{signs}
      <FestivalGate t={t} />
      {/* KLIMAKS: balon merah besar lokal hero, tali PERSIS
          ke tangan kiri asli hero (kontak IK terukur) */}
      {hero && (() => {
        const toWorld = ([lx, ly, lz]: [number, number, number]): [number, number, number] =>
          [hero.p[0] + lx * Math.cos(hero.ry) + lz * Math.sin(hero.ry), ly,
           hero.p[2] - lx * Math.sin(hero.ry) + lz * Math.cos(hero.ry)];
        return <BalloonProp c={toWorld(BALLOON18.c)} r={BALLOON18.r}
          anchor={handWorld(hero, 'l')} t={t} />;
      })()}
      <SpeedLines c={hero} t={t} />
      <Flag p={[-2.15, 0, -3.6]} color="#2ecc71" t={t} i={7} />
      <Flag p={[2.9, 0, -3.6]} color="#f7c948" t={t} i={8} />
    </>);
    case 19: case 20: return (<>{signs}
      <FestivalGate t={t} />
      {balloon}{hourglass}{snail}
      {/* tiang tambat balon (jangkar tali) */}
      {BALLOON_POLE[shot] && (
        <group position={BALLOON_POLE[shot]}>
          <Cyl p={[0, 0.58, 0]} r={0.05} h={1.16} color="#6b4a2b" />
          <Ball p={[0, 1.2, 0]} r={0.09} color="#f7c948" emissive="#ffb400" />
          <Ball p={[0, 0.03, 0]} r={0.2} color="#8a6a45" sy={0.3} />
        </group>
      )}
      {shot === 19 && Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[i % 2 ? 1.75 + (i * 37 % 10) / 16 : -2.3 - (i * 37 % 10) / 20,
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.2 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
      {shot === 20 && <StraightArrow x={1.0} z={-0.2} s={1.05} />}
    </>);
    default: return null;
  }
};
