// Set + LATAR KHAS PER BEAT (rebuild sinematografi 23 Des, teguran
// Riyan: latar membosankan). Dulu 19 beat = jalan abu + rumah sama.
// Sekarang tiap beat lokasi sendiri: 1 alun-alun air mancur+bunting,
// 2 tanah es senja, 3 fasad kantor pos+deretan kotak pos, 4 trek balap
// merah+tribun, 5 taman pagar+bunga raksasa, 6 halaman sekolah+tiang
// bendera+perosotan, 7 zebra cross+lampu lalu lintas, 8 jalan panjang
// kosong+gunung, 9 dinding bata poster, 10 teras rumah nenek dek kayu,
// 11-15 festival kios+lampion+kincir, 13 peti terguling panik,
// 14 fasad balai kota+tangga, 15 siluet kerumunan foreground,
// 16 plaza gelap sorot saklar+kabel, 17 festival menyala+konfeti,
// 18 gerbang taman fajar, 19 tanah belah dua warna kubu.
// Foreground parallax di tepi |x|>=2.6 (tidak menutup hero/papan,
// tidak ditabrak cast |x|<=1.14). Bayangan siluet tetap dari stage.
import React from 'react';
import { Roblox } from '../../engine/chars/roblox';
import { SHOTS, shadowOf, animateCast } from './stage';
import { SHOT_START, FPS } from './timeline';
import { todForShot } from './look';
import { Box, Ball, Cyl, Cone, BeatProps } from './props';

const Shadow = ({ x, z, ahead, scale, angle, phase = 0, point = false }: any) => {
  const swing = Math.sin(phase * Math.PI) * 0.55;
  const len = (Math.abs(ahead) * 0.42 * scale + 0.55) * (1 + Math.sin(phase * Math.PI * 2) * 0.03);
  const dir = Math.sign(ahead) || 1;
  const mat = <meshBasicMaterial color="#171733" transparent opacity={0.8} depthWrite={false} />;
  return (
    <group position={[x, 0.105, z]} rotation={[0, angle, 0]} renderOrder={2}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, dir * len / 2]}>
        <planeGeometry args={[0.6 * scale, len]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[Math.sin(phase * Math.PI * 2) * 0.05 * scale, 0.005, dir * (len + 0.2 * scale)]}>
        <circleGeometry args={[0.33 * scale, 24]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0.5 + swing]} position={[-0.4 * scale, 0.005, dir * (len - 0.32)]}>
        <planeGeometry args={[0.17 * scale, 0.9 * scale]} />{mat}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, point ? -1.15 : -0.5 - swing]}
        position={[point ? 0.62 : 0.4 * scale, 0.006, dir * (len - (point ? 0.05 : 0.32))]}>
        <planeGeometry args={[0.19 * scale, (point ? 1.75 : 0.9) * scale]} />{mat}
      </mesh>
      {point && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.28, 0.007, dir * (len + 0.32)]}>
          <circleGeometry args={[0.17, 20]} />{mat}
        </mesh>
      )}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, dir * 0.1]}>
        <circleGeometry args={[0.35 * scale, 24]} />{mat}
      </mesh>
    </group>
  );
};

const Tree = ({ p, s = 1, night, bare = false }: any) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.7, 0]} s={[0.28, 1.4, 0.28]} color="#7a4a2b" />
    {bare ? <>
      <Box p={[-0.45, 1.75, 0]} s={[0.12, 1.1, 0.12]} color="#5d4037" rz={0.65} />
      <Box p={[0.45, 1.85, 0]} s={[0.12, 1.25, 0.12]} color="#5d4037" rz={-0.6} />
      <Box p={[0, 2.05, 0]} s={[0.13, 1.3, 0.13]} color="#5d4037" rz={0.12} />
    </> : <>
      <Ball p={[0, 1.95, 0]} r={0.95} color={night ? '#2e5d43' : '#3f9e57'} />
      <Ball p={[-0.6, 1.55, 0.2]} r={0.62} color={night ? '#27513a' : '#35914e'} />
      <Ball p={[0.6, 1.6, -0.15]} r={0.66} color={night ? '#35704c' : '#4caf63'} />
    </>}
  </group>
);

const House = ({ x, z, i, night, lit }: any) => {
  const wall = ['#e07856', '#e9c46a', '#7fb3d5', '#c39bd3', '#82c99b', '#f0a6a6'][i % 6];
  const roof = ['#a63d2f', '#8a5a33', '#5d6d9e', '#7a3b5e'][i % 4];
  const face = x < 0 ? 1 : -1;
  const win = night ? (lit ? '#ffd97a' : '#2b3550') : '#dff3ff';
  const em = night && lit ? '#ffbe55' : undefined;
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, 1.6, 0]} s={[3.6, 3.2, 3.8]} color={wall} />
      <Box p={[0, 3.55, 0]} s={[4.1, 0.75, 4.3]} color={roof} />
      <Box p={[0, 4.15, 0]} s={[2.6, 0.5, 3.0]} color={roof} />
      <Box p={[face * 1.87, 0.85, 0.7]} s={[0.08, 1.7, 0.95]} color="#6b4a2b" />
      <Box p={[face * 1.87, 2.2, -0.9]} s={[0.08, 0.95, 0.95]} color={win} emissive={em} />
      <Box p={[face * 1.87, 2.2, 0.95]} s={[0.08, 0.95, 0.95]} color={win} emissive={em} />
      <Box p={[-0.9, 2.2, 1.96]} s={[0.95, 0.95, 0.08]} color={win} emissive={em} />
      <Box p={[0.9, 1.1, 1.96]} s={[0.95, 1.3, 0.08]} color={win} emissive={em} />
    </group>
  );
};

const Stall = ({ p, color, ry = 0, lit }: any) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 0.55, 0]} s={[1.9, 1.1, 1.0]} color="#a9713f" />
    <Box p={[-0.85, 1.45, -0.4]} s={[0.1, 1.95, 0.1]} color="#6b4a2b" />
    <Box p={[0.85, 1.45, -0.4]} s={[0.1, 1.95, 0.1]} color="#6b4a2b" />
    <Box p={[0, 2.3, 0]} s={[2.3, 0.14, 1.5]} color={color} />
    {[-0.6, 0, 0.6].map((dx, i) => (
      <Ball key={i} p={[dx, 1.28, 0.25]} r={0.24} color={['#e74c3c', '#f39c12', '#27ae60'][i]}
        emissive={lit ? ['#c0392b', '#d4850a', '#1e8449'][i] : undefined} />
    ))}
  </group>
);

// ---- potongan latar khas ----
const Bunting = ({ z, y = 4.35, lit = true, f = 0 }: any) => (
  <group>
    <Box p={[0, y + 0.42, z]} s={[7.6, 0.04, 0.04]} color="#2c2c3a" />
    {Array.from({ length: 11 }, (_, i) => {
      const x = -3.4 + i * 0.68;
      return <Cone key={i} p={[x, y - Math.abs(x) * 0.07 + Math.sin(f / 11 + i) * 0.03, z]}
        r={0.21} h={0.44} color={lit ? ['#e74c3c', '#f7c948', '#3498db', '#2ecc71', '#ff6b9d'][i % 5] : '#5a5a72'} rx={Math.PI} />;
    })}
  </group>
);

const Facade = ({ w = 9.5, h = 4.6, wall, roof, door = '#4a2f1d', win = '#dff3ff', cols = 4 }: any) => (
  <group position={[0, 0, -4.85]}>
    <Box p={[0, h / 2, 0]} s={[w, h, 0.55]} color={wall} />
    <Box p={[0, h + 0.32, 0]} s={[w + 0.7, 0.65, 1.0]} color={roof} />
    <Box p={[0, h + 0.85, 0]} s={[w * 0.55, 0.5, 0.85]} color={roof} />
    <Box p={[0, 1.12, 0.3]} s={[1.45, 2.25, 0.12]} color={door} />
    <Ball p={[0.52, 1.12, 0.4]} r={0.07} color="#f7c948" />
    {Array.from({ length: cols }, (_, i) => {
      const x = -w / 2 + 1.15 + i * ((w - 2.3) / Math.max(1, cols - 1));
      if (Math.abs(x) < 1.25) return null;
      return <group key={i}>
        <Box p={[x, 2.85, 0.3]} s={[1.15, 1.35, 0.1]} color={win} />
        <Box p={[x, 2.85, 0.36]} s={[0.09, 1.35, 0.05]} color="#ffffff" opacity={0.75} />
        <Box p={[x, 1.05, 0.3]} s={[1.0, 1.0, 0.1]} color={win} />
      </group>;
    })}
  </group>
);

const Planter = ({ p, big = false }: any) => (
  <group position={p}>
    <Cyl p={[0, 0.3, 0]} r={big ? 0.5 : 0.36} h={0.6} color="#b5651d" />
    <Ball p={[0, 0.85, 0]} r={big ? 0.62 : 0.44} color="#2f8f4e" />
    {[-0.3, 0.05, 0.32].map((dx, i) => (
      <Ball key={i} p={[dx, 1.12 + (i % 2) * 0.2, 0.3]} r={big ? 0.19 : 0.14}
        color={['#ff6b9d', '#ffd93b', '#ff8c42'][i]} />
    ))}
  </group>
);

const Crate = ({ p, ry = 0, rz = 0, color = '#a9713f' }: any) => (
  <group position={p} rotation={[0, ry, rz]}>
    <Box p={[0, 0.36, 0]} s={[0.74, 0.72, 0.74]} color={color} />
    <Box p={[0, 0.36, 0.39]} s={[0.78, 0.13, 0.04]} color="#8a5a33" />
    <Box p={[0, 0.36, 0.39]} s={[0.13, 0.76, 0.04]} color="#8a5a33" />
  </group>
);

const Ferris = ({ lit, f }: any) => (
  <group position={[-5.6, 0, -7.5]}>
    <Box p={[-0.9, 1.7, 0]} s={[0.16, 3.6, 0.16]} color="#3d4451" rz={0.28} />
    <Box p={[0.9, 1.7, 0]} s={[0.16, 3.6, 0.16]} color="#3d4451" rz={-0.28} />
    <group position={[0, 3.55, 0]} rotation={[0, 0, f / 220]}>
      <mesh><ringGeometry args={[2.05, 2.22, 36]} />
        <meshBasicMaterial color={lit ? '#ffd93b' : '#4a4a66'} /></mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = i / 8 * Math.PI * 2;
        return <Ball key={i} p={[Math.cos(a) * 2.14, Math.sin(a) * 2.14, 0]} r={0.24}
          color={lit ? ['#ff6b9d', '#4ecdc4', '#ffd93b', '#ff8c42'][i % 4] : '#55556e'}
          emissive={lit ? '#ff9a2e' : undefined} />;
      })}
    </group>
  </group>
);

// Dekor lokasi per beat. Semua di latar (z<=-2.6) atau foreground tepi
// (|x|>=2.6): tidak menembus cast, tidak menutup hero/papan tengah.
const Location = ({ shot, f, t, lit, night }: any) => {
  switch (shot) {
    case 1: return (<> {/* alun-alun: air mancur, bunting, gerbang, pot depan */}
      <group position={[-3.35, 0, -3.6]}>
        <Cyl p={[0, 0.42, 0]} r={1.15} h={0.85} color="#7fb3d5" />
        <Cyl p={[0, 0.88, 0]} r={0.95} h={0.12} color="#aee6ff" emissive="#7fd4ff" />
        <Cyl p={[0, 1.35, 0]} r={0.17} h={1.15} color="#5d8fb5" />
        <Ball p={[0, 2.15, 0]} r={0.34} color="#cfefff" emissive="#aee6ff" sy={1.25} />
        {[-0.55, 0, 0.55].map((dx, i) => <Ball key={i} p={[dx, 1.55 + Math.sin(f / 6 + i * 2) * 0.14, 0.2]} r={0.13} color="#e8f7ff" />)}
      </group>
      <group position={[3.35, 0, -3.6]}>
        <Box p={[0, 1.7, 0]} s={[0.34, 3.4, 0.34]} color="#a63d2f" />
        <Box p={[0, 3.55, 0]} s={[1.5, 0.34, 0.5]} color="#c0392b" />
        <Ball p={[0, 3.05, 0.3]} r={0.3} color="#f7c948" emissive="#d4a017" />
      </group>
      <Bunting z={-3.1} f={f} />
      <Planter p={[-2.85, 0, 3.1]} big /><Planter p={[2.85, 0, 2.2]} big />
    </>);
    case 2: return (<> {/* senja beku: pohon gundul, pecahan es foreground */}
      <Tree p={[-3.1, 0, -3.2]} s={1.25} bare /><Tree p={[3.3, 0, -2.6]} s={1.05} bare />
      {[[-2.75, 2.9, 0.9], [2.8, 2.1, 0.7], [-3.0, 0.6, 0.55]].map(([x, z, h], i) => (
        <Cone key={i} p={[x, h / 2, z]} r={0.34} h={h} color="#cfefff" opacity={0.88} rz={i % 2 ? 0.18 : -0.14} />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <Ball key={i} p={[-3.4 + (i * 53 % 68) / 10, 3.6 - ((f / 9 + i * 37) % 34) / 10, -2.2 + (i % 4)]} r={0.055} color="#ffffff" />
      ))}
    </>);
    case 3: return (<> {/* kantor pos: fasad biru, deretan kotak pos parallax */}
      <Facade wall="#d6eaf8" roof="#2471a3" door="#1a5276" cols={5} />
      {[2.95, 2.95].map((x, i) => (
        <group key={i} position={[x, 0, 3.0 - i * 2.1]} rotation={[0, -0.35, 0]}>
          <Box p={[0, 0.62, 0]} s={[0.66, 1.1, 0.52]} color={i ? '#e67e22' : '#c0392b'} />
          <Box p={[0, 1.24, 0]} s={[0.76, 0.16, 0.6]} color="#7e5109" />
          <Box p={[0, 0.98, 0.29]} s={[0.52, 0.09, 0.04]} color="#20202c" />
        </group>
      ))}
      <group position={[-2.95, 0, 2.5]} rotation={[0, 0.5, 0]}> {/* sepeda pos */}
        {[-0.55, 0.55].map((dx) => (
          <mesh key={dx} position={[dx, 0.42, 0]}><ringGeometry args={[0.34, 0.42, 22]} />
            <meshBasicMaterial color="#2c3e50" /></mesh>
        ))}
        <Box p={[0, 0.78, 0]} s={[1.05, 0.09, 0.09]} color="#2471a3" rz={0.1} />
        <Box p={[-0.42, 1.02, 0]} s={[0.42, 0.1, 0.3]} color="#6b4a2b" />
        <Box p={[0.62, 0.95, 0]} s={[0.5, 0.42, 0.42]} color="#a9713f" />
      </group>
      <Bunting z={-3.3} y={4.15} f={f} />
    </>);
    case 4: return (<> {/* trek balap: tribun, kerucut, rintangan */}
      {[-4.6, 4.6].map((x) => (
        <group key={x} position={[x, 0, -3.4]} rotation={[0, x < 0 ? 0.42 : -0.42, 0]}>
          {[0, 1, 2].map((r) => <Box key={r} p={[0, 0.5 + r * 0.62, -r * 0.55]} s={[3.4, 0.5, 0.62]}
            color={['#3498db', '#e74c3c', '#f7c948'][r]} />)}
          {Array.from({ length: 9 }, (_, i) => (
            <Ball key={i} p={[-1.45 + i * 0.37, 1.05 + (i % 3) * 0.62, 0.12 - (i % 3) * 0.55]} r={0.17}
              color={['#f2c094', '#c68642', '#8d5524'][i % 3]} />
          ))}
        </group>
      ))}
      {[[-2.7, 3.2], [2.7, 2.4], [-2.85, 0.9]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Cone p={[0, 0.36, 0]} r={0.3} h={0.72} color="#e67e22" />
          <Box p={[0, 0.4, 0]} s={[0.44, 0.13, 0.44]} color="#ffffff" />
        </group>
      ))}
    </>);
    case 5: return (<> {/* taman kucing: pagar, bunga raksasa, rumah teras */}
      <Facade w={8.6} h={4.1} wall="#fdebd0" roof="#b5651d" cols={4} />
      {Array.from({ length: 13 }, (_, i) => (
        <Box key={i} p={[-3.6 + i * 0.6, 0.55, -2.95]} s={[0.13, 1.1, 0.08]} color="#ffffff" />
      ))}
      <Box p={[0, 0.78, -2.95]} s={[7.6, 0.11, 0.07]} color="#f2f2f2" />
      <Planter p={[-2.8, 0, 3.0]} big /><Planter p={[2.9, 0, 3.4]} big />
      <Tree p={[-3.4, 0, -1.6]} s={1.2} /><Tree p={[3.5, 0, -2.2]} s={1.0} />
      {[-2.5, 2.45].map((x, i) => (
        <group key={x} position={[x, 0, 1.1 - i * 0.7]}>
          <Box p={[0, 0.55, 0]} s={[0.09, 1.1, 0.09]} color="#2f8f4e" />
          <Ball p={[0, 1.28, 0]} r={0.3} color={i ? '#ff8c42' : '#ff6b9d'} />
          <Ball p={[0, 1.28, 0.24]} r={0.14} color="#ffd93b" />
        </group>
      ))}
    </>);
    case 6: return (<> {/* halaman sekolah: tiang bendera, perosotan, semak */}
      <group position={[-3.15, 0, -2.7]}>
        <Cyl p={[0, 2.4, 0]} r={0.06} h={4.8} color="#95a5a6" />
        <Box p={[0.48, 4.42, 0]} s={[0.92, 0.3, 0.04]} color="#e74c3c" rz={Math.sin(f / 8) * 0.06} />
        <Box p={[0.48, 4.12, 0]} s={[0.92, 0.3, 0.04]} color="#ffffff" rz={Math.sin(f / 8) * 0.06} />
      </group>
      <group position={[3.3, 0, -2.5]} rotation={[0, -0.5, 0]}>
        <Box p={[0, 1.15, 0]} s={[0.75, 2.3, 0.75]} color="#3498db" />
        <Box p={[0, 0.75, 1.25]} s={[0.62, 0.12, 2.3]} color="#f7c948" rx={0.52} />
        <Ball p={[0, 2.55, 0]} r={0.34} color="#e74c3c" />
      </group>
      <Planter p={[-2.8, 0, 2.8]} /><Planter p={[2.85, 0, 2.0]} />
      <Tree p={[-3.6, 0, 0.4]} s={1.1} /><Tree p={[3.7, 0, 0.9]} s={0.95} />
    </>);
    case 7: return (<> {/* persimpangan: lampu lalu lintas foreground, kerucut */}
      <group position={[2.85, 0, 2.6]}>
        <Cyl p={[0, 1.75, 0]} r={0.09} h={3.5} color="#2c3e50" />
        <Box p={[0, 3.55, 0]} s={[0.52, 1.35, 0.42]} color="#20202c" />
        <Ball p={[0, 3.98, 0.24]} r={0.15} color="#e74c3c" emissive="#c0392b" />
        <Ball p={[0, 3.55, 0.24]} r={0.15} color="#f7c948" emissive="#d4a017" />
        <Ball p={[0, 3.12, 0.24]} r={0.15} color="#2ecc71" />
      </group>
      {[[-2.7, 3.0], [-2.9, 1.2]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Cone p={[0, 0.36, 0]} r={0.3} h={0.72} color="#e67e22" />
          <Box p={[0, 0.4, 0]} s={[0.44, 0.13, 0.44]} color="#ffffff" />
        </group>
      ))}
    </>);
    case 8: return (<> {/* jalan panjang kosong: tiang penanda menjauh, gunung */}
      {[-8, -5.5, -3, 1.5, 4.5].map((z, i) => (
        <group key={z}>
          <Box p={[-2.55, 0.55, z]} s={[0.14, 1.1, 0.14]} color="#ffffff" />
          <Box p={[-2.55, 1.0, z]} s={[0.17, 0.24, 0.17]} color="#e74c3c" />
          <Box p={[2.55, 0.55, z - 1.2]} s={[0.14, 1.1, 0.14]} color="#ffffff" />
          <Box p={[2.55, 1.0, z - 1.2]} s={[0.17, 0.24, 0.17]} color="#e74c3c" />
        </group>
      ))}
      <Cone p={[-7.5, 2.6, -13]} r={4.6} h={5.6} color="#5d8fb5" />
      <Cone p={[6.5, 3.1, -14]} r={5.4} h={6.6} color="#4a7ba6" />
      <Cone p={[6.5, 5.7, -14]} r={1.7} h={1.9} color="#ffffff" />
      <Tree p={[3.6, 0, -4.2]} s={1.3} bare />
    </>);
    case 9: return (<> {/* dinding bata + poster + ring basket */}
      <group position={[0, 0, -3.35]}>
        <Box p={[0, 2.2, 0]} s={[9.6, 4.4, 0.45]} color="#b5654d" />
        {Array.from({ length: 6 }, (_, r) => (
          <Box key={r} p={[0, 0.45 + r * 0.68, 0.24]} s={[9.6, 0.07, 0.04]} color="#96503c" />
        ))}
        {[[-2.9, '#f7c948'], [2.9, '#4ecdc4']].map(([x, col]: any, i) => (
          <group key={i} position={[x, 2.65, 0.28]} rotation={[0, 0, i ? 0.05 : -0.06]}>
            <Box p={[0, 0, 0]} s={[1.25, 1.65, 0.05]} color="#ffffff" />
            <Ball p={[0, 0.32, 0.05]} r={0.34} color={col} />
            <Box p={[0, -0.42, 0.05]} s={[0.9, 0.16, 0.04]} color="#2c3e50" />
            <Box p={[0, -0.68, 0.05]} s={[0.65, 0.13, 0.04]} color="#95a5a6" />
          </group>
        ))}
      </group>
      <group position={[3.15, 0, 1.6]}>
        <Cyl p={[0, 1.9, 0]} r={0.08} h={3.8} color="#2c3e50" />
        <Box p={[-0.45, 3.55, 0]} s={[0.95, 0.72, 0.07]} color="#ffffff" />
        <mesh position={[-0.45, 3.12, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.26, 0.33, 22]} /><meshBasicMaterial color="#e67e22" /></mesh>
      </group>
      <Ball p={[-2.8, 0.34, 2.9]} r={0.34} color="#e67e22" />
    </>);
    case 10: return (<> {/* teras nenek: fasad hangat, kursi goyang, tanaman gantung */}
      <Facade w={9.2} h={4.3} wall="#f9e2c0" roof="#8a5a33" door="#6b4a2b" win="#ffe9a8" cols={4} />
      <group position={[2.9, 0, -2.4]} rotation={[0, -0.45, 0]}>
        <Box p={[0, 0.55, 0]} s={[0.85, 0.13, 0.8]} color="#a9713f" />
        <Box p={[0, 1.12, -0.36]} s={[0.85, 1.05, 0.12]} color="#8a5a33" rx={-0.14} />
        <Box p={[-0.36, 0.16, 0]} s={[0.1, 0.1, 1.15]} color="#6b4a2b" />
        <Box p={[0.36, 0.16, 0]} s={[0.1, 0.1, 1.15]} color="#6b4a2b" />
      </group>
      {[-2.85, 2.85].map((x, i) => (
        <group key={x} position={[x, 0, 3.0 - i * 0.9]}>
          <Cyl p={[0, 1.15, 0]} r={0.07} h={2.3} color="#6b4a2b" />
          <Ball p={[0, 2.55, 0]} r={0.52} color="#2f8f4e" sy={0.8} />
          {[-0.3, 0.25].map((dx, j) => <Ball key={j} p={[dx, 2.3, 0.3]} r={0.15} color={j ? '#ffd93b' : '#ff6b9d'} />)}
        </group>
      ))}
      <Planter p={[-3.0, 0, -1.4]} big />
    </>);
    case 11: case 12: case 13: case 15: case 17: return (<> {/* festival */}
      <Ferris lit={lit} f={f} />
      <Bunting z={-4.3} y={4.7} lit={lit} f={f} />
      <Crate p={[-2.85, 0, 3.2]} ry={0.4} rz={shot === 13 ? 0.5 : 0} />
      <Crate p={[2.9, 0, 2.5]} ry={-0.3} rz={shot === 13 ? -0.45 : 0} />
      {shot === 13 && <>
        <Ball p={[-2.5, 0.26, 1.4]} r={0.26} color="#e74c3c" />
        <Ball p={[2.55, 0.22, 0.7]} r={0.22} color="#3498db" />
        <Box p={[2.75, 0.5, -1.2]} s={[0.14, 1.5, 0.14]} color="#6b4a2b" rz={0.85} />
      </>}
      {shot === 15 && [-3.0, 3.0].map((x) => ( /* siluet kerumunan foreground */
        <group key={x} position={[x, 0, 3.6]}>
          <Ball p={[0, 1.32, 0]} r={0.52} color="#14142b" />
          <Box p={[0, 0.42, 0]} s={[0.95, 0.95, 0.6]} color="#14142b" />
        </group>
      ))}
      {shot === 17 && Array.from({ length: 26 }, (_, i) => ( /* konfeti menyala */
        <Box key={i} p={[-3.2 + (i * 47 % 64) / 10, 4.6 - ((f / 7 + i * 29) % 42) / 10, -1.8 + (i % 5) * 0.9]}
          s={[0.16, 0.22, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={f / 9 + i} rz={f / 7 + i * 2} />
      ))}
    </>);
    case 14: return (<> {/* balai kota: fasad + tangga + banner + patung */}
      <Facade w={10.2} h={5.1} wall="#e8e3d5" roof="#46538a" door="#2c3e50" cols={5} />
      {[0, 1, 2].map((s) => (
        <Box key={s} p={[0, 0.09 + s * 0.1, -3.55 + s * 0.42]} s={[4.6 - s * 0.7, 0.18, 0.5]} color="#cfc8b8" />
      ))}
      {[-3.3, 3.3].map((x, i) => (
        <group key={x} position={[x, 0, -3.1]}>
          <Box p={[0, 0.55, 0]} s={[0.8, 1.1, 0.8]} color="#95a5a6" />
          <Ball p={[0, 1.85, 0]} r={0.42} color="#bdc3c7" />
          <Box p={[0, 1.32, 0]} s={[0.62, 0.75, 0.45]} color="#aab3b8" />
          <Cone p={[0, 2.5, 0]} r={0.3} h={0.55} color="#f7c948" emissive="#d4a017" />
        </group>
      ))}
      <Bunting z={-3.9} y={4.9} lit={false} f={f} />
    </>);
    case 16: return (<> {/* plaza gelap: peti, kabel ke saklar, garis peringatan */}
      <Crate p={[-2.85, 0, 2.9]} ry={0.35} /><Crate p={[-2.7, 0.72, 2.75]} ry={-0.2} color="#8a5a33" />
      <Crate p={[2.95, 0, 1.9]} ry={-0.4} />
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} p={[0.72 + Math.sin(i * 1.4) * 0.3, 0.075, 0.6 - i * 0.55]} s={[0.16, 0.05, 0.62]}
          color="#20202c" ry={Math.sin(i * 1.4) * 0.5} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} p={[-0.15 + i * 0.36, 0.07, 0.42]} s={[0.36, 0.03, 0.3]}
          color={i % 2 ? '#20202c' : '#f7c948'} ry={0.0} />
      ))}
      <Ball p={[-3.1, 3.4, -3.4]} r={0.2} color="#454b5c" />
      <Ball p={[3.2, 3.1, -3.0]} r={0.16} color="#454b5c" />
    </>);
    case 18: return (<> {/* gerbang taman fajar */}
      <group position={[0, 0, -3.3]}>
        {[-2.15, 2.15].map((x) => <Box key={x} p={[x, 1.95, 0]} s={[0.34, 3.9, 0.34]} color="#8a5a33" />)}
        <Box p={[0, 4.02, 0]} s={[4.9, 0.36, 0.44]} color="#a9713f" />
        {Array.from({ length: 9 }, (_, i) => (
          <Ball key={i} p={[-2.1 + i * 0.53, 4.32 + Math.sin(i * 2.2) * 0.13, 0.18]} r={0.24}
            color={i % 2 ? '#ff6b9d' : '#ffd93b'} />
        ))}
        {[-2.15, 2.15].map((x) => <Ball key={x} p={[x, 3.1, 0.22]} r={0.42} color="#2f8f4e" />)}
      </group>
      <Planter p={[-2.85, 0, 2.9]} big /><Planter p={[2.85, 0, 2.2]} big />
      <Tree p={[-3.7, 0, -1.8]} s={1.2} /><Tree p={[3.7, 0, -2.4]} s={1.05} />
    </>);
    case 19: return (<> {/* dua kubu: gerbang biru vs ungu + balon */}
      {[[-3.1, '#2471a3'], [3.1, '#7a3b5e']].map(([x, col]: any, i) => (
        <group key={x} position={[x, 0, -3.0]}>
          <Box p={[0, 1.9, 0]} s={[0.34, 3.8, 0.34]} color={col} />
          <Ball p={[0, 4.05, 0]} r={0.42} color={i ? '#ff6b9d' : '#4ecdc4'} emissive={i ? '#d6336c' : '#2ec4b6'} />
          <Ball p={[i ? -0.55 : 0.55, 3.55, 0.25]} r={0.3} color="#ffd93b" emissive="#ffb400" />
        </group>
      ))}
      <Planter p={[-2.85, 0, 3.0]} /><Planter p={[2.85, 0, 3.0]} />
    </>);
    default: return null;
  }
};

// Tanah khas per beat: [warna dasar, warna jalur tengah|null]
const GROUND: Record<number, [string, string | null]> = {
  1: ['#8ecb6e', '#d9c9a8'], 2: ['#a8c8d8', '#cfe8f5'], 3: ['#7fbf5f', '#9aa3ad'],
  4: ['#5da75d', '#c65b3f'], 5: ['#69b85c', '#e8dcc0'], 6: ['#7fbf5f', '#d8c9a3'],
  7: ['#7fbf5f', '#8d959e'], 8: ['#86c168', '#a8aeb5'], 9: ['#7ab35e', '#cbb98f'],
  10: ['#69b85c', '#b08954'], 11: ['#4a4470', '#6a5f8f'], 12: ['#3d4a7a', '#525d8f'],
  13: ['#3d4a7a', '#525d8f'], 14: ['#4a4470', '#7a7396'], 15: ['#3d4a7a', '#525d8f'],
  16: ['#343d63', '#454f7d'], 17: ['#4a4470', '#7a6fa0'], 18: ['#5f9e63', '#e0cfa8'],
  19: ['#6db56d', null],
};
const HOUSES_ON = new Set([1, 7, 8, 18, 19]);

export const BayanganSet = ({ shot, f }: { shot: number; f: number }) => {
  const tod = todForShot(shot);
  const night = tod.startsWith('rbxnight');
  const t = Math.max(0, (f - SHOT_START[shot - 1]) / FPS);
  const lit = shot === 17 ? t > 1.7 : tod !== 'rbxnight';
  const cast = SHOTS[shot] || SHOTS[1];
  const live = cast.map((c, i) => animateCast(c, t, i));
  const festival = shot >= 11 && shot <= 17;
  const [ground, lane] = GROUND[shot] || GROUND[1];
  return (
    <group>
      {tod === 'rbxsoft' && <Ball p={[-7.5, 8.5, -14]} r={1.5} color="#ffd93b" emissive="#ffcf2e" />}
      {tod === 'golden' && <Ball p={[-6.5, 4.6, -14]} r={1.7} color="#ff9a4d" emissive="#ff7b2e" />}
      {night && <Ball p={[7, 8.5, -14]} r={1.1} color="#f4f1de" emissive="#e8e4c9" />}
      {shot === 18 && <Ball p={[5.5, 3.4, -14]} r={1.6} color="#ffb84d" emissive="#ff9a2e" />}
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
      {/* tanah + jalur khas lokasi */}
      <Box p={[0, -0.05, 0]} s={[34, 0.1, 34]} color={ground} />
      {lane && <Box p={[0, 0.01, 0]} s={[shot === 4 ? 3.6 : 5.6, 0.04, 34]} color={lane} />}
      {shot === 19 && <>
        <Box p={[-1.85, 0.01, 0]} s={[3.7, 0.04, 34]} color="#7fb3d5" />
        <Box p={[1.85, 0.01, 0]} s={[3.7, 0.04, 34]} color="#c39bd3" />
        <Box p={[0, 0.035, 0]} s={[0.16, 0.03, 34]} color="#ffffff" />
      </>}
      {shot === 1 && [2.6, 3.7, 4.8].map((r, i) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045 + i * 0.004, -0.6]}>
          <ringGeometry args={[r - 0.16, r, 40]} />
          <meshBasicMaterial color={i % 2 ? '#c9b48a' : '#e8dcc0'} /></mesh>
      ))}
      {shot === 2 && [-6, -3, 0, 3, 6].map((z, i) => (
        <Box key={z} p={[i % 2 ? 1.1 : -1.2, 0.045, z]} s={[1.7, 0.02, 0.14]} color="#ffffff" opacity={0.65} ry={i * 0.7} />
      ))}
      {shot === 6 && <>
        <Box p={[0, 0.04, -0.6]} s={[1.7, 0.03, 6.4]} color="#e8dcc0" />
        {Array.from({ length: 5 }, (_, i) => (
          <Box key={i} p={[2.05, 0.05, 1.9 - i * 0.62]} s={[0.55, 0.02, 0.55]} color="#ffffff" opacity={0.8} />
        ))}
      </>}
      {shot === 7 && Array.from({ length: 6 }, (_, i) => (
        <Box key={i} p={[-2.05 + i * 0.82, 0.05, 2.35]} s={[0.55, 0.03, 1.5]} color="#ffffff" />
      ))}
      {shot === 10 && Array.from({ length: 9 }, (_, i) => (
        <Box key={i} p={[-2.4 + i * 0.6, 0.045, 0]} s={[0.07, 0.02, 12]} color="#8a6a42" />
      ))}
      {[3, 7, 8].includes(shot) && [-13, -10, -7, -4, -1, 2, 5, 8, 11].map((z) => (
        <Box key={z} p={[0, 0.045, z]} s={[0.32, 0.02, 1.5]} color="#ffffff" />
      ))}
      {HOUSES_ON.has(shot) && [-7.2, 7.2].map((x) => [-7.5, -3.2, 1.2, 5.6].map((z, i) => (
        <House key={`${x}-${z}`} x={x} z={z} i={i + (x > 0 ? 2 : 0)} night={night} lit={lit} />
      )))}
      {![2, 4, 9, 14, 16].includes(shot) && [[-5.4, -5.5], [5.4, -1], [-5.4, 3.6], [5.4, 7.2]].map((p, i) => (
        <Tree key={i} p={[p[0], 0, p[1]]} s={1 + (i % 3) * 0.16} night={night} />
      ))}
      {[-4.4, 4.4].map((x) => [-6.5, 0.5, 7].map((z) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <Box p={[0, 1.5, 0]} s={[0.12, 3, 0.12]} color="#3d4451" />
          <Ball p={[0, 3.15, 0]} r={0.3} color={lit ? '#ffe29a' : '#454b5c'}
            emissive={lit && night ? '#ffc65c' : undefined} />
        </group>
      )))}
      {festival && <Stall p={[-2.9, 0, -3.35]} color="#e74c3c" ry={0.38} lit={lit} />}
      {festival && <Stall p={[2.9, 0, -3.35]} color="#3498db" ry={-0.38} lit={lit} />}
      {festival && [-5.2, -3.9].map((z, row) => (
        <group key={z}>
          <Box p={[0, 5.02, z]} s={[6.4, 0.045, 0.045]} color="#2c2c3a" />
          {[-2.85, -1.9, -0.95, 0, 0.95, 1.9, 2.85].map((x, i) => (
            <group key={x} position={[x, 4.58 - Math.abs(x) * 0.1 + Math.sin(f / 9 + x + row) * 0.04, z]}>
              <Ball p={[0, 0, 0]} r={0.26} sy={1.18}
                color={lit ? ['#ffb84d', '#ff6b9d', '#4ecdc4', '#ffd93b'][i % 4] : '#7a6a8f'}
                emissive={lit ? ['#ff9a2e', '#ff4d84', '#2ec4b6', '#ffcf2e'][i % 4] : '#2e2440'} />
              <Box p={[0, 0.42, 0]} s={[0.16, 0.12, 0.16]} color="#8a5a33" />
              <Box p={[0, -0.48, 0]} s={[0.05, 0.22, 0.05]} color={lit ? '#ffd93b' : '#55556a'} />
            </group>
          ))}
        </group>
      ))}
      <Location shot={shot} f={f} t={t} lit={lit} night={night} />
      <BeatProps shot={shot} t={t} live={live} lit={lit} />
      {live.map((c) => {
        const sh = shadowOf(shot, c.who);
        return <Shadow key={'s' + c.who} x={c.p[0]} z={c.p[2]} ahead={sh.ahead} scale={sh.scale}
          angle={sh.angle} phase={c.phase} point={shot === 16 && c.who === 'kid'} />;
      })}
      {live.map((c) => <Roblox key={c.who} c={c as any} />)}
      {live.filter((c) => c.who === 'kid').map((c) => (
        <Box key="pack" p={[c.p[0] - Math.sin(c.ry) * 0.45, 0.95 + Math.abs(Math.sin(c.phase * Math.PI)) * 0.045, c.p[2] - Math.cos(c.ry) * 0.45]}
          s={[0.52, 0.68, 0.3]} color="#f7c948" ry={c.ry} />
      ))}
    </group>
  );
};
