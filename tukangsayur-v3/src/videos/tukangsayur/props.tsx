// Prop DUNIA 3D v3: semua objek berdimensi nyata (box/ball/
// cylinder/cone/torus, meshStandardMaterial roughness, cahaya
// arah+titik di TukangSayur.tsx) — rumah genteng oranye, gerobak
// sayur, motor, kantong bonus, uang, ikat kangkung. BUKAN plane
// canvas datar (v2 ditolak Riyan: "dunianya 3D realistic,
// karakternya 2.5D"). Primitif/TextSign pola episode-04 melayang
// (terbukti render di kit roblox riyenz30).
import React, { useMemo } from 'react';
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
    <sphereGeometry args={[r, 22, 16]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined}
      opacity={opacity ?? 1} emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.6 : 0} />
  </mesh>
);
export const Cyl = ({ p, r, h, color, rx = 0, rz = 0, emissive, opacity }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]}>
    <cylinderGeometry args={[r, r, h, 22]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined}
      opacity={opacity ?? 1} emissive={emissive || '#000000'} emissiveIntensity={emissive ? 1.4 : 0} />
  </mesh>
);
export const Cone = ({ p, r, h, color, rx = 0, rz = 0, opacity, sy = 1, sz = 1 }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]} scale={[1, sy, sz]}>
    <coneGeometry args={[r, h, 20]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);
export const Torus = ({ p, r, tube, color, rx = 0, ry = 0, rz = 0, emissive }: any) => (
  <mesh position={p} rotation={[rx, ry, rz]}>
    <torusGeometry args={[r, tube, 12, 30]} />
    <meshStandardMaterial color={color} roughness={0.6} emissive={emissive || '#000000'}
      emissiveIntensity={emissive ? 1.2 : 0} />
  </mesh>
);

// Papan teks diegetik terbaca (auto-fit, pola pilot/ep04).
export const TextSign = ({ p, lines, w = 2.4, bg = '#fff3d6', fg = '#b3392e', ry = 0, post = true }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = Math.round(1024 * (lines.length * 0.34 + 0.18));
    const g = cv.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
    g.strokeStyle = fg; g.lineWidth = 30; g.strokeRect(15, 15, cv.width - 30, cv.height - 30);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let fs = 200;
    g.font = `900 ${fs}px Arial, sans-serif`;
    const widest = Math.max(...lines.map((l: string) => g.measureText(l).width));
    fs = Math.min(200, fs * (cv.width - 150) / widest, cv.height / lines.length * 0.78);
    g.font = `900 ${fs}px Arial, sans-serif`;
    lines.forEach((l: string, i: number) => g.fillText(l, cv.width / 2, cv.height * (i + 0.5) / lines.length));
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [lines.join('|'), bg, fg]);
  const h = w * (lines.length * 0.34 + 0.18);
  return (
    <group position={p} rotation={[0, ry, 0]}>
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

// Bayangan kontak elips lembut di tanah (kit render noshadow
// untuk kecepatan; pola ep04).
export const ContactShadow = ({ p, r = 0.5, opacity = 0.32, sx = 1 }: any) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[p[0], 0.045, p[2]]}
    scale={[sx, 0.72, 1]} renderOrder={2}>
    <circleGeometry args={[r, 26]} />
    <meshBasicMaterial color="#14142b" transparent opacity={opacity} depthWrite={false} />
  </mesh>
);

// ---------- RUMAH GENTENG ORANYE BERDIMENSI ----------
// Dinding bervolume, atap dua bidang miring + baris genteng,
// bubungan, lisplang, pintu/jendela berbingkai menjorok, teras
// tiang + anak tangga, pot tanaman. Fasad z=-4,3 menghadap kamera.
export const House3D = () => (
  <group position={[0, 0, -4.3]}>
    <Box p={[0, 1.7, -0.9]} s={[9.6, 3.4, 1.8]} color="#f7e3c3" />
    <Box p={[0, 0.28, 0.05]} s={[9.6, 0.56, 0.18]} color="#c98d5a" />
    {/* atap: dua bidang miring bertemu bubungan */}
    <Box p={[-2.55, 4.05, -0.75]} s={[5.9, 0.22, 2.9]} color="#e8641e" rz={0.42} />
    <Box p={[2.55, 4.05, -0.75]} s={[5.9, 0.22, 2.9]} color="#d95a16" rz={-0.42} />
    {[-1, 1].map((side) => [0, 1, 2, 3].map((i) => (
      <Box key={`${side}-${i}`}
        p={[side * (0.85 + i * 1.18), 4.62 - i * 0.5, -0.72]}
        s={[1.24, 0.1, 3.0]} color={i % 2 ? '#c24e14' : '#f0742a'} rz={-side * 0.42} />
    )))}
    <Cyl p={[0, 4.95, -0.75]} r={0.17} h={3.1} color="#b84a12" rx={Math.PI / 2} />
    <Box p={[0, 3.32, 0.12]} s={[9.9, 0.3, 0.34]} color="#b84a12" />
    {/* pintu + jendela berbingkai */}
    <group position={[-2.7, 0, 0.06]}>
      <Box p={[0, 1.25, 0]} s={[1.35, 2.5, 0.16]} color="#7a4a2e" />
      <Box p={[0, 1.25, 0.1]} s={[1.1, 2.26, 0.08]} color="#8a5a33" />
      <Ball p={[0.42, 1.2, 0.2]} r={0.07} color="#ffd93d" emissive="#d4a017" />
      <Box p={[0, 0.09, 0.42]} s={[1.7, 0.18, 0.85]} color="#cbb59a" />
      <Box p={[0, 0.27, 0.28]} s={[1.45, 0.18, 0.55]} color="#d8c3a5" />
    </group>
    {[-0.4, 2.1].map((x) => (
      <group key={x} position={[x, 0, 0.06]}>
        <Box p={[0, 2.05, 0]} s={[1.55, 1.5, 0.16]} color="#7a4a2e" />
        <Box p={[0, 2.05, 0.1]} s={[1.32, 1.28, 0.08]} color="#bfe8ff" emissive="#7fb8d9" />
        <Box p={[0, 2.05, 0.16]} s={[0.09, 1.28, 0.05]} color="#ffffff" />
        <Box p={[0, 2.05, 0.16]} s={[1.32, 0.09, 0.05]} color="#ffffff" />
        <Box p={[0, 1.22, 0.22]} s={[1.7, 0.14, 0.4]} color="#c98d5a" />
        {[-0.5, 0, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.42, 0.3]} r={0.13}
            color={['#e83a4f', '#f7c948', '#ff6b9d'][i]} />
        ))}
      </group>
    ))}
    {/* teras kanan: tiang + atap kecil */}
    {[3.6, 4.55].map((x) => <Cyl key={x} p={[x, 1.35, 0.75]} r={0.09} h={2.7} color="#8a5a33" />)}
    <Box p={[4.05, 2.85, 0.35]} s={[1.9, 0.14, 1.7]} color="#e8641e" rx={0.18} />
    <Box p={[4.05, 0.12, 0.45]} s={[1.9, 0.24, 1.5]} color="#cbb59a" />
  </group>
);

export const Fence3D = ({ z = -2.95 }: any) => (
  <group position={[0, 0, z]}>
    {Array.from({ length: 17 }, (_, i) => (
      <Box key={i} p={[-4.8 + i * 0.6, 0.52, 0]} s={[0.15, 1.04, 0.09]} color="#c98d5a" />
    ))}
    <Box p={[0, 0.82, 0.07]} s={[9.8, 0.13, 0.07]} color="#a9713f" />
    <Box p={[0, 0.34, 0.07]} s={[9.8, 0.13, 0.07]} color="#a9713f" />
  </group>
);

export const Tree3D = ({ p, s = 1 }: any) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.85, 0]} r={0.17} h={1.7} color="#7a4a2b" />
    <Cyl p={[-0.38, 1.55, 0]} r={0.09} h={0.95} color="#6b4a2b" rz={0.6} />
    <Cyl p={[0.38, 1.65, 0]} r={0.09} h={1.05} color="#6b4a2b" rz={-0.55} />
    <Ball p={[0, 2.45, 0]} r={1.05} color="#3f9e57" />
    <Ball p={[-0.72, 1.95, 0.25]} r={0.68} color="#35914e" />
    <Ball p={[0.72, 2.05, -0.2]} r={0.72} color="#4caf63" />
    <Ball p={[0.1, 2.95, 0.3]} r={0.62} color="#57b96e" />
    {[[-0.5, 2.6, 0.75], [0.55, 2.35, 0.7], [0, 2.05, 0.85]].map((q, i) => (
      <Ball key={i} p={q} r={0.11} color="#e83a4f" />
    ))}
  </group>
);

// ---------- SAYUR 3D ----------
export const VegPile = ({ p, n = 5, s = 1 }: any) => (
  <group position={p} scale={[s, s, s]}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i - (n - 1) / 2) * 0.34, y = (i % 2) * 0.07;
      if (i % 4 === 0) return (<group key={i} position={[x, y, 0]}>
        <Ball p={[0, 0, 0]} r={0.17} color="#e83a4f" sy={0.9} />
        <Cone p={[0, 0.17, 0]} r={0.07} h={0.1} color="#2e8b57" /></group>);
      if (i % 4 === 1) return (<group key={i} position={[x, y, 0]}>
        <Ball p={[0, 0, 0]} r={0.19} color="#7ec850" sy={0.85} />
        <Ball p={[0, 0.05, 0.1]} r={0.11} color="#a8e063" sy={0.8} /></group>);
      if (i % 4 === 2) return (<group key={i} position={[x, y, 0]}>
        <Cone p={[0, -0.05, 0]} r={0.11} h={0.42} color="#f28c28" rx={Math.PI} />
        <Ball p={[0, 0.22, 0]} r={0.09} color="#2e8b57" sy={0.8} /></group>);
      return (<group key={i} position={[x, y, 0]}>
        <Ball p={[0, 0.02, 0]} r={0.15} color="#39c98a" sy={1.15} />
        <Cyl p={[0, -0.16, 0]} r={0.045} h={0.24} color="#2e8b57" /></group>);
    })}
  </group>
);

export const KangkungBundle = ({ p, s = 1, sway = 0 }: any) => (
  <group position={p} rotation={[0, 0, sway]} scale={[s, s, s]}>
    {[-2, -1, 0, 1, 2].map((i) => (
      <group key={i}>
        <Cyl p={[i * 0.09, 0.18, 0]} r={0.032} h={0.62} color="#2e8b57" rz={-i * 0.16} />
        <Ball p={[i * 0.17, 0.55, 0]} r={0.13} color="#39c98a" sy={1.45} sz={0.55} />
      </group>
    ))}
    <Cyl p={[0, -0.08, 0]} r={0.13} h={0.14} color="#c98d5a" />
  </group>
);

// ---------- GEROBAK SAYUR 3D ----------
// Bak bervolume + rak dua tingkat penuh sayur, roda torus+hub,
// kaki penyangga, gagang dorong, papan KANGKUNG Rp5.000 di depan
// (atau gantung atas saat bonus agar tidak tertutup kantong).
export const Gerobak3D = ({ p, ry = 0, penuh = 0, papanAtas = false }: any) => (
  <group position={p} rotation={[0, ry, 0]}>
    <ContactShadow p={[0, 0, 0.1]} r={1.05} sx={1.25} opacity={0.3} />
    <Box p={[0, 0.78, 0]} s={[1.9, 0.85, 0.95]} color="#1e88c7" />
    <Box p={[0, 1.24, 0]} s={[2.02, 0.14, 1.06]} color="#1565a0" />
    <Box p={[0, 0.92, 0.5]} s={[1.9, 0.12, 0.06]} color="#1565a0" />
    <Box p={[0, 0.52, 0.5]} s={[1.9, 0.1, 0.06]} color="#1565a0" />
    {[-0.92, 0.92].map((x) => (
      <Box key={x} p={[x, 0.78, 0]} s={[0.1, 0.95, 1.0]} color="#1565a0" />
    ))}
    <VegPile p={[-0.45, 1.42, 0.12]} n={4} />
    <VegPile p={[0.5, 1.42, -0.18]} n={4} />
    <VegPile p={[0, 1.05, 0.42]} n={5} s={0.82} />
    {penuh > 0 && <>
      <VegPile p={[-0.4, 1.78, -0.1]} n={4} s={1.05} />
      <VegPile p={[0.45, 1.82, 0.15]} n={3} s={1.1} />
      <Ball p={[0.05, 2.12, 0]} r={0.3} color="#7ec850" sy={0.85} />
      <Ball p={[-0.62, 2.02, 0.2]} r={0.23} color="#e83a4f" />
      <KangkungBundle p={[0.68, 1.95, 0.1]} s={0.9} sway={0.18} />
    </>}
    {papanAtas ? <>
      <Cyl p={[-0.95, 1.75, 0.3]} r={0.045} h={1.1} color="#7a4a2b" />
      <Cyl p={[-0.05, 1.75, 0.3]} r={0.045} h={1.1} color="#7a4a2b" />
      <TextSign p={[-0.5, 2.18, 0.34]} lines={['KANGKUNG', 'Rp5.000']} w={1.15} post={false} />
    </> : (
      <TextSign p={[0, 0.72, 0.56]} lines={['KANGKUNG', 'Rp5.000']} w={1.2} post={false} />
    )}
    {[-0.68, 0.68].map((x) => (
      <group key={x} position={[x, 0.34, 0.42]}>
        <Torus p={[0, 0, 0]} r={0.3} tube={0.09} color="#22262b" />
        <Cyl p={[0, 0, 0]} r={0.13} h={0.14} color="#cfd6dd" rx={Math.PI / 2} />
        {[0, 1, 2].map((i) => (
          <Box key={i} p={[0, 0, 0.02]} s={[0.56, 0.055, 0.04]} color="#9aa6b5" rz={i * Math.PI / 3} />
        ))}
      </group>
    ))}
    {[-0.8, 0.8].map((x) => (
      <Cyl key={x} p={[x, 0.2, -0.38]} r={0.05} h={0.42} color="#5a6a7a" rz={x > 0 ? -0.18 : 0.18} />
    ))}
    <Cyl p={[-1.18, 0.95, 0]} r={0.045} h={0.62} color="#7a4a2b" rz={1.15} />
    <Cyl p={[1.18, 0.95, 0]} r={0.045} h={0.62} color="#7a4a2b" rz={-1.15} />
  </group>
);

// ---------- MOTOR 3D KOSONG ----------
export const Motor3D = ({ p, ry = -0.22 }: any) => (
  <group position={p} rotation={[0, ry, 0]}>
    <ContactShadow p={[0, 0, 0]} r={0.85} sx={1.5} opacity={0.3} />
    {[-0.62, 0.62].map((x) => (
      <group key={x} position={[x, 0.36, 0]}>
        <Torus p={[0, 0, 0]} r={0.3} tube={0.1} color="#22262b" />
        <Cyl p={[0, 0, 0]} r={0.14} h={0.16} color="#cfd6dd" rx={Math.PI / 2} />
        {[0, 1, 2].map((i) => (
          <Box key={i} p={[0, 0, 0.03]} s={[0.54, 0.05, 0.04]} color="#9aa6b5" rz={i * Math.PI / 3} />
        ))}
      </group>
    ))}
    <Box p={[-0.08, 0.72, 0]} s={[1.05, 0.42, 0.4]} color="#c21807" rz={0.1} />
    <Box p={[0.42, 0.88, 0]} s={[0.55, 0.5, 0.42]} color="#d92b12" rz={-0.28} />
    <Box p={[-0.38, 1.0, 0]} s={[0.78, 0.16, 0.44]} color="#22262b" rz={0.06} />
    <Cyl p={[0.62, 1.12, 0]} r={0.045} h={0.62} color="#3d4451" rz={-0.5} />
    <Cyl p={[0.78, 1.38, 0]} r={0.04} h={0.72} color="#22262b" rx={Math.PI / 2} />
    <Ball p={[0.72, 1.18, 0.24]} r={0.13} color="#fff3b0" emissive="#ffdf5e" sz={0.7} />
    <Cyl p={[0.05, 0.34, 0.3]} r={0.09} h={0.95} color="#9aa6c8" rz={Math.PI / 2 - 0.08} />
    <Box p={[-0.72, 0.92, 0]} s={[0.34, 0.3, 0.46]} color="#8a1005" />
    <TextSign p={[0.1, 0.78, 0.27]} lines={['KOSONG']} w={0.62} bg="#ffffff" fg="#c21807" post={false} />
    <Cyl p={[-0.25, 0.22, 0.18]} r={0.035} h={0.5} color="#3d4451" rz={0.55} />
  </group>
);

// Uang kertas 3D terangkat (gag f22, sebelum kata "ribu" f30).
export const Uang3D = ({ p, rz = -0.12 }: any) => (
  <group position={p} rotation={[0, 0.15, rz]}>
    <Box p={[0, 0, -0.02]} s={[0.78, 0.4, 0.03]} color="#7fb069" />
    <TextSign p={[0, 0, 0.02]} lines={['Rp5.000']} w={0.72} bg="#cfe8c0" fg="#06351f" post={false} />
  </group>
);

// Kantong bonus 3D membesar absurd (pop f135, besar f158).
export const KantongBonus = ({ p, s = 1 }: any) => (
  <group position={p} scale={[s, s, s]}>
    <ContactShadow p={[0, 0, 0.1]} r={0.62} opacity={0.3} />
    <Cone p={[0, 0.55, 0]} r={0.58} h={1.15} color="#f7c948" rx={Math.PI} sz={0.78} />
    <Torus p={[0, 1.1, 0]} r={0.5} tube={0.07} color="#e0a81e" rx={Math.PI / 2} />
    <VegPile p={[0, 1.22, 0]} n={4} s={0.95} />
    <KangkungBundle p={[0.32, 1.3, 0.1]} s={0.85} sway={0.22} />
    <TextSign p={[0, 0.52, 0.48]} lines={['BONUS!']} w={0.85} bg="#fff3d6" fg="#c21807" post={false} />
  </group>
);

// Tanda bengong "?" berputar di atas kepala tukang (shot 5).
export const BengongMark = ({ p, t }: any) => (
  <group position={[p[0], p[1] + Math.sin(t * 5) * 0.05, p[2]]} rotation={[0, Math.sin(t * 3) * 0.3, 0]}>
    <TextSign p={[0, 0, 0]} lines={['?']} w={0.42} bg="#ffffff" fg="#e83a4f" post={false} />
  </group>
);

const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const ramp = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / (b - a)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Prop per shot + gag timing sama persis v2.
export const BeatProps = ({ shot, f, t }: any) => {
  if (shot === 1) {
    const naik = smooth(ramp(f, 22, 34));
    return (<>
      <Gerobak3D p={[0.05, 0, -1.75]} />
      <Uang3D p={[-0.52, lerp(1.25, 1.78, naik), -0.45]} />
    </>);
  }
  if (shot === 2) {
    const naik = smooth(ramp(f, 82, 94));
    return (<>
      <Gerobak3D p={[0.1, 0, -1.95]} />
      <KangkungBundle p={[0, lerp(1.15, 1.72, naik), -0.55]} s={1.25}
        sway={Math.sin(f * 0.2) * 0.06} />
      <TextSign p={[0, 2.85, -1.6]} lines={['SATU IKAT AJA!']} w={1.7} post={false} />
    </>);
  }
  if (shot === 3) {
    const pop = smooth(ramp(f, 135, 147)), besar = smooth(ramp(f, 158, 172));
    const ks = lerp(0.3, 0.95, pop) + 0.45 * besar;
    const tutup = 1 - smooth(ramp(f, 125, 140));
    return (<>
      <Gerobak3D p={[0.42, 0, -1.85]} papanAtas />
      <KantongBonus p={[-0.32, 0, -0.62]} s={ks} />
      {f < 140 && (
        <Box p={[0, lerp(-1.6, 0.7, tutup), 2.4]} s={[4.6, 3.4, 0.5]} color="#f7c948" />
      )}
    </>);
  }
  // shot 4-5 punchline: gerobak penuh terseret masuk f230
  // (sebelum "segerobak" f238), tali ke tangan ibu, motor kosong.
  const masuk = smooth(ramp(f, 230, 252));
  const gx = lerp(0.62, 0.18, masuk);
  return (<>
    <Gerobak3D p={[gx, 0, -1.7]} penuh={1} />
    <Cyl p={[(-0.62 + gx - 1.05) / 2, 1.02, -1.05]} r={0.035}
      h={Math.max(0.3, gx - 0.43)} color="#7a4a2e" rz={Math.PI / 2 - 0.22} />
    <Motor3D p={[1.32, 0, -1.55]} />
    {shot === 5 && <BengongMark p={[1.62, 2.55, -0.8]} t={t} />}
  </>);
};
