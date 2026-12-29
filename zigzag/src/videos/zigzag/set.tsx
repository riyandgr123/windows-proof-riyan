// Set + LATAR KHAS PER BEAT episode 13 "Semua Orang
// Wajib Jalan Zigzag". Warga zigzag kiri-kanan, hero
// lurus; cast menapak tanah/papan/dermaga baseY sesuai
// permukaan + bayangan kontak menempel, TANPA panggung.
// 1/5 alun-alun, 2 pos petugas, 3-4 toko roti, 6 pasar,
// 7 persimpangan, 8 perumahan, 9 sekolah, 10 teras ibu
// senja, 11-19 taman festival sungai+papan+gerbang
// (props), 20 tanah belah dua kubu. Foreground parallax
// tepi |x|>=2,6 tidak menutup hero/papan/gerbang.
import React from 'react';
import { Roblox } from '../../engine/chars/roblox';
import { SHOTS, animateCast, DIM } from './stage';
import { SHOT_START, FPS } from './timeline';
import { todForShot } from './look';
import { Box, Ball, Cyl, Cone, BeatProps } from './props';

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

const Cones = ({ pts }: any) => (<>
  {pts.map(([x, z]: any, i: number) => (
    <group key={i} position={[x, 0, z]}>
      <Cone p={[0, 0.36, 0]} r={0.3} h={0.72} color="#e67e22" />
      <Box p={[0, 0.4, 0]} s={[0.44, 0.13, 0.44]} color="#ffffff" />
    </group>
  ))}
</>);

// Dekor lokasi per beat. Latar z<=-2,6 atau foreground tepi
// |x|>=2,6: tidak menutup hero/papan/gerbang, tidak ditabrak cast.
const Location = ({ shot, f, t, lit, night }: any) => {
  switch (shot) {
    case 1: return (<> {/* alun-alun: air mancur, gerbang kota, bunting */}
      <group position={[-2.6, 0, -4.2]}>
        <Cyl p={[0, 0.42, 0]} r={1.15} h={0.85} color="#7fb3d5" />
        <Cyl p={[0, 0.88, 0]} r={0.95} h={0.12} color="#aee6ff" emissive="#7fd4ff" />
        <Cyl p={[0, 1.35, 0]} r={0.17} h={1.15} color="#5d8fb5" />
        <Ball p={[0, 2.15, 0]} r={0.34} color="#cfefff" emissive="#aee6ff" sy={1.25} />
        {[-0.55, 0, 0.55].map((dx, i) => (
          <Ball key={i} p={[dx, 1.55 + Math.sin(f / 6 + i * 2) * 0.14, 0.2]} r={0.13} color="#e8f7ff" />
        ))}
      </group>
      {/* REVISI 1: pilar merah hook digeser masuk +
          palang atas dipendekkan agar UTUH dalam frame */}
      <group position={[1.7, 0, -4.3]}>
        <Box p={[0, 1.7, 0]} s={[0.34, 3.4, 0.34]} color="#a63d2f" />
        <Box p={[0, 3.55, 0]} s={[0.85, 0.34, 0.5]} color="#c0392b" />
        <Ball p={[0, 3.05, 0.3]} r={0.3} color="#f7c948" emissive="#d4a017" />
      </group>
      <Bunting z={-4.2} y={4.35} f={f} />
      <Planter p={[-2.85, 0, 3.1]} big /><Planter p={[2.85, 0, 2.2]} big />
    </>);
    case 5: return (<> {/* alun-alun debat: dekor jauh-kecil, panah/papan fokus */}
      <group position={[-2.75, 0, -4.1]}>
        <Cyl p={[0, 0.42, 0]} r={1.0} h={0.85} color="#7fb3d5" />
        <Cyl p={[0, 0.88, 0]} r={0.82} h={0.12} color="#aee6ff" emissive="#7fd4ff" />
        <Ball p={[0, 1.85, 0]} r={0.3} color="#cfefff" emissive="#aee6ff" sy={1.25} />
      </group>
      <group position={[2.8, 0, -4.1]}>
        <Box p={[0, 1.35, 0]} s={[0.3, 2.7, 0.3]} color="#a63d2f" />
        <Box p={[0, 2.85, 0]} s={[1.25, 0.3, 0.45]} color="#c0392b" />
        <Ball p={[0, 2.45, 0.28]} r={0.26} color="#f7c948" emissive="#d4a017" />
      </group>
      <Bunting z={-4.4} y={4.35} f={f} />
      <Planter p={[-2.85, 0, 3.1]} big /><Planter p={[2.85, 0, 2.2]} big />
    </>);
    case 2: return (<> {/* pos petugas: palang bergaris, pos jaga, kerucut */}
      <group position={[0, 0, -3.6]}>
        {[-2.3, 2.3].map((x) => <Box key={x} p={[x, 0.75, 0]} s={[0.28, 1.5, 0.28]} color="#46538a" />)}
        {Array.from({ length: 7 }, (_, i) => (
          <Box key={i} p={[-2.1 + i * 0.7, 1.32, 0]} s={[0.7, 0.3, 0.14]} color={i % 2 ? '#ffffff' : '#e74c3c'} />
        ))}
        {/* REVISI 1: bola lampu palang BERJANGKAR tangkai
            ke puncak tiang (dulu melayang di atas tiang) */}
        <Cyl p={[-2.3, 1.58, 0.1]} r={0.04} h={0.3} color="#2c3e50" />
        <Cyl p={[2.3, 1.58, 0.1]} r={0.04} h={0.3} color="#2c3e50" />
        <Ball p={[-2.3, 1.82, 0.1]} r={0.17} color="#e74c3c" emissive="#c0392b" />
        <Ball p={[2.3, 1.82, 0.1]} r={0.17} color="#2ecc71" emissive="#1e8449" />
      </group>
      <group position={[2.35, 0, -2.2]} rotation={[0, -0.4, 0]}>
        <Box p={[0, 1.05, 0]} s={[1.5, 2.1, 1.3]} color="#d6eaf8" />
        <Box p={[0, 2.3, 0]} s={[1.85, 0.4, 1.6]} color="#2471a3" />
        <Box p={[0, 1.45, 0.68]} s={[1.05, 0.85, 0.08]} color="#dff3ff" />
        <Ball p={[0, 2.62, 0]} r={0.2} color="#e74c3c" emissive="#c0392b" />
      </group>
      <Cones pts={[[-2.75, 2.9], [2.8, 2.2], [-2.9, 0.8]]} />
    </>);
    case 3: case 4: return (<> {/* toko roti: fasad hangat, kotak parallax, sepeda */}
      <Facade wall="#fdebd0" roof="#b5651d" door="#6b4a2b" cols={5} />
      {[0, 1].map((i) => (
        <group key={i} position={[2.95, 0, 3.0 - i * 2.1]} rotation={[0, -0.35, 0]}>
          <Box p={[0, 0.62, 0]} s={[0.66, 1.1, 0.52]} color={i ? '#e67e22' : '#c0392b'} />
          <Box p={[0, 1.24, 0]} s={[0.76, 0.16, 0.6]} color="#7e5109" />
          <Box p={[0, 0.98, 0.29]} s={[0.52, 0.09, 0.04]} color="#20202c" />
        </group>
      ))}
      <group position={[-2.95, 0, 2.5]} rotation={[0, 0.5, 0]}>
        {[-0.55, 0.55].map((dx) => (
          <mesh key={dx} position={[dx, 0.42, 0]}><ringGeometry args={[0.34, 0.42, 22]} />
            <meshBasicMaterial color="#2c3e50" /></mesh>
        ))}
        <Box p={[0, 0.78, 0]} s={[1.05, 0.09, 0.09]} color="#2471a3" rz={0.1} />
        <Box p={[-0.42, 1.02, 0]} s={[0.42, 0.1, 0.3]} color="#6b4a2b" />
        <Box p={[0.62, 0.95, 0]} s={[0.5, 0.42, 0.42]} color="#a9713f" />
      </group>
      <Bunting z={-4.2} y={4.3} f={f} />
    </>);
    case 6: return (<> {/* pasar pagi: kios sayur dua sisi, peti, bunting */}
      {/* lapak di tepi agar mobil menunggu di belakang
          zebra cross terbaca utuh */}
      <Stall p={[-2.75, 0, -3.7]} color="#e67e22" ry={0.38} />
      <Stall p={[2.75, 0, -3.7]} color="#27ae60" ry={-0.38} />
      <Stall p={[-3.05, 0, -1.2]} color="#f7c948" ry={0.85} />
      <Stall p={[3.05, 0, -1.2]} color="#e74c3c" ry={-0.85} />
      <Bunting z={-4.3} y={4.35} f={f} />
      <Crate p={[-2.8, 0, 2.9]} ry={0.4} /><Crate p={[2.85, 0, 2.3]} ry={-0.3} />
    </>);
    case 7: return (<> {/* persimpangan: lampu lalu lintas, kerucut */}
      <group position={[2.3, 0, 0.6]}>
        <Cyl p={[0, 1.75, 0]} r={0.09} h={3.5} color="#2c3e50" />
        <Box p={[0, 3.55, 0]} s={[0.52, 1.35, 0.42]} color="#20202c" />
        <Ball p={[0, 3.98, 0.24]} r={0.15} color="#e74c3c" emissive="#c0392b" />
        <Ball p={[0, 3.55, 0.24]} r={0.15} color="#f7c948" />
        <Ball p={[0, 3.12, 0.24]} r={0.15} color="#2ecc71" />
      </group>
      <Cones pts={[[-2.7, 3.0], [-2.9, 1.2]]} />
      <Planter p={[2.9, 0, -1.8]} />
    </>);
    case 8: return (<> {/* jalan perumahan: pagar putih, pot, pohon */}
      {Array.from({ length: 13 }, (_, i) => (
        <Box key={i} p={[-3.6 + i * 0.6, 0.55, -3.4]} s={[0.13, 1.1, 0.08]} color="#ffffff" />
      ))}
      <Box p={[0, 0.78, -3.4]} s={[7.6, 0.11, 0.07]} color="#f2f2f2" />
      <Planter p={[-2.8, 0, 3.0]} big /><Planter p={[2.9, 0, 3.3]} big />
      <Tree p={[-2.45, 0, -2.2]} s={1.2} /><Tree p={[2.5, 0, -2.5]} s={1.05} />
    </>);
    case 9: return (<> {/* halaman sekolah: tiang bendera, perosotan */}
      <group position={[-2.25, 0, -2.9]}>
        <Cyl p={[0, 2.4, 0]} r={0.06} h={4.8} color="#95a5a6" />
        <Box p={[0.48, 4.42, 0]} s={[0.92, 0.3, 0.04]} color="#e74c3c" rz={Math.sin(f / 8) * 0.06} />
        <Box p={[0.48, 4.12, 0]} s={[0.92, 0.3, 0.04]} color="#ffffff" rz={Math.sin(f / 8) * 0.06} />
      </group>
      <group position={[2.35, 0, -2.7]} rotation={[0, -0.5, 0]}>
        <Box p={[0, 1.15, 0]} s={[0.75, 2.3, 0.75]} color="#3498db" />
        <Box p={[0, 0.75, 1.25]} s={[0.62, 0.12, 2.3]} color="#f7c948" rx={0.52} />
        <Ball p={[0, 2.55, 0]} r={0.34} color="#e74c3c" />
      </group>
      <Planter p={[-2.8, 0, 2.8]} /><Planter p={[2.85, 0, 2.0]} />
    </>);
    case 10: return (<> {/* teras ibu senja: fasad hangat, kursi goyang, tanaman */}
      <Facade w={9.2} h={4.3} wall="#f9e2c0" roof="#8a5a33" door="#6b4a2b" win="#ffe9a8" cols={4} />
      <group position={[2.2, 0, -2.6]} rotation={[0, -0.45, 0]}>
        <Box p={[0, 0.55, 0]} s={[0.85, 0.13, 0.8]} color="#a9713f" />
        <Box p={[0, 1.12, -0.36]} s={[0.85, 1.05, 0.12]} color="#8a5a33" rx={-0.14} />
        <Box p={[-0.36, 0.16, 0]} s={[0.1, 0.1, 1.15]} color="#6b4a2b" />
        <Box p={[0.36, 0.16, 0]} s={[0.1, 0.1, 1.15]} color="#6b4a2b" />
      </group>
      {[-2.85, 2.85].map((x, i) => (
        <group key={x} position={[x, 0, 3.0 - i * 0.9]}>
          <Cyl p={[0, 1.15, 0]} r={0.07} h={2.3} color="#6b4a2b" />
          <Ball p={[0, 2.55, 0]} r={0.52} color="#2f8f4e" sy={0.8} />
          {[-0.3, 0.25].map((dx, j) => (
            <Ball key={j} p={[dx, 2.3, 0.3]} r={0.15} color={j ? '#ffd93b' : '#ff6b9d'} />
          ))}
        </group>
      ))}
      <Planter p={[-3.0, 0, -1.4]} big />
    </>);
    case 11: case 12: case 13: case 14: case 15: case 16: case 17: case 19: return (<>
      {/* taman festival sungai: bunting tinggi, kios tepi jauh,
          pohon taman; sungai+papan+gerbang di props */}
      <Bunting z={-4.9} y={4.15} f={f} />
      <Stall p={[-3.4, 0, -5.2]} color="#e74c3c" ry={0.38} lit={lit} />
      <Stall p={[3.6, 0, -5.2]} color="#3498db" ry={-0.38} lit={lit} />
      <Tree p={[-3.8, 0, -5.0]} s={0.92} /><Tree p={[3.9, 0, -5.0]} s={0.88} />
      <Crate p={[-2.85, 0, 3.2]} ry={0.4} />
      <Crate p={[2.9, 0, 2.5]} ry={-0.3} />
      <Planter p={[-2.85, 0, 1.2]} big /><Planter p={[2.85, 0, 1.2]} big />
    </>);
    case 18: return (<>
      {/* KLIMAKS bersih: hero menyeberang papan lurus;
          dekor tepi jauh saja, sungai+papan+gerbang di props */}
      <Bunting z={-4.8} y={4.2} f={f} />
      <Tree p={[-3.3, 0, -4.5]} s={0.92} /><Tree p={[3.3, 0, -4.5]} s={0.88} />
      <Crate p={[-2.9, 0, 2.6]} ry={0.4} />
      <Planter p={[2.9, 0, 1.6]} big />
    </>);
    case 20: return (<> {/* dua kubu: biru tim zigzag vs merah tim lurus */}
      {[[-2.25, '#2471a3'], [2.25, '#c0392b']].map(([x, col]: any, i) => (
        <group key={x} position={[x, 0, -3.95]}>
          <Box p={[0, 1.9, 0]} s={[0.34, 3.8, 0.34]} color={col} />
          <Ball p={[0, 4.05, 0]} r={0.42} color={i ? '#e74c3c' : '#4ecdc4'}
            emissive={i ? '#c0392b' : '#2ec4b6'} />
          <Ball p={[i ? -0.55 : 0.55, 3.55, 0.25]} r={0.3} color="#ffd93b" emissive="#ffb400" />
        </group>
      ))}
      <Planter p={[-2.85, 0, 3.0]} /><Planter p={[2.85, 0, 3.0]} />
    </>);
    default: return null;
  }
};

// Tanah khas per beat: [warna dasar rumput, warna jalur aspal|null]
const GROUND: Record<number, [string, string | null]> = {
  1: ['#8ecb6e', '#d9c9a8'], 2: ['#7fbf5f', '#8d959e'], 3: ['#8fbf6a', '#e0cfa8'],
  4: ['#8fbf6a', '#e0cfa8'], 5: ['#8fbf6a', '#e0cfa8'], 6: ['#7fbf5f', '#8d959e'],
  7: ['#7fbf5f', '#8d959e'], 8: ['#86c168', '#a8aeb5'], 9: ['#7fbf5f', '#d8c9a3'],
  10: ['#69b85c', '#b08954'], 11: ['#7fbf5f', '#d9c9a8'], 12: ['#7fbf5f', '#d9c9a8'],
  13: ['#7fbf5f', '#d9c9a8'], 14: ['#7fbf5f', '#d9c9a8'], 15: ['#7fbf5f', '#d9c9a8'],
  16: ['#7fbf5f', '#d9c9a8'], 17: ['#7fbf5f', '#d9c9a8'], 18: ['#7fbf5f', '#d9c9a8'],
  19: ['#7fbf5f', '#d9c9a8'], 20: ['#6db56d', null],
};
const HOUSES_ON = new Set([1, 5, 7, 8]);


export const ZigzagSet = ({ shot, f }: { shot: number; f: number }) => {
  const tod = todForShot(shot);
  const night = tod.startsWith('rbxnight');
  const t = Math.max(0, (f - SHOT_START[shot - 1]) / FPS);
  const lit = tod !== 'rbxnight';
  const cast = SHOTS[shot] || SHOTS[1];
  const live = cast.map((c, i) => animateCast(c, t, i, shot));
  const [ground, lane] = GROUND[shot] || GROUND[1];
  return (
    <group>
      {tod === 'rbxsoft' && <Ball p={[-10, 9.5, -14]} r={1.5} color="#ffd93b" emissive="#ffcf2e" />}
      {tod === 'golden' && <Ball p={[-6.5, 4.6, -14]} r={1.7} color="#ff9a4d" emissive="#ff7b2e" />}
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
      {/* tanah rumput + jalur aspal khas lokasi */}
      <Box p={[0, -0.05, 0]} s={[34, 0.1, 34]} color={ground} />
      {lane && <Box p={[0, 0.01, 0]} s={[5.6, 0.04, 34]} color={lane} />}
      {/* REVISI 1: garis paving melintang + tepi jalur
          berjangkar tanah mengisi foreground bawah
          (tanah kosong polos berkurang, bukan melayang) */}
      {[1.1, 2.3, 3.5].map((z) => (
        <Box key={'pave' + z} p={[0, 0.035, z]} s={[5.6, 0.025, 0.2]} color="#b8a888" />
      ))}
      {[-2.72, 2.72].map((x) => (
        <Box key={'edge' + x} p={[x, 0.035, 0]} s={[0.18, 0.025, 34]} color="#ffffff" />
      ))}
      {shot === 20 && <>
        <Box p={[-1.85, 0.01, 0]} s={[3.7, 0.04, 34]} color="#8d959e" />
        <Box p={[1.85, 0.01, 0]} s={[3.7, 0.04, 34]} color="#69b85c" />
      </>}
      {(shot === 1 || shot === 19) && [2.6, 3.7, 4.8].map((r, i) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04 + i * 0.004, -0.6]}>
          <ringGeometry args={[r - 0.16, r, 40]} />
          <meshBasicMaterial color={i % 2 ? '#c9b48a' : '#e8dcc0'} /></mesh>
      ))}
      {/* rumput taman festival gerbang: rumpun bunga tepi */}
      {[11, 12, 13, 14, 15, 16, 17, 18, 19, 20].includes(shot) &&
        [[-2.45, -1.6], [2.5, -1.65], [-2.5, 0.8], [2.5, 1.3]].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <Ball p={[0, 0.22, 0]} r={0.34} color="#2f8f4e" sy={0.7} />
            {[-0.18, 0.14].map((dx, j) => (
              <Ball key={j} p={[dx, 0.42, 0.18]} r={0.12}
                color={['#ff6b9d', '#ffd93b', '#ff8c42'][(i + j) % 3]} />
            ))}
          </group>
        ))}
      {HOUSES_ON.has(shot) && [-7.2, 7.2].map((x) => [-7.5, -3.2, 1.2, 5.6].map((z, i) => (
        <House key={`${x}-${z}`} x={x} z={z} i={i + (x > 0 ? 2 : 0)} night={night} lit={lit} />
      )))}
      {[[-5.4, -5.5], [5.4, -1], [-5.4, 3.6], [5.4, 7.2]].map((p, i) => (
        <Tree key={i} p={[p[0], 0, p[1]]} s={1 + (i % 3) * 0.16} night={night} />
      ))}
      {[-4.4, 4.4].map((x) => [-6.5, 0.5, 7].map((z) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <Box p={[0, 1.5, 0]} s={[0.12, 3, 0.12]} color="#3d4451" />
          <Ball p={[0, 3.15, 0]} r={0.3} color={lit ? '#ffe29a' : '#454b5c'}
            emissive={lit && night ? '#ffc65c' : undefined} />
        </group>
      )))}
      <Location shot={shot} f={f} t={t} lit={lit} night={night} />
      <BeatProps shot={shot} t={t} live={live} lit={lit} />
      {/* bayangan kontak menempel di kaki semua cast
          (tanah/papan/dermaga sesuai baseY permukaan) */}
      {live.map((c) => (
        <mesh key={'sh' + c.who} rotation={[-Math.PI / 2, 0, 0]}
          position={[c.p[0], c.baseY + 0.045, c.p[2]]}
          scale={[1 - c.hopH * 0.4, 1 - c.hopH * 0.4, 1]}
          renderOrder={2}>
          <circleGeometry args={[0.38, 22]} />
          <meshBasicMaterial color="#14142b" transparent
            opacity={0.28 - c.hopH * 0.3} depthWrite={false} />
        </mesh>
      ))}
      {/* Karakter kit menapak permukaan; warga zigzag,
          hero lurus. Ransel kuning hero. */}
      {live.map((c) => (
        <group key={c.who} position={[c.p[0], c.p[1], c.p[2]]}
          rotation={[0, 0, c.roll]}>
          <group position={[-c.p[0], 0, -c.p[2]]}>
            {/* Pelajaran veto ep11: wrapper grup SUDAH
                mengangkat setinggi c.p[1]=baseY, jadi
                p[1] ke kit WAJIB 0 agar baseY tidak dobel.
                condong = lean torso ASLI kit + pitch,
                nod wajah ke kamera; kaki menapak persis
                di permukaan baseY (tanah/papan/dermaga). */}
            <Roblox c={{ ...c, p: [c.p[0], 0, c.p[2]], sitFix: true, lean: c.lean + c.pitch, nod: c.nod } as any} />
            {c.who === 'kid' && (() => {
              // Ransel MENEMPEL punggung (back 0,23, muka
              // depan masuk siluet torso) + mengikuti
              // pitch torso + baseY papan klimaks —
              // tidak tampak terlepas/melayang
              // REVISI 1: back 0,34 + ukuran lebih besar
              // agar ransel kuning MENONJOL terlihat di
              // belakang torso profil klimaks beat 18
              const pit = c.pitch + c.lean, up = 0.31, back = 0.34;
              const bx = c.p[0] + Math.sin(c.ry) * (Math.sin(pit) * up - back);
              const by = c.baseY + 0.62 + Math.cos(pit) * up
                + Math.abs(Math.sin(c.phase * Math.PI)) * 0.03;
              const bz = c.p[2] + Math.cos(c.ry) * (Math.sin(pit) * up - back);
              return <Box p={[bx, by, bz]} s={[0.44, 0.56, 0.26]}
                color="#f7c948" ry={c.ry} rx={pit} />;
            })()}
          </group>
        </group>
      ))}
    </group>
  );
};
