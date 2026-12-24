// Prop RELEVAN per beat naskah episode 02. Zona aman frame
// (|x| <= 2,1 kecuali bola raksasa yang sengaja masuk dari tepi latar
// sebagai ancaman; hero/papan tidak pernah terpotong). Teks papan =
// canvas texture menghadap kamera, huruf besar terbaca di still.
// Primitif + TextSign sama dengan pilot bayangan (terbukti render).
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
export const Cone = ({ p, r, h, color, rx = 0, rz = 0, opacity, sy = 1 }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]} scale={[1, sy, 1]}>
    <coneGeometry args={[r, h, 18]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);

// Papan teks besar terbaca (auto-fit terukur, sama pilot).
export const TextSign = ({ p, lines, w = 2.4, bg = '#fff3d6', fg = '#b3392e', ry = 0, post = true }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = Math.round(1024 * (lines.length * 0.42 + 0.22));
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
  const h = w * (lines.length * 0.42 + 0.22);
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

const Flag = ({ p, color, t, i }: any) => (
  <group position={p} rotation={[0, Math.sin(t * 3 + i) * 0.35, 0]}>
    <Box p={[0, 0.75, 0]} s={[0.07, 1.5, 0.07]} color="#6b4a2b" />
    <Box p={[0.34, 1.32, 0]} s={[0.62, 0.36, 0.04]} color={color} rz={Math.sin(t * 4 + i * 1.7) * 0.14} />
  </group>
);

// Bola parade raksasa: bergaris warna, berputar sesuai jarak gelinding
// (roll = jarak / r, tanda + untuk menggelinding ke +z/kamera).
export const GiantBall = ({ p, r = 1.0, roll = 0 }: any) => (
  <group position={p} rotation={[roll, 0, 0]}>
    <Ball p={[0, 0, 0]} r={r} color="#e74c3c" />
    {[0, Math.PI / 3, -Math.PI / 3].map((a, i) => (
      <mesh key={i} rotation={[0, a, 0]}>
        <torusGeometry args={[r * 0.99, r * 0.1, 10, 36]} />
        <meshStandardMaterial color={['#ffd93b', '#3498db', '#ffffff'][i]} roughness={0.8} />
      </mesh>
    ))}
    {[[0.55, 0.62], [-0.62, 0.45], [0.1, -0.78], [-0.45, -0.6]].map(([dx, dy], i) => (
      <Ball key={i} p={[dx * r, dy * r, r * 0.82]} r={r * 0.17}
        color={['#ffd93b', '#4ecdc4', '#ff6b9d', '#ffffff'][i]} />
    ))}
  </group>
);

// Tuas rem bola: kotak kuning-hitam, tuas ditarik hero beat 17,
// berdenyut menyala beat 15 saat hero menyadarinya.
const BrakeLever = ({ p, t, pulled }: any) => {
  const glow = pulled > 0 ? 1.3 : 0.75 + Math.sin(t * 5) * 0.45;
  return (
    <group position={p} rotation={[0, -0.18, 0]}>
      <Box p={[0, 1.15, 0]} s={[1.1, 2.3, 0.55]} color="#f7c948" />
      <Box p={[0, 1.15, 0.3]} s={[0.92, 2.1, 0.05]} color="#20202c" />
      {[0.45, 1.15, 1.85].map((y, i) => (
        <Box key={i} p={[0, y, 0.34]} s={[0.92, 0.22, 0.04]} color="#f7c948" rz={0.0} />
      ))}
      <Ball p={[0, 2.02, 0.36]} r={0.19} color="#e74c3c" emissive="#c0392b" />
      <group position={[0, 1.2, 0.46]} rotation={[0, 0, -0.75 + pulled * 1.5]}>
        <Box p={[0, 0.48, 0]} s={[0.17, 1.0, 0.17]} color="#e74c3c" emissive="#c0392b" />
        <Ball p={[0, 1.02, 0]} r={0.21} color="#ffe66d" emissive="#ffcf2e" />
      </group>
      <mesh position={[0, 1.25, 0.34]}>
        <ringGeometry args={[0.5 + glow * 0.1, 0.6 + glow * 0.1, 32]} />
        <meshBasicMaterial color="#ffd93b" transparent opacity={0.5 + glow * 0.2} />
      </mesh>
      <TextSign p={[0, 2.68, 0.34]} lines={['REM', 'BOLA']} w={0.95} bg="#20202c" fg="#ffd93b" post={false} />
    </group>
  );
};

// Bintang benturan/pusing berputar di titik tabrakan atau kepala hero.
const Burst = ({ p, t, s = 1 }: any) => (
  <group position={p} rotation={[0, 0, t * 2.4]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <Box key={i} p={[0, 0, 0]} s={[0.15, 1.0, 0.1]} color="#ffd93b" emissive="#ffb400" rz={i * Math.PI / 4} />
    ))}
    <Ball p={[0, 0, 0.05]} r={0.19} color="#ff8c42" emissive="#ff7b2e" />
  </group>
);

const Speech = ({ p, text, t, i = 0, w = 1.1, s = 1 }: any) => (
  <group position={[p[0], p[1] + Math.sin(t * 3 + i * 2) * 0.08, p[2]]} scale={[s, s, s]}>
    <Ball p={[0, 0, 0]} r={0.52} color="#ffffff" sy={0.78} sz={0.42} />
    <Cone p={[0, -0.5, 0]} r={0.15} h={0.32} color="#ffffff" rx={Math.PI} />
    <TextSign p={[0, 0.02, 0.3]} lines={[text]} w={w} bg="#ffffff" fg="#b3392e" post={false} />
  </group>
);

// Panah arah di tanah: dir +1 maju ke kamera, -1 mundur menjauh.
const GroundArrow = ({ p, dir, color }: any) => (
  <group position={p}>
    <Box p={[0, 0.055, 0]} s={[0.26, 0.03, 1.05]} color={color} opacity={0.9} />
    <Cone p={[0, 0.055, dir * 0.78]} r={0.34} h={0.55} color={color} sy={0.16}
      rx={dir > 0 ? Math.PI / 2 : -Math.PI / 2} />
  </group>
);

// Sepeda hero beat 5: mengikuti hero, roda berputar dari jarak tempuh.
const Bike = ({ hero, t }: any) => {
  const spin = (hero.p[2] + 0.7) / 0.34;
  return (
    <group position={[hero.p[0] + 0.66, 0, hero.p[2] + 0.1]}>
      {[-0.48, 0.48].map((dz, i) => (
        <group key={i} position={[0, 0.36, dz]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.33, 0.045, 8, 24]} />
            <meshStandardMaterial color="#2c3e50" roughness={0.8} />
          </mesh>
          <group rotation={[spin, 0, 0]}>
            <Box p={[0, 0, 0]} s={[0.04, 0.62, 0.05]} color="#95a5a6" />
            <Box p={[0, 0, 0]} s={[0.04, 0.05, 0.62]} color="#95a5a6" />
          </group>
        </group>
      ))}
      <Box p={[0, 0.72, 0]} s={[0.07, 0.08, 1.0]} color="#2471a3" rx={0.08} />
      <Box p={[0, 0.95, -0.42]} s={[0.07, 0.5, 0.07]} color="#2471a3" rx={-0.25} />
      <Box p={[0, 1.18, -0.5]} s={[0.5, 0.07, 0.07]} color="#2c3e50" />
      <Box p={[0, 0.98, 0.42]} s={[0.34, 0.09, 0.42]} color="#6b4a2b" />
      <Box p={[0, 0.82, -0.62]} s={[0.46, 0.36, 0.3]} color="#a9713f" />
    </group>
  );
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, Math.max(0, k));

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  switch (shot) {
    case 1: return (<>
      <TextSign p={[0, 3.05, -2.85]} lines={['SEMUA JALAN', 'MUNDUR!']} w={2.5} />
      <Flag p={[-1.82, 0, -2.3]} color="#e74c3c" t={t} i={0} />
      <Flag p={[1.82, 0, -2.3]} color="#3498db" t={t} i={1} />
      {/* panah tanah: hijau maju jalur hero, biru mundur jalur warga */}
      <GroundArrow p={[-0.62, 0, 1.15]} dir={1} color="#2ecc71" />
      <GroundArrow p={[0.82, 0, 1.5]} dir={-1} color="#3498db" />
    </>);
    case 2: { const dad = byWho('dad');
      const k = Math.min(1, Math.max(0, (t - 0.7) / 1.5));
      return (<>
      <TextSign p={[-0.45, 3.45, -2.95]} lines={['MAJU =', 'KOIN HILANG!']} w={1.7} bg="#f7c948" fg="#7e5109" />
      {/* topi + lencana petugas, kantong koin */}
      {dad && <group position={[dad.p[0], 0, dad.p[2]]}>
        <Cyl p={[0, 1.92, 0]} r={0.36} h={0.3} color="#2471a3" />
        <Cyl p={[0, 1.78, 0.18]} r={0.42} h={0.07} color="#1a5276" />
        <Ball p={[0, 2.0, 0.34]} r={0.11} color="#ffd93b" emissive="#ffb400" />
        <Box p={[-0.62, 0.72, 0.3]} s={[0.5, 0.6, 0.34]} color="#8a5a33" />
        <Cyl p={[-0.62, 1.06, 0.3]} r={0.17} h={0.07} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2.6} />
      </group>}
      {/* koin raksasa melayang dari hero ke kantong petugas */}
      {hero && dad && <group position={[
        lerp(hero.p[0] + 0.45, dad.p[0] - 0.62, k),
        1.25 + Math.sin(k * Math.PI) * 0.55,
        lerp(hero.p[2] + 0.4, dad.p[2] + 0.35, k)]} rotation={[0, t * 4, 0]}>
        <Cyl p={[0, 0, 0]} r={0.3} h={0.08} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2} />
        <Cyl p={[0, 0, 0.05]} r={0.19} h={0.03} color="#f39c12" rx={Math.PI / 2} />
      </group>}
    </>); }
    case 3: { const dad = byWho('dad');
      const k = Math.min(1, Math.max(0, (t - 2.2) / 1.1));
      return (<>
      <TextSign p={[0.38, 3.0, -2.8]} lines={['KANTOR', 'POS']} w={2.1} bg="#2471a3" fg="#ffffff" />
      <group position={[1.16, 0, 0.92]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.58, 0]} s={[0.6, 0.98, 0.48]} color="#c0392b" />
        <Box p={[0, 1.14, 0]} s={[0.7, 0.16, 0.56]} color="#96281b" />
        <Box p={[0, 0.92, 0.29]} s={[0.5, 0.09, 0.04]} color="#20202c" />
      </group>
      {dad && <group position={[dad.p[0] + 0.72, 0.8 + Math.abs(Math.sin(dad.phase * Math.PI)) * 0.05, dad.p[2] + 0.15]}
        rotation={[0, 0, Math.sin(dad.phase * Math.PI) * 0.12]}>
        <Box p={[0, 0, 0]} s={[0.62, 0.55, 0.3]} color="#8a5a33" />
        <Box p={[-0.12, 0.36, 0]} s={[0.44, 0.3, 0.04]} color="#ffffff" rz={-0.22} />
        <Box p={[0.16, 0.38, 0.03]} s={[0.44, 0.3, 0.04]} color="#fff3d6" rz={0.2} />
        <Ball p={[0.16, 0.44, 0.06]} r={0.06} color="#e74c3c" />
      </group>}
      {/* amplop melayang tepat masuk kotak pos: tak pernah salah rumah */}
      {dad && <Box p={[lerp(dad.p[0] + 0.72, 1.16, k), 1.15 + Math.sin(k * Math.PI) * 0.5,
        lerp(dad.p[2] + 0.2, 1.05, k)]} s={[0.46, 0.32, 0.04]} color="#ffffff" rz={Math.sin(t * 6) * 0.3} />}
      {[-1.4, -0.4, 0.6].map((z, i) => (
        <Box key={i} p={[-0.15 + i * 0.22, 0.09, z]} s={[0.4, 0.03, 0.27]} color="#ffffff" ry={i * 0.5} />
      ))}
    </>); }
    case 4: { const bz = -0.1 - 0.7 * t; return (<>
      <TextSign p={[0, 2.95, -3.3]} lines={['TIM MUNDUR', 'TETAP GOL!']} w={2.3} bg="#1e8449" fg="#ffffff" />
      {/* gawang latar + jaring */}
      <group position={[-0.45, 0, -2.95]}>
        {[-0.95, 0.95].map((x) => <Cyl key={x} p={[x, 0.85, 0]} r={0.07} h={1.7} color="#ffffff" />)}
        <Box p={[0, 1.72, 0]} s={[2.05, 0.13, 0.13]} color="#ffffff" />
        {[-0.6, -0.2, 0.2, 0.6].map((x) => (
          <Box key={x} p={[x, 0.85, -0.28]} s={[0.035, 1.65, 0.035]} color="#ffffff" opacity={0.55} />
        ))}
        {[0.45, 0.95, 1.45].map((y) => (
          <Box key={y} p={[0, y, -0.28]} s={[1.9, 0.035, 0.035]} color="#ffffff" opacity={0.55} />
        ))}
      </group>
      {/* garis lapangan + lingkaran tengah */}
      <Box p={[0, 0.05, 0.9]} s={[3.4, 0.025, 0.13]} color="#ffffff" opacity={0.9} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.055, -0.9]}>
        <ringGeometry args={[0.85, 0.98, 36]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
      </mesh>
      {/* bola sepak menggelinding mundur mendahului pemain ke gawang */}
      <group position={[-0.45, 0.3, bz]} rotation={[-0.7 * t / 0.3, 0, 0]}>
        <Ball p={[0, 0, 0]} r={0.3} color="#ffffff" />
        {[[0.16, 0.16], [-0.18, 0.1], [0, -0.2]].map(([dx, dy], i) => (
          <Ball key={i} p={[dx, dy, 0.24]} r={0.09} color="#20202c" />
        ))}
      </group>
      {t > 3.15 && <Burst p={[-0.45, 1.5, -2.7]} t={t} s={1.15} />}
      <Flag p={[-1.75, 0, -2.6]} color="#1e8449" t={t} i={2} />
      <Flag p={[1.75, 0, -2.6]} color="#f7c948" t={t} i={3} />
    </>); }
    case 5: { const mom = byWho('mom'); return (<>
      <TextSign p={[0, 3.05, -2.95]} lines={['PASAR', 'PAGI']} w={2.1} bg="#b5651d" fg="#ffffff" />
      {hero && <Bike hero={hero} t={t} />}
      {/* tongkat + keranjang belanja nenek mengikuti mom */}
      {mom && <>
        <Box p={[mom.p[0] + 0.72, 0.62, mom.p[2] + 0.28]} s={[0.09, 1.3, 0.09]} color="#6b4a2b"
          rz={0.16 + Math.sin(mom.phase * Math.PI) * 0.1} />
        <Box p={[mom.p[0], 1.04, mom.p[2] - 0.14]} s={[0.94, 0.34, 0.56]} color="#c39bd3" />
        <group position={[mom.p[0] - 0.72, 0.72 + Math.abs(Math.sin(mom.phase * Math.PI)) * 0.05, mom.p[2] + 0.2]}>
          <Box p={[0, 0, 0]} s={[0.58, 0.44, 0.44]} color="#a9713f" />
          {[-0.16, 0.05, 0.2].map((dx, i) => (
            <Ball key={i} p={[dx, 0.3, 0.05]} r={0.15} color={['#e74c3c', '#f39c12', '#27ae60'][i]} />
          ))}
        </group>
      </>}
      <GroundArrow p={[-0.72, 0, 2.35]} dir={-1} color="#e67e22" />
    </>); }
    case 6: return (<>
      {/* papan aturan RAKSASA memenuhi latar */}
      <TextSign p={[0.15, 3.0, -2.75]} lines={['ATURAN: JANGAN', 'JALAN MAJU!']} w={2.65} />
      <group position={[1.55, 2.15, -2.2]}>
        <mesh><ringGeometry args={[0.42, 0.56, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 0, 0.03]} s={[1.05, 0.16, 0.05]} color="#e74c3c" rz={-0.7} />
        <GroundArrow p={[0, -1.55, 0.35]} dir={1} color="#e74c3c" />
      </group>
      <Flag p={[-1.8, 0, -2.1]} color="#e74c3c" t={t} i={4} />
    </>);
    case 7: return (<>
      <TextSign p={[0, 2.95, -2.8]} lines={['3 LANGKAH', 'MUNDUR…']} w={2.15} bg="#5d6d9e" fg="#ffffff" />
      {/* jejak langkah hero mundur lalu berhenti */}
      {[1.55, 1.05, 0.55].map((z, i) => (
        <Box key={i} p={[i % 2 ? 0.22 : -0.22, 0.06, z]} s={[0.3, 0.03, 0.48]} color="#ffffff" opacity={0.75} />
      ))}
      {/* bintang pusing mengorbit kepala hero setelah jatuh */}
      {hero && t > 2.45 && Array.from({ length: 5 }, (_, i) => {
        const a = t * 3.2 + i / 5 * Math.PI * 2;
        return <Ball key={i} p={[hero.p[0] + Math.cos(a) * 0.55, 0.62 + Math.sin(a * 2) * 0.14,
          hero.p[2] - 0.75 + Math.sin(a) * 0.3]} r={0.11} color="#ffd93b" emissive="#ffb400" />;
      })}
      {hero && t > 1.2 && t <= 2.45 && <Burst p={[hero.p[0], 2.15, hero.p[2]]} t={t} s={0.7} />}
    </>);
    case 8: return (<>
      {/* gedung sekolah + pintu kelas + jam */}
      <group position={[0, 0, -3.5]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[1.6, 3.25, 0.32]} r={0.42} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <Box p={[1.6, 3.38, 0.38]} s={[0.07, 0.3, 0.04]} color="#20202c" />
        <Box p={[1.72, 3.25, 0.38]} s={[0.26, 0.07, 0.04]} color="#20202c" />
      </group>
      <TextSign p={[0, 3.32, -3.12]} lines={['SEKOLAH']} w={2.3} bg="#2471a3" fg="#ffffff" post={false} />
      <Speech p={[-0.85, 2.55, -0.9]} text="HA HA!" t={t} i={0} w={0.95} />
      <Speech p={[0.85, 2.55, -0.9]} text="HA HA!" t={t} i={1} w={0.95} />
      <GroundArrow p={[0, 0, 1.35]} dir={1} color="#2ecc71" />
    </>);
    case 9: { const dad = byWho('dad'); return (<>
      {/* matahari senja besar + burung pulang */}
      <Ball p={[1.35, 2.75, -4.2]} r={0.95} color="#ff8c42" emissive="#ff7b2e" />
      {[-1.5, -0.7, 0.15].map((x, i) => (
        <group key={i} position={[x + Math.sin(t * 0.7 + i) * 0.25, 3.55 - i * 0.32, -3.6]}>
          <Box p={[-0.22, 0, 0]} s={[0.48, 0.07, 0.07]} color="#2c3e50" rz={0.5 + Math.sin(t * 7 + i * 2) * 0.3} />
          <Box p={[0.22, 0, 0]} s={[0.48, 0.07, 0.07]} color="#2c3e50" rz={-0.5 - Math.sin(t * 7 + i * 2) * 0.3} />
        </group>
      ))}
      {/* janggut putih + tongkat kakek */}
      {dad && <>
        <Box p={[dad.p[0], 1.27, dad.p[2] + 0.33]} s={[0.4, 0.22, 0.13]} color="#f2f2f2" />
        <Box p={[dad.p[0], 1.08, dad.p[2] + 0.33]} s={[0.32, 0.2, 0.13]} color="#e8e8e8" />
        <Box p={[dad.p[0], 0.91, dad.p[2] + 0.32]} s={[0.2, 0.18, 0.12]} color="#f2f2f2" />
        <Box p={[dad.p[0] - 0.72, 0.62, dad.p[2] + 0.28]} s={[0.09, 1.3, 0.09]} color="#6b4a2b" rz={-0.14} />
      </>}
      {/* kompas arah di tanah depan hero: yang melihat arah */}
      <group position={[0.55, 0, 1.55]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <circleGeometry args={[0.52, 28]} />
          <meshBasicMaterial color="#fff3d6" transparent opacity={0.92} />
        </mesh>
        <Cone p={[0, 0.08, 0.3]} r={0.18} h={0.55} color="#e74c3c" sy={0.28} rx={Math.PI / 2} />
        <Cone p={[0, 0.08, -0.3]} r={0.18} h={0.55} color="#3498db" sy={0.28} rx={-Math.PI / 2} />
      </group>
    </>); }
    case 10: { const k = Math.min(1, t / 3.4); return (<>
      <TextSign p={[-0.35, 3.25, -3.55]} lines={['FESTIVAL', 'BOLA']} w={2.0} bg="#7a3b5e" fg="#ffe66d" />
      {/* bola parade raksasa lepas dari tali, mulai menggelinding */}
      <GiantBall p={[lerp(1.4, 1.02, k), 1.02, lerp(-3.05, -1.95, k)]} r={1.02} roll={k * 1.1 / 1.02} />
      {/* tali putus melambai di tiang tambat */}
      <group position={[1.85, 0, -3.1]}>
        <Box p={[0, 1.1, 0]} s={[0.16, 2.2, 0.16]} color="#6b4a2b" />
        <Box p={[-0.32, 2.05, 0.15]} s={[0.07, 0.85, 0.07]} color="#e74c3c" rz={0.7 + Math.sin(t * 6) * 0.25} />
        <Box p={[0.3, 1.9, 0.1]} s={[0.07, 0.65, 0.07]} color="#e74c3c" rz={-0.9 + Math.cos(t * 5) * 0.25} />
      </group>
      <Flag p={[-1.82, 0, -1.9]} color="#ff6b9d" t={t} i={5} />
      <Flag p={[1.82, 0, -1.9]} color="#4ecdc4" t={t} i={6} />
    </>); }
    case 11: { const bz = -1.75 + 0.52 * t + 0.21 * t * t; return (<>
      <TextSign p={[-1.05, 3.1, -3.55]} lines={['FESTIVAL', 'BOLA']} w={1.85} bg="#7a3b5e" fg="#ffe66d" />
      {/* bola raksasa menggelinding makin cepat ke kamera kanan */}
      <GiantBall p={[1.0, 0.94, bz]} r={0.94} roll={(bz + 1.75) / 0.94} />
      {/* garis kecepatan di belakang bola */}
      {[-0.5, 0, 0.5].map((dy, i) => (
        <Box key={i} p={[1.0 + dy * 0.7, 0.94 + dy, bz - 1.25 - (i % 2) * 0.35]}
          s={[0.09, 0.09, 0.95]} color="#ffffff" opacity={0.7} />
      ))}
      <GroundArrow p={[-0.35, 0, 1.6]} dir={1} color="#2ecc71" />
    </>); }
    case 12: return (<>
      <TextSign p={[0, 3.25, -3.55]} lines={['FESTIVAL', 'BOLA']} w={2.0} bg="#7a3b5e" fg="#ffe66d" />
      {/* bintang tabrakan tepat saat dua pasang bertemu (meet 1,55/1,6) */}
      {t > 1.75 && t < 2.6 && <Burst p={[0, 1.55, 0.1]} t={t} s={1.05} />}
      {t > 1.8 && t < 2.7 && <Burst p={[0, 1.55, -1.6]} t={t + 1} s={0.95} />}
      {[-1.5, -0.6, 0.5, 1.5].map((x, i) => (
        <Box key={i} p={[x + Math.sin(t * 6 + i * 2) * 0.14, 2.4 + (i % 2) * 0.5, -2.3]}
          s={[0.85, 0.09, 0.06]} color="#ffffff" opacity={0.7} rz={(i % 2 ? -1 : 1) * 0.5} />
      ))}
    </>);
    case 13: { const dad = byWho('dad'); return (<>
      <group position={[-0.55, 0, -1.12]}>
        <Box p={[0, 0.55, 0]} s={[0.95, 1.1, 0.65]} color="#5d6d9e" />
        <Box p={[0, 1.16, 0]} s={[1.08, 0.14, 0.8]} color="#46538a" />
        <Ball p={[0, 0.62, 0.37]} r={0.24} color="#f7c948" emissive="#d4a017" />
      </group>
      {dad && <group position={[dad.p[0] + 0.68, 1.66, dad.p[2] + 0.42]} rotation={[0, 0.35, 0]}>
        <Cone p={[0, 0, 0.22]} r={0.34} h={0.62} color="#e74c3c" rx={Math.PI / 2} />
        <Cyl p={[0, 0, -0.16]} r={0.1} h={0.24} color="#96281b" rx={Math.PI / 2} />
      </group>}
      <Speech p={[-1.05, 2.15, 0.1]} text="?" t={t} i={0} w={0.55} s={0.82} />
      <Speech p={[1.3, 2.15, -0.25]} text="?" t={t} i={1} w={0.55} s={0.82} />
      <TextSign p={[0, 3.72, -3.7]} lines={['BALAI', 'KOTA']} w={1.65} bg="#46538a" fg="#ffffff" />
    </>); }
    case 14: { const nina = byWho('nina'); return (<>
      {/* gerbang festival besi di belakang adik */}
      <group position={[0.35, 0, -2.45]}>
        {[-1.55, 1.55].map((x) => <Box key={x} p={[x, 1.75, 0]} s={[0.3, 3.5, 0.3]} color="#46538a" />)}
        <Box p={[0, 3.62, 0]} s={[3.5, 0.34, 0.4]} color="#5d6d9e" />
        {Array.from({ length: 9 }, (_, i) => (
          <Box key={i} p={[-1.35 + i * 0.34, 1.55, 0]} s={[0.09, 3.1, 0.09]} color="#7a86a8" />
        ))}
        <Box p={[0, 0.85, 0.06]} s={[3.1, 0.14, 0.08]} color="#46538a" />
      </group>
      <TextSign p={[0.35, 4.15, -2.45]} lines={['GERBANG']} w={1.9} bg="#46538a" fg="#ffe66d" post={false} />
      {/* bola raksasa mendekat dari latar kanan */}
      <GiantBall p={[1.62, 0.98, lerp(-3.35, -2.55, Math.min(1, t / 3.4))]} r={0.98}
        roll={Math.min(1, t / 3.4) * 0.8 / 0.98} />
      {nina && <>
        <Speech p={[nina.p[0] - 0.15, 2.62, nina.p[2]]} text="RAKA!" t={t} i={0} w={1.05} />
        {[-0.16, 0.16].map((dx, i) => (
          <Ball key={i} p={[nina.p[0] + dx, 1.35 - ((t * 0.9 + i * 0.5) % 1) * 0.85, nina.p[2] + 0.34]}
            r={0.075} color="#7fd4ff" emissive="#4db8ff" sy={1.35} />
        ))}
      </>}
    </>); }
    case 15: return (<>
      <BrakeLever p={[0.78, 0, -1.05]} t={t} pulled={0} />
      {/* panah cahaya dari hero ke tuas rem */}
      <group position={[0.12, 0.16, -0.3]} rotation={[0, -0.85, 0]}>
        <Box p={[0, 0, 0]} s={[0.13, 0.06, 1.35]} color="#ffd93b" emissive="#ffb400" />
        <Cone p={[0, 0, 0.85]} r={0.21} h={0.42} color="#ffd93b" sy={0.35} rx={Math.PI / 2} />
      </group>
      {/* bola raksasa mendekat latar kiri */}
      <GiantBall p={[-1.52, 0.95, lerp(-3.25, -2.3, Math.min(1, t / 4.1))]} r={0.95}
        roll={Math.min(1, t / 4.1) * 0.95 / 0.95} />
      <TextSign p={[-0.15, 3.35, -3.7]} lines={['FESTIVAL', 'BOLA']} w={1.45} bg="#7a3b5e" fg="#ffe66d" />
    </>);
    case 16: return (<>
      {/* bola raksasa menggelinding di belakang hero */}
      <GiantBall p={[0.1, 1.0, -3.55 + 0.45 * t]} r={1.0} roll={0.45 * t} />
      {/* garis kecepatan di sisi hero sprint */}
      {hero && [-0.62, 0.62].map((dx, i) => (
        <Box key={i} p={[hero.p[0] + dx, 1.05 + i * 0.35, hero.p[2] - 0.75]}
          s={[0.08, 0.08, 0.9]} color="#ffffff" opacity={0.75} />
      ))}
      <TextSign p={[1.12, 2.95, -2.9]} lines={['REM DI', 'DEPAN!']} w={1.55} bg="#20202c" fg="#ffd93b" />
      <GroundArrow p={[-0.3, 0, 1.9]} dir={1} color="#2ecc71" />
    </>);
    case 17: { const pulled = Math.min(1, Math.max(0, (t - 0.85) / 0.45)); return (<>
      <BrakeLever p={[0.95, 0, -0.35]} t={t} pulled={pulled} />
      {/* bola berhenti tepat sebelum gerbang, goyang kecil lalu diam */}
      <GiantBall p={[-1.38, 1.0, -2.5]} r={1.0} roll={2.2 + Math.sin(t * 7) * 0.02 * (1 - pulled)} />
      <group position={[-1.38, 0, -3.65]}>
        {[-1.3, 1.3].map((x) => <Box key={x} p={[x, 1.6, 0]} s={[0.28, 3.2, 0.28]} color="#46538a" />)}
        <Box p={[0, 3.32, 0]} s={[3.0, 0.32, 0.38]} color="#5d6d9e" />
        {Array.from({ length: 7 }, (_, i) => (
          <Box key={i} p={[-1.05 + i * 0.35, 1.4, 0]} s={[0.09, 2.8, 0.09]} color="#7a86a8" />
        ))}
      </group>
      {pulled >= 1 && <Burst p={[-0.35, 1.9, -2.1]} t={t} s={1.1} />}
      <TextSign p={[0.15, 3.3, -3.6]} lines={['FESTIVAL', 'BOLA']} w={1.9} bg="#7a3b5e" fg="#ffe66d" />
    </>); }
    case 18: return (<>
      {/* papan aturan baris baru: kecuali Raka */}
      <TextSign p={[0.15, 3.0, -2.8]} lines={['JANGAN MAJU', 'KECUALI RAKA!']} w={2.6} bg="#fff3d6" fg="#1e8449" />
      <Flag p={[-1.8, 0, -2.2]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.8, 0, -2.2]} color="#f7c948" t={t} i={8} />
      {[-1.25, 1.3].map((x, i) => (
        <Ball key={i} p={[x, 3.9 + Math.sin(t * 2.4 + i * 2) * 0.12, -2.6]} r={0.14} color="#ffe66d" emissive="#ffcf2e" />
      ))}
    </>);
    case 19: return (<>
      <TextSign p={[-0.88, 3.05, -2.7]} lines={['TIM', 'MUNDUR']} w={1.3} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.88, 3.05, -2.7]} lines={['TIM', 'MAJU']} w={1.3} bg="#1e8449" fg="#ffe66d" />
      <Box p={[0, 1.55, -2.85]} s={[0.1, 3.1, 0.1]} color="#ffffff" opacity={0.65} />
      <GroundArrow p={[-0.72, 0, 1.9]} dir={-1} color="#3498db" />
      <GroundArrow p={[0.72, 0, 1.9]} dir={1} color="#2ecc71" />
    </>);
    default: return null;
  }
};
