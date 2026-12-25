// Set DUNIA 3D v3: jalan aspal bertekstur marka + trotoar +
// rumput, rumah genteng oranye berdimensi, pagar kayu, pohon,
// pot bunga, langit/matahari/awan 3D. Karakter kit roblox
// berdimensi + overlay lembut: ibu hijab teal berlapis + gamis
// magenta (kerucut halus), tukang topi jerami + handuk oranye.
// Bayangan kontak elips di kaki/objek (kit noshadow, pola ep04).
// Frame penuh: tanah 34x34, tidak ada lantai kayu panggung.
import React from 'react';
import { Roblox } from '../../engine/chars/roblox';
import { SHOTS, animateCast } from './stage';
import { SHOT_START, FPS } from './timeline';
import { Box, Ball, Cyl, Cone, House3D, Fence3D, Tree3D, BeatProps, ContactShadow } from './props';

const Planter = ({ p }: any) => (
  <group position={p}>
    <Cyl p={[0, 0.26, 0]} r={0.34} h={0.52} color="#b5651d" />
    <Ball p={[0, 0.72, 0]} r={0.42} color="#2f8f4e" />
    {[[-0.26, 0.95, 0.2], [0.05, 1.05, 0.26], [0.3, 0.9, 0.16]].map((q, i) => (
      <Ball key={i} p={q} r={0.13} color={['#ff6b9d', '#ffd93b', '#ff8c42'][i]} />
    ))}
  </group>
);

// Overlay ibu: hijab bola lembut di belakang wajah (wajah kit
// tetap terlihat di depan), drape kerucut bahu, gamis kerucut
// halus sampai mata kaki. Posisi mengikuti cast teranimasi.
const IbuOverlay = ({ p }: any) => (
  <group position={p}>
    <Ball p={[0, 1.74, -0.17]} r={0.47} color="#0e7c86" sy={1.22} sz={0.82} />
    <Ball p={[0, 1.98, -0.1]} r={0.4} color="#1299a6" sy={0.72} sz={0.85} />
    <Cone p={[0, 1.18, -0.12]} r={0.56} h={0.95} color="#0e7c86" sz={0.8} />
    <Cone p={[0, 0.58, -0.04]} r={0.64} h={1.2} color="#c2185b" sz={0.82} />
    <TorusHem />
  </group>
);
const TorusHem = () => (
  <mesh position={[0, 0.06, -0.04]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.82, 1]}>
    <torusGeometry args={[0.6, 0.055, 10, 30]} />
    <meshStandardMaterial color="#9c1250" roughness={0.9} />
  </mesh>
);

// Overlay tukang: topi jerami lebar + kubah, handuk oranye bahu.
const TukangOverlay = ({ p }: any) => (
  <group position={p}>
    <Cyl p={[0, 2.04, 0]} r={0.56} h={0.07} color="#e8c96a" />
    <Ball p={[0, 2.1, 0]} r={0.36} color="#f0d47e" sy={0.55} />
    <Cyl p={[0, 2.06, 0]} r={0.38} h={0.09} color="#c9a227" />
    <Box p={[0.48, 1.28, 0.05]} s={[0.24, 0.85, 0.34]} color="#f28c28" rz={0.08} />
  </group>
);

export const TukangSayurSet = ({ shot, f }: { shot: number; f: number }) => {
  const t = Math.max(0, (f - SHOT_START[shot - 1]) / FPS);
  const cast = SHOTS[shot] || SHOTS[1];
  const live = cast.map((c, i) => animateCast(c, t, i));
  return (
    <group>
      {/* langit 3D: matahari, awan bola, bukit jauh */}
      <Ball p={[-8.5, 8.8, -14]} r={1.35} color="#ffd93b" emissive="#ffcf2e" />
      {[[-5.5, 7.4, -13], [4.5, 8.4, -14], [0.5, 9.2, -15]].map((p, i) => (
        <group key={i} position={[p[0] + Math.sin(f / 170 + i * 2.1) * 0.9, p[1], p[2]] as any}>
          <Ball p={[0, 0, 0]} r={1.0} color="#ffffff" sy={0.52} />
          <Ball p={[0.95, -0.12, 0]} r={0.74} color="#ffffff" sy={0.52} />
          <Ball p={[-0.95, -0.15, 0]} r={0.68} color="#f2f8ff" sy={0.52} />
        </group>
      ))}
      <Ball p={[-10, -1.4, -15]} r={5.5} color="#6db56d" sy={0.55} />
      <Ball p={[10, -1.6, -15]} r={6} color="#5da75d" sy={0.55} />
      {/* tanah: rumput dasar + jalan aspal foreground + trotoar */}
      <Box p={[0, -0.06, 0]} s={[36, 0.12, 36]} color="#79b657" />
      <Box p={[0, 0.005, 2.6]} s={[36, 0.05, 7.6]} color="#565d66" />
      <Box p={[0, 0.03, 2.6]} s={[36, 0.02, 7.6]} color="#646c76" opacity={0.55} />
      {[-7.5, -5, -2.5, 0, 2.5, 5, 7.5].map((x) => (
        <Box key={x} p={[x, 0.045, 3.4]} s={[1.5, 0.025, 0.22]} color="#f5f5f0" />
      ))}
      {[-6, -3.4, -0.8, 1.8, 4.4, 7].map((x, i) => (
        <Ball key={x} p={[x, 0.03, 1.5 + (i % 3) * 1.1]} r={0.16} color="#4c535c" sy={0.16} />
      ))}
      <Box p={[0, 0.07, -1.35]} s={[36, 0.14, 0.85]} color="#cbb59a" />
      <Box p={[0, 0.145, -1.35]} s={[36, 0.02, 0.85]} color="#dcc7ab" />
      {[-6, -3, 0, 3, 6].map((x) => (
        <Box key={x} p={[x, 0.16, -1.35]} s={[0.06, 0.02, 0.85]} color="#b39a78" />
      ))}
      {/* rumah + pagar + pohon + pot */}
      <House3D />
      <Fence3D z={-2.95} />
      <Tree3D p={[-3.6, 0, -2.5]} s={1.15} />
      <Tree3D p={[3.7, 0, -2.7]} s={1.0} />
      <Tree3D p={[-5.6, 0, 0.6]} s={1.3} />
      <Tree3D p={[5.7, 0, 0.2]} s={1.22} />
      <Planter p={[-2.35, 0, -2.35]} />
      <Planter p={[2.4, 0, -2.4]} />
      <Planter p={[-2.9, 0, 1.9]} />
      <Planter p={[3.0, 0, 1.6]} />
      {/* tiang listrik + kabel (kedalaman latar Indonesia) */}
      <group position={[-4.6, 0, -3.4]}>
        <Cyl p={[0, 2.6, 0]} r={0.09} h={5.2} color="#5d4a36" />
        <Box p={[0, 4.85, 0]} s={[1.5, 0.1, 0.1]} color="#5d4a36" />
      </group>
      <group position={[4.6, 0, -3.4]}>
        <Cyl p={[0, 2.6, 0]} r={0.09} h={5.2} color="#5d4a36" />
        <Box p={[0, 4.85, 0]} s={[1.5, 0.1, 0.1]} color="#5d4a36" />
      </group>
      <Box p={[0, 4.72, -3.4]} s={[9.2, 0.035, 0.035]} color="#2c2c3a" rz={0.012} />
      {/* prop gag per shot */}
      <BeatProps shot={shot} f={f} t={t} />
      {/* bayangan kontak tokoh */}
      {live.map((c) => (
        <ContactShadow key={'sh' + c.who} p={[c.p[0] + 0.14, 0, c.p[2]]} r={0.46} opacity={0.34} />
      ))}
      {/* tokoh kit + overlay identitas */}
      {live.map((c) => (
        <group key={c.who} position={[c.p[0], 0, c.p[2]]} rotation={[c.lean, 0, 0]}>
          <group position={[-c.p[0], 0, -c.p[2]]}>
            <Roblox c={{ ...c, p: [c.p[0], 0, c.p[2]] } as any} />
          </group>
          {c.who === 'mom' && <IbuOverlay p={[0, 0, 0]} />}
          {c.who === 'dad' && <TukangOverlay p={[0, 0, 0]} />}
        </group>
      ))}
    </group>
  );
};
