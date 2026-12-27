// Prop RELEVAN per beat episode 09 "Semua Orang Wajib Jalan
// Menyamping". Bahasa visual: warga badan+wajah menghadap
// kamera bergerak menyamping (stage vx) + jejak kaki
// menyamping + panah tanah; hero jalan lurus memanjang.
// ANTI-VETO ep03-08: TANPA topi/aksesori kepala, TANPA balon
// kata/mulut overlay, TANPA lengan/kaki prop, TANPA panggung
// (semua menapak tanah/papan baseY=0), papan satu-dua baris
// jauh dari tepi; yang disebut narasi tampil (lonceng beat
// 2, nampan di depan dada tukang roti beat 4, tongkat nenek
// beat 5/15, polisi berompi beat 7/14, sungai+papan sempit
// +bendera emas beat 11-20, bendera di tangan asli hero 18).
import React, { useMemo } from 'react';
import { RIVER, PLANK, FLAG_FAR, FLAG_NEAR, FLAG_POLE, FLAG_CLOTH, DIM, SIGNS } from './stage';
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


// Jejak kaki menyamping di tanah: pasangan oval miring
// berderet menyamping (arah gerak warga), membantu still
// berpasangan membaca mekanik kepiting.
const FootTrail = ({ x, z, dir = 1, n = 5 }: any) => (<>
  {Array.from({ length: n }, (_, i) => (
    <group key={i} position={[x + dir * i * 0.34, 0.045, z + (i % 2) * 0.16]}
      rotation={[-Math.PI / 2, 0, dir * 0.5]} renderOrder={1}>
      <mesh scale={[1.5, 0.75, 1]}>
        <circleGeometry args={[0.11, 16]} />
        <meshBasicMaterial color="#4a6b3a" transparent opacity={0.5} depthWrite={false} />
      </mesh>
    </group>
  ))}
</>);

// Panah tanah menyamping dua arah (dekal datar, bukan objek
// melayang) di jalur warga.
const SideArrow = ({ x, z, s = 1 }: any) => (
  <group position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
    <mesh position={[0, 0, 0]}>
      <planeGeometry args={[0.85 * s, 0.16 * s]} />
      <meshBasicMaterial color="#ffe66d" transparent opacity={0.85} depthWrite={false} />
    </mesh>
    {[-1, 1].map((d) => (
      <mesh key={d} position={[d * 0.55 * s, 0, 0]} rotation={[0, 0, d > 0 ? -Math.PI / 2 : Math.PI / 2]}>
        <coneGeometry args={[0.2 * s, 0.34 * s, 3]} />
        <meshBasicMaterial color="#ffe66d" transparent opacity={0.85} depthWrite={false} />
      </mesh>
    ))}
  </group>
);

// Panah tanah lurus memanjang (jalur hero).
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

// Bendera emas festival BESAR: tiang tertancap tanah +
// gundukan + bayangan kontak, kain segitiga emas berkibar,
// lingkaran lambang. Tidak melayang tanpa jangkar.
const GoldFlag = ({ p, t, s = 1 }: any) => (
  <group position={p} scale={[s, s, s]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
      <circleGeometry args={[0.34, 22]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
    </mesh>
    <Ball p={[0, 0.02, 0]} r={0.3} color="#8a6a45" sy={0.3} />
    <Cyl p={[0, 1.05, 0]} r={0.055} h={2.1} color="#6b4a2b" />
    <Ball p={[0, 2.16, 0]} r={0.1} color="#ffd93b" emissive="#ffb400" />
    <group position={[0, 1.82, 0]} rotation={[0, Math.sin(t * 2.6) * 0.3, Math.sin(t * 3.4) * 0.06]}>
      <Box p={[0.32, 0, 0]} s={[0.64, 0.5, 0.04]} color="#f7c948" emissive="#d4a017" />
      <Cone p={[0.78, 0, 0]} r={0.25} h={0.36} color="#f7c948" rz={-Math.PI / 2} sz={0.12} />
      <Cyl p={[0.32, 0, 0.04]} r={0.14} h={0.05} color="#fff3d6" rx={Math.PI / 2} />
    </group>
  </group>
);

// Sungai + papan sempit memanjang + tiang penyangga di air.
// Papan lebar 0,55 hanya muat jalan lurus; warga menyamping
// kakinya keluar papan (beat 13). Permukaan papan y0,04,
// kaki cast menapak baseY=0, bayangan kontak di atasnya.
const RiverBridge = ({ t }: any) => (<>
  <Box p={[0, 0.01, (RIVER.z0 + RIVER.z1) / 2]} s={[16, 0.05, RIVER.z1 - RIVER.z0]}
    color="#1e9be0" />
  <Box p={[0, 0.025, (RIVER.z0 + RIVER.z1) / 2]} s={[16, 0.02, (RIVER.z1 - RIVER.z0) * 0.55]}
    color="#37b6f2" />
  {[-2.6, -1.3, 0.9, 2.2, -0.4, 1.6].map((x, i) => (
    <Box key={i} p={[x + Math.sin(t * 2 + i * 2) * 0.12, 0.05, -2.25 - (i % 3) * 0.5]}
      s={[0.85, 0.02, 0.14]} color="#c9f1ff" />
  ))}
  {/* tepi sungai pasir + garis buih putih kedua sisi */}
  <Box p={[0, 0.02, RIVER.z1 + 0.15]} s={[16, 0.06, 0.3]} color="#e8dcc0" />
  <Box p={[0, 0.02, RIVER.z0 - 0.15]} s={[16, 0.06, 0.3]} color="#e8dcc0" />
  <Box p={[0, 0.045, RIVER.z1 - 0.05]} s={[16, 0.03, 0.1]} color="#ffffff" />
  <Box p={[0, 0.045, RIVER.z0 + 0.05]} s={[16, 0.03, 0.1]} color="#ffffff" />
  {/* papan SEMPIT memanjang menyeberangi sungai: dek terang,
      lis tepi putih + ujung merah agar terbaca dari kamera */}
  <group position={[PLANK.cx, 0, (PLANK.z0 + PLANK.z1) / 2]}>
    <Box p={[0, 0, 0]} s={[PLANK.w, 0.12, PLANK.z1 - PLANK.z0]} color="#c98a4b" />
    {[-PLANK.w / 2 + 0.045, PLANK.w / 2 - 0.045].map((dx) => (
      <Box key={dx} p={[dx, 0.07, 0]} s={[0.09, 0.035, PLANK.z1 - PLANK.z0]} color="#fff3d6" />
    ))}
    {[-0.85, -0.45, -0.05, 0.35, 0.75].map((dz) => (
      <Box key={dz} p={[0, 0.065, dz]} s={[PLANK.w - 0.05, 0.03, 0.1]} color="#8a5a33" />
    ))}
    <Box p={[0, 0.07, (PLANK.z1 - PLANK.z0) / 2 - 0.07]} s={[PLANK.w, 0.04, 0.14]} color="#e74c3c" />
    <Box p={[0, 0.07, -(PLANK.z1 - PLANK.z0) / 2 + 0.07]} s={[PLANK.w, 0.04, 0.14]} color="#e74c3c" />
    {/* tiang penyangga tertancap di sungai */}
    {[-0.7, 0, 0.7].map((dz) => [-0.21, 0.21].map((dx) => (
      <Cyl key={dz + '-' + dx} p={[dx, -0.14, dz]} r={0.075} h={0.5} color="#6b4a2b" />
    )))}
  </group>
  {/* batu tepi sungai jauh dari papan */}
  {[[-1.9, -2.2], [2.0, -3.3], [-2.3, -3.35]].map(([x, z], i) => (
    <Ball key={i} p={[x, 0.1, z]} r={0.3} color="#95a5a6" sy={0.65} />
  ))}
</>);

// Rompi polisi (tanpa topi): torso biru + garis emas + lencana.
const PoliceVest = ({ c }: any) => c ? (
  <CastGroup c={c}>
    <Box p={[0, 0.95, 0.3]} s={[0.64, 0.72, 0.07]} color="#1d4e9e" />
    <Box p={[0, 0.8, 0.36]} s={[0.64, 0.11, 0.04]} color="#f7c948" />
    <Ball p={[-0.18, 1.12, 0.38]} r={0.09} color="#ffd93b" emissive="#ffb400" />
  </CastGroup>
) : null;

// Tongkat nenek menempel cast: tiang + gagang melengkung,
// tangan asli mom di gagangnya (stage hands r).
const Cane = ({ c }: any) => c ? (
  <CastGroup c={c}>
    <Cyl p={[-0.58, 0.45, 0.3]} r={0.035} h={0.9} color="#8a5a33" />
    <mesh position={[-0.58, 0.92, 0.3]} rotation={[0, 0, 0.6]}>
      <torusGeometry args={[0.11, 0.032, 8, 16, Math.PI]} />
      <meshStandardMaterial color="#6b4a2b" roughness={0.9} />
    </mesh>
    <Ball p={[-0.58, 0.03, 0.3]} r={0.06} color="#5d4037" />
  </CastGroup>
) : null;

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  const dad = byWho('dad');
  const mom = byWho('mom');
  const signs = (SIGNS[shot] || []).map((sg, i) => (
    <TextSign key={'sign' + i} p={sg.p} lines={sg.lines} w={sg.w}
      bg={sg.bg} fg={sg.fg} post={sg.post} hang={sg.hang} />
  ));
  const river = shot >= 11 && shot <= 18;
  switch (shot) {
    case 1: return (<>{signs}
      <Flag p={[-1.62, 0, -2.4]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.62, 0, -2.4]} color="#3498db" t={t} i={1} />
      <FootTrail x={-0.75} z={-1.15} dir={1} n={5} />
      <SideArrow x={0.35} z={-1.05} />
      <StraightArrow x={-0.68} z={-0.15} />
    </>);
    case 2: return (<>{signs}
      {/* menara alarm BESAR: lonceng + lampu merah + lengkung bunyi */}
      <group position={[0.2, 0, -3.4]}>
        <Box p={[0, 1.05, 0]} s={[0.36, 2.1, 0.36]} color="#46538a" />
        <Box p={[0, 2.32, 0]} s={[0.95, 0.16, 0.75]} color="#a63d2f" />
        <Cone p={[0, 1.98, 0.12]} r={0.4} h={0.64} color="#f7c948" rx={Math.PI} />
        <Ball p={[0, 1.66, 0.12]} r={0.15} color="#e67e22" />
        <Ball p={[0, 2.58, 0.12]} r={0.22 + Math.sin(t * 10) * 0.04}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[0.48, 2.0, -3.15]} t={t} color="#ffb400" s={0.8} />
      <SoundArcs p={[-0.08, 2.0, -3.15]} t={t} color="#ffb400" s={-0.85} />
      <FootTrail x={-0.9} z={-1.35} dir={1} n={4} />
    </>);
    case 3: return (<>{signs}
      <group position={[2.4, 0, -3.8]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
      <FootTrail x={-1.5} z={-1.35} dir={1} n={6} />
      <SideArrow x={-0.45} z={-1.3} />
    </>);
    case 4: { const baker = byWho('dad'); return (<>{signs}
      {/* tukang roti menyamping: celemek + nampan DI DEPAN DADA
          (y0,98) dipegang dua tangan asli di tepinya, wajah
          utuh di atas nampan, roti di atas nampan */}
      {baker && <CastGroup c={baker}>
        <Box p={[0, 1.0, 0.31]} s={[0.52, 0.56, 0.06]} color="#ffffff" />
        <Box p={[0, 1.24, 0.32]} s={[0.52, 0.09, 0.04]} color="#e67e22" />
        <group position={[0, 0.98, 0.42]}
          rotation={[Math.sin(t * 5) * 0.03, 0, Math.sin(t * 4.1) * 0.04]}>
          <Box p={[0, 0, 0]} s={[0.84, 0.07, 0.46]} color="#8d959e" />
          <Box p={[0, -0.055, 0]} s={[0.9, 0.04, 0.52]} color="#6e767f" />
          {[-0.3, 0, 0.3].map((dx, i) => (
            <Ball key={i} p={[dx, 0.14 + Math.abs(Math.sin(t * 5 + i * 2.1)) * 0.02, 0]}
              r={0.14} color="#e8a856" sy={0.75} />
          ))}
        </group>
      </CastGroup>}
      <FootTrail x={-1.6} z={-0.75} dir={1} n={5} />
    </>); }
    case 5: return (<>{signs}
      <Cane c={mom} />
      <FootTrail x={-1.7} z={-0.9} dir={1} n={5} />
      <SideArrow x={-0.55} z={-0.85} s={0.9} />
    </>);
    case 6: return (<>{signs}
      {/* debat A/B: panah menyamping kiri vs panah lurus kanan */}
      <SideArrow x={-0.08} z={-1.05} s={0.82} />
      <StraightArrow x={0.68} z={-0.2} s={1.1} />
      <Flag p={[-1.45, 0, -2.35]} color="#2471a3" t={t} i={2} />
      <Flag p={[1.5, 0, -2.35]} color="#c0392b" t={t} i={3} />
    </>);
    case 7: return (<>{signs}
      <PoliceVest c={dad} />
      <Car p={[-1.7, 0, -4.3]} color="#e74c3c" />
      <Car p={[1.75, 0, -4.3]} color="#3498db" />
      <Car p={[0.1, 0, -5.6]} color="#f7c948" />
      {/* rambu berhenti KECIL di antara polisi dan hero */}
      <group position={[0.18, 0, -1.25]}>
        <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#6b4a2b" />
        <Cyl p={[0, 1.18, 0]} r={0.32} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.18, 0.06]} s={[0.44, 0.14, 0.03]} color="#ffffff" />
      </group>
      <FootTrail x={-1.7} z={-1.25} dir={1} n={5} />
    </>);
    case 8: return (<>{signs}
      {/* lengkung oleng di samping hero (bukan di wajah) +
          jejak kaki bengkok bekas mencoba menyamping */}
      {hero && <SoundArcs p={[hero.p[0] + 0.85, 0.8, hero.p[2] + 0.1]} t={t} color="#b9c6d2" s={0.85} />}
      {hero && <SoundArcs p={[hero.p[0] - 0.85, 0.8, hero.p[2] + 0.1]} t={t} color="#b9c6d2" s={-0.85} />}
      <FootTrail x={-1.15} z={-0.55} dir={1} n={4} />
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
      {signs}
      <FootTrail x={-1.5} z={-1.5} dir={1} n={5} />
    </>);
    case 10: return (<>{signs}
      <FootTrail x={-1.7} z={-1.05} dir={1} n={4} />
      <StraightArrow x={0.6} z={-0.25} s={0.9} />
    </>);
    case 11: case 12: case 13: case 14: case 15: case 16: case 17: return (<>{signs}
      <RiverBridge t={t} />
      <GoldFlag p={FLAG_FAR} t={t} s={1.3} />
      {shot === 13 && byWho('maya') && (() => { const m = byWho('maya');
        const side = m.p[0] >= PLANK.cx ? 1 : -1;
        const fx = m.p[0] + side * 0.34;
        return (<>
          {[0.22, 0.38].map((r, i) => (
            <mesh key={i} rotation={[-Math.PI / 2, 0, 0]}
              position={[fx, 0.055 + i * 0.004, m.p[2]]} renderOrder={2}>
              <ringGeometry args={[r - 0.05, r, 26]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.85 - i * 0.3} depthWrite={false} />
            </mesh>
          ))}
          {[-0.16, 0, 0.16].map((dx, i) => (
            <Ball key={'sp' + i} p={[fx + dx, 0.16 + Math.abs(Math.sin(t * 7 + i * 2)) * 0.12, m.p[2] + 0.1]}
              r={0.055} color="#c9f1ff" />
          ))}
        </>); })()}
      {shot === 14 && <PoliceVest c={dad} />}
      {shot === 15 && <Cane c={mom} />}
      {shot === 17 && hero && <StraightArrow x={0.15} z={-1.55} s={0.9} />}
      {/* bendera sisi di LATAR seberang (bukan foreground tepi
          dekat): tidak menutup wajah cast seberang beat 11-17 */}
      <Flag p={[-2.6, 0, -4.35]} color="#e74c3c" t={t} i={5} />
      <Flag p={[2.75, 0, -4.35]} color="#f7c948" t={t} i={6} />
    </>);
    case 18: return (<>{signs}
      <RiverBridge t={t} />
      {/* bendera emas di kedua tangan asli hero profil: tiang
          diagonal lewat persis kedua tangan IK, kain emas di
          atas bebas wajah, hero menapak papan sempit */}
      {hero && <CastGroup c={hero}>
        <RopeSeg a={FLAG_POLE.a} b={FLAG_POLE.b} r={0.042} color="#6b4a2b" />
        <Ball p={[FLAG_POLE.b[0] + 0.02, FLAG_POLE.b[1] + 0.06, FLAG_POLE.b[2]]}
          r={0.1} color="#ffd93b" emissive="#ffb400" />
        <group position={FLAG_CLOTH.c} rotation={[0, Math.sin(t * 3) * 0.18, 0.06]}>
          <Box p={[0, 0, 0]} s={[FLAG_CLOTH.w, FLAG_CLOTH.h, 0.04]} color="#f7c948" emissive="#d4a017" />
          <Cone p={[FLAG_CLOTH.w / 2 + 0.17, 0, 0]} r={0.26} h={0.38} color="#f7c948" rz={-Math.PI / 2} sz={0.12} />
          <Cyl p={[0, 0, 0.04]} r={0.15} h={0.05} color="#fff3d6" rx={Math.PI / 2} />
        </group>
      </CastGroup>}
      <Flag p={[-1.68, 0, -1.55]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.72, 0, -1.55]} color="#f7c948" t={t} i={8} />
    </>);
    case 19: return (<>{signs}
      <RiverBridge t={t} />
      <GoldFlag p={FLAG_NEAR} t={t} s={1.0} />
      <Flag p={[-1.68, 0, -1.7]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.72, 0, -1.7]} color="#f7c948" t={t} i={8} />
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[i % 2 ? 1.55 + (i * 37 % 10) / 16 : -2.15 - (i * 37 % 10) / 20,
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.0 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
    </>);
    case 20: return (<>{signs}
      <RiverBridge t={t} />
      <GoldFlag p={[0.58, 0, -1.62]} t={t} s={1.0} />
      <SideArrow x={-0.8} z={-1.1} s={1.05} />
      <StraightArrow x={0.68} z={-0.25} s={1.05} />
    </>);
    default: return null;
  }
};
