// Set ringan buatan sendiri (gaya kit): alun-alun, rumah balok, papan aturan,
// lampion festival, saklar darurat. Karakter = komponen asli kit (import
// diperbaiki adapt.py di runner). Bayangan = bidang gelap memanjang di tanah:
// warga 10 langkah ke depan, hero kecil di belakang (menunjuk di baris 16).
import React from 'react';
import { Roblox } from '../../engine/chars/roblox';
import { SHOTS, shadowOf } from './stage';
import { todForShot } from './look';

const Box = ({ p, s, color, ry = 0 }: any) => (
  <mesh position={p} rotation={[0, ry, 0]}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={color} roughness={0.9} />
  </mesh>
);

const Sign = ({ text, p }: any) => (
  <group position={p}>
    <Box p={[0, 0.9, 0]} s={[0.12, 1.8, 0.12]} color="#6b4a2b" />
    <Box p={[0, 2.0, 0]} s={[2.6, 0.85, 0.1]} color="#f5e6c8" />
    {/* teks papan dirender sprite canvas oleh engine kit bila tersedia;
        fallback: papan kosong + caption ASS menyebut aturan */}
  </group>
);

const Shadow = ({ x, z, ahead, scale, point }: any) => {
  const len = Math.abs(ahead) * 0.5 * scale;
  const dir = Math.sign(ahead) || 1;
  return (
    <group position={[x, 0.02, z + dir * (len / 2 + 0.3)]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.55 * scale, len]} />
        <meshBasicMaterial color="#14142b" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, dir * len / 2]}>
        <circleGeometry args={[0.3 * scale, 20]} />
        <meshBasicMaterial color="#14142b" transparent opacity={0.6} />
      </mesh>
      {point ? <Box p={[0.45, 0.05, -len / 2 - 0.4]} s={[0.14, 0.06, 0.9]} color="#14142b" /> : null}
    </group>
  );
};

export const BayanganSet = ({ shot, f }: { shot: number; f: number }) => {
  const tod = todForShot(shot);
  const night = tod.startsWith('rbxnight');
  const lit = tod !== 'rbxnight'; // padam total baris 12-16
  const cast = SHOTS[shot] || SHOTS[1];
  return (
    <group>
      {/* tanah alun-alun + jalan */}
      <Box p={[0, -0.05, 0]} s={[30, 0.1, 30]} color={night ? '#2b3350' : '#8fae6b'} />
      <Box p={[0, 0.01, 0]} s={[7, 0.04, 30]} color={night ? '#3a4060' : '#9aa0a8'} />
      {/* rumah balok kiri-kanan, jendela menyala malam */}
      {[-6.5, 6.5].map((x) => [-6, -1.5, 3, 7.5].map((z, i) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <Box p={[0, 1.5, 0]} s={[3.4, 3, 3.6]} color={['#c96f4a', '#d9b26a', '#7fa3c9', '#b57fa3'][i]} />
          <Box p={[0, 3.35, 0]} s={[3.8, 0.7, 4]} color="#7a3b2e" />
          <Box p={[x < 0 ? 1.72 : -1.72, 1.7, 0]} s={[0.06, 0.9, 0.9]} color={night && lit ? '#ffd97a' : '#cfe8ff'} />
        </group>
      )))}
      {/* papan aturan frame 0 + baris 7 */}
      {(shot === 1 || shot === 7) && <Sign text="JANGAN BERHENTI MENDADAK" p={[2.9, 0, -2.6]} />}
      {/* lampion festival */}
      {shot >= 11 && [-3.4, -1.7, 0, 1.7, 3.4].map((x) => (
        <mesh key={x} position={[x, 3.4 + Math.sin(f / 9 + x) * 0.06, -3.2]}>
          <sphereGeometry args={[0.34, 16, 12]} />
          <meshStandardMaterial color={lit ? '#ffb84d' : '#4a4a55'} emissive={lit ? '#ff9a2e' : '#000000'} emissiveIntensity={lit ? 1.6 : 0} />
        </mesh>
      ))}
      {/* saklar lampu darurat di belakang hero (twist baris 16-17) */}
      {shot >= 15 && (
        <group position={[1.6, 0, 3.4]}>
          <Box p={[0, 0.8, 0]} s={[0.5, 1.6, 0.35]} color="#c0392b" />
          <Box p={[0, 1.25, -0.22]} s={[0.16, 0.5, 0.1]} color="#f1c40f" />
        </group>
      )}
      {/* bayangan dulu, lalu karakter kit */}
      {cast.map((c) => {
        const sh = shadowOf(shot, c.who);
        return <Shadow key={'s' + c.who} x={c.p[0]} z={c.p[2]} ahead={sh.ahead} scale={sh.scale} point={shot === 16 && c.who === 'kid'} />;
      })}
      {cast.map((c) => <Roblox key={c.who} c={{ ...c, waveT: f / 24 } as any} />)}
      {/* ransel kuning hero */}
      {cast.filter((c) => c.who === 'kid').map((c) => (
        <Box key="pack" p={[c.p[0], 0.95, c.p[2] + 0.34]} s={[0.5, 0.65, 0.28]} color="#f7c948" />
      ))}
    </group>
  );
};
