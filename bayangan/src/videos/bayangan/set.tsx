// Set kota hidup: jalan bermarka, rumah warna-warni pintu+jendela, pohon,
// awan/matahari/bulan, kios pasar, pagar, bunga, lampu jalan, lampion
// festival, papan aturan berteks (canvas texture), saklar darurat.
// Bayangan siluet DI ATAS jalan (y=0.07; v2 y=0.02 tertanam di bawah
// permukaan jalan y=0.03 sehingga tak terlihat): warga memanjang ke
// DEPAN (+z arah kamera), hero kecil tertinggal di BELAKANG (-z).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Roblox } from '../../engine/chars/roblox';
import { SHOTS, shadowOf, animateCast } from './stage';
import { SHOT_START, FPS } from './timeline';
import { todForShot } from './look';

const Box = ({ p, s, color, ry = 0, emissive }: any) => (
  <mesh position={p} rotation={[0, ry, 0]}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={color} roughness={0.9}
      emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.2 : 0} />
  </mesh>
);
const Ball = ({ p, r, color, emissive, sy = 1 }: any) => (
  <mesh position={p} scale={[1, sy, 1]}>
    <sphereGeometry args={[r, 18, 14]} />
    <meshStandardMaterial color={color} roughness={0.85}
      emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.5 : 0} />
  </mesh>
);

const Sign = ({ p, ry = 0.22 }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 640; cv.height = 400;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#fff3d6'; g.fillRect(0, 0, 640, 400);
    g.strokeStyle = '#b3392e'; g.lineWidth = 26; g.strokeRect(13, 13, 614, 374);
    g.fillStyle = '#b3392e'; g.textAlign = 'center';
    g.font = '900 92px Arial, sans-serif';
    g.fillText('JANGAN', 320, 118);
    g.fillText('BERHENTI', 320, 222);
    g.fillText('MENDADAK!', 320, 326);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Box p={[-0.85, 0.95, 0]} s={[0.14, 1.9, 0.14]} color="#6b4a2b" />
      <Box p={[0.85, 0.95, 0]} s={[0.14, 1.9, 0.14]} color="#6b4a2b" />
      <Box p={[0, 2.15, 0]} s={[2.7, 1.7, 0.1]} color="#8a5a33" />
      <mesh position={[0, 2.15, 0.06]}>
        <planeGeometry args={[2.55, 1.59]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

const Shadow = ({ x, z, ahead, scale, point, phase = 0 }: any) => {
  const swing = Math.sin(phase * Math.PI) * 0.55;
  const len = (Math.abs(ahead) * 0.52 * scale + 0.6) * (1 + Math.sin(phase * Math.PI * 2) * 0.035);
  const dir = Math.sign(ahead) || 1;
  const mat = <meshBasicMaterial color="#171733" transparent opacity={0.78} depthWrite={false} />;
  return (
    <group position={[x, 0.07, z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, dir * len / 2]}>
        <planeGeometry args={[0.62 * scale, len]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[Math.sin(phase * Math.PI * 2) * 0.06 * scale, 0.005, dir * (len + 0.22 * scale)]}>
        <circleGeometry args={[0.34 * scale, 24]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0.5 + swing]} position={[-0.42 * scale, 0.005, dir * (len - 0.35)]}>
        <planeGeometry args={[0.18 * scale, 0.95 * scale]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, -0.5 - swing]} position={[0.42 * scale, 0.005, dir * (len - 0.35)]}>
        <planeGeometry args={[0.18 * scale, 0.95 * scale]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, dir * 0.12]}>
        <circleGeometry args={[0.36 * scale, 24]} />{mat}
      </mesh>
      {point ? <Box p={[0.55, 0.02, -len - 0.7]} s={[0.16, 0.05, 1.1]} color="#171733" /> : null}
    </group>
  );
};

const Tree = ({ p, s = 1, night }: any) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.7, 0]} s={[0.28, 1.4, 0.28]} color="#7a4a2b" />
    <Ball p={[0, 1.95, 0]} r={0.95} color={night ? '#2e5d43' : '#3f9e57'} />
    <Ball p={[-0.6, 1.55, 0.2]} r={0.62} color={night ? '#27513a' : '#35914e'} />
    <Ball p={[0.6, 1.6, -0.15]} r={0.66} color={night ? '#35704c' : '#4caf63'} />
  </group>
);

const House = ({ x, z, i, night, lit }: any) => {
  const wall = ['#e07856', '#e9c46a', '#7fb3d5', '#c39bd3', '#82c99b', '#f0a6a6'][i % 6];
  const roof = ['#a63d2f', '#8a5a33', '#5d6d9e', '#7a3b5e'][i % 4];
  const face = x < 0 ? 1 : -1;
  const win = night ? (lit ? '#ffd97a' : '#33415e') : '#dff3ff';
  const em = night && lit ? '#ffbe55' : undefined;
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, 1.6, 0]} s={[3.6, 3.2, 3.8]} color={wall} />
      <Box p={[0, 3.55, 0]} s={[4.1, 0.75, 4.3]} color={roof} />
      <Box p={[0, 4.15, 0]} s={[2.6, 0.5, 3.0]} color={roof} />
      <Box p={[face * 1.83, 0.85, 0.7]} s={[0.08, 1.7, 0.95]} color="#6b4a2b" />
      <Box p={[face * 1.83, 2.2, -0.9]} s={[0.08, 0.95, 0.95]} color={win} emissive={em} />
      <Box p={[face * 1.83, 2.2, 0.95]} s={[0.08, 0.95, 0.95]} color={win} emissive={em} />
      <Box p={[-0.9, 2.2, 1.93]} s={[0.95, 0.95, 0.08]} color={win} emissive={em} />
      <Box p={[0.9, 1.1, 1.93]} s={[0.95, 1.3, 0.08]} color={win} emissive={em} />
    </group>
  );
};

const Stall = ({ p, color, ry = 0 }: any) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 0.55, 0]} s={[1.9, 1.1, 1.0]} color="#a9713f" />
    <Box p={[-0.85, 1.35, -0.4]} s={[0.1, 1.7, 0.1]} color="#6b4a2b" />
    <Box p={[0.85, 1.35, -0.4]} s={[0.1, 1.7, 0.1]} color="#6b4a2b" />
    <Box p={[0, 2.3, 0]} s={[2.3, 0.14, 1.5]} color={color} />
    {[-0.6, 0, 0.6].map((dx, i) => (
      <Ball key={i} p={[dx, 1.28, 0.25]} r={0.24} color={['#e74c3c', '#f39c12', '#27ae60'][i]} />
    ))}
  </group>
);

export const BayanganSet = ({ shot, f }: { shot: number; f: number }) => {
  const tod = todForShot(shot);
  const night = tod.startsWith('rbxnight');
  const lit = tod !== 'rbxnight';
  const cast = SHOTS[shot] || SHOTS[1];
  return (
    <group>
      {!night && <Ball p={[-7.5, 8.5, -14]} r={1.5} color="#ffd93b" emissive="#ffcf2e" />}
      {night && <Ball p={[7, 8.5, -14]} r={1.1} color="#f4f1de" emissive="#e8e4c9" />}
      {!night && [[-6, 7.6, -13], [4.5, 8.6, -14], [0, 9.4, -15]].map((p, i) => (
        <group key={i} position={[p[0] + Math.sin(f / 160 + i * 2.1) * 1.1, p[1], p[2]] as any}>
          <Ball p={[0, 0, 0]} r={1.05} color="#ffffff" sy={0.55} />
          <Ball p={[1.0, -0.12, 0]} r={0.78} color="#ffffff" sy={0.55} />
          <Ball p={[-1.0, -0.15, 0]} r={0.72} color="#f2f8ff" sy={0.55} />
        </group>
      ))}
      {night && Array.from({ length: 26 }, (_, i) => (
        <Ball key={i} p={[-11 + (i * 37 % 22), 6.5 + (i * 13 % 5), -14]} r={0.09} color="#ffffff" emissive="#ffffff" />
      ))}
      <Ball p={[-9, -1.2, -15]} r={5.5} color={night ? '#22304d' : '#6db56d'} sy={0.55} />
      <Ball p={[9, -1.4, -15]} r={6} color={night ? '#1d2a44' : '#5da75d'} sy={0.55} />
      <Box p={[0, -0.05, 0]} s={[34, 0.1, 34]} color={night ? '#33406b' : '#7fbf5f'} />
      <Box p={[0, 0.01, 0]} s={[7.4, 0.04, 34]} color={night ? '#4a5480' : '#aeb6bf'} />
      {[-13, -10, -7, -4, -1, 2, 5, 8, 11].map((z) => (
        <Box key={z} p={[0, 0.045, z]} s={[0.32, 0.02, 1.5]} color={night ? '#8d97c4' : '#ffffff'} />
      ))}
      {[-4.1, 4.1].map((x) => (
        <Box key={x} p={[x, 0.06, 0]} s={[0.9, 0.12, 34]} color={night ? '#5a6390' : '#d8cfc0'} />
      ))}
      {[-4.7, 4.7].map((x) => [-9, -6, -3, 0, 3, 6, 9].map((z) => (
        <Box key={`${x}-${z}`} p={[x, 0.42, z]} s={[0.1, 0.84, 0.1]} color="#8a5a33" />
      )))}
      {Array.from({ length: 22 }, (_, i) => (
        <Ball key={i} p={[(i % 2 ? 4.55 : -4.55), 0.22, -10 + i]} r={0.14}
          color={['#ff6b9d', '#ffd93b', '#ff8c42', '#c39bd3'][i % 4]} />
      ))}
      {[-7.2, 7.2].map((x) => [-7.5, -3.2, 1.2, 5.6].map((z, i) => (
        <House key={`${x}-${z}`} x={x} z={z} i={i + (x > 0 ? 2 : 0)} night={night} lit={lit} />
      )))}
      {[[-5.4, -5.5], [5.4, -1], [-5.4, 3.6], [5.4, 7.2], [-5.6, -10]].map((p, i) => (
        <Tree key={i} p={[p[0], 0, p[1]]} s={1 + (i % 3) * 0.16} night={night} />
      ))}
      {[-4.4, 4.4].map((x) => [-6.5, 0.5, 7].map((z) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <Box p={[0, 1.5, 0]} s={[0.12, 3, 0.12]} color="#3d4451" />
          <Ball p={[0, 3.15, 0]} r={0.3} color={lit ? '#ffe29a' : '#565d6e'}
            emissive={lit && night ? '#ffc65c' : undefined} />
        </group>
      )))}
      <Stall p={[-5.6, 0, 0.8]} color="#e74c3c" ry={0.5} />
      <Stall p={[5.6, 0, -4.4]} color="#3498db" ry={-0.5} />
      {(shot === 1 || shot === 7) && <Sign p={[-3.1, 0, -2.2]} />}
      {shot >= 11 && [-5.5, -2.2, 1.1].map((z, row) => (
        <group key={z}>
          {[-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].map((x, i) => (
            <Ball key={x} p={[x, 3.9 - Math.abs(x) * 0.16 + Math.sin(f / 9 + x + row) * 0.05, z]}
              r={0.3} color={lit ? ['#ffb84d', '#ff6b9d', '#4ecdc4', '#ffd93b'][i % 4] : '#4a4a55'}
              emissive={lit ? ['#ff9a2e', '#ff4d84', '#2ec4b6', '#ffcf2e'][i % 4] : undefined} />
          ))}
        </group>
      ))}
      {shot >= 15 && (
        <group position={[1.7, 0, -2.6]}>
          <Box p={[0, 0.85, 0]} s={[0.55, 1.7, 0.4]} color="#c0392b" />
          <Box p={[0, 1.3, 0.24]} s={[0.18, 0.55, 0.1]} color="#f1c40f" emissive="#f39c12" />
        </group>
      )}
      {(() => {
        const t = Math.max(0, (f - SHOT_START[shot - 1]) / FPS);
        const live = cast.map((c, i) => animateCast(c, t, i));
        return (<>
          {live.map((c) => {
            const sh = shadowOf(shot, c.who);
            return <Shadow key={'s' + c.who} x={c.p[0]} z={c.p[2]} ahead={sh.ahead} scale={sh.scale} phase={c.phase} point={shot === 16 && c.who === 'kid'} />;
          })}
          {live.map((c) => <Roblox key={c.who} c={c as any} />)}
          {live.filter((c) => c.who === 'kid').map((c) => (
            <Box key="pack" p={[c.p[0], 0.95 + Math.abs(Math.sin(c.phase * Math.PI)) * 0.045, c.p[2] - 0.36]} s={[0.52, 0.68, 0.3]} color="#f7c948" />
          ))}
        </>);
      })()}
    </group>
  );
};
