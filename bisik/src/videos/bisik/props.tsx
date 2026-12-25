// Prop RELEVAN per beat naskah episode 03 "Semua Wajib Berbisik".
// Bahasa visual utama: balon kata KECIL warga ("...") vs balon kata
// RAKSASA hero + cincin gelombang suara saat berteriak. Gerobak labu
// raksasa meluncur di jalur kanan/tengah, berhenti di tumpukan
// jerami. Zona aman frame |x| <= 2,1; hero/papan tidak terpotong.
// Teks papan =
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
export const Cone = ({ p, r, h, color, rx = 0, rz = 0, opacity, sy = 1, sz = 1 }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]} scale={[1, sy, sz]}>
    <coneGeometry args={[r, h, 18]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);

// Papan teks besar terbaca (auto-fit terukur, sama pilot).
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

const Flag = ({ p, color, t, i }: any) => (
  <group position={p} rotation={[0, Math.sin(t * 3 + i) * 0.35, 0]}>
    <Box p={[0, 0.75, 0]} s={[0.07, 1.5, 0.07]} color="#6b4a2b" />
    <Box p={[0.34, 1.32, 0]} s={[0.62, 0.36, 0.04]} color={color} rz={Math.sin(t * 4 + i * 1.7) * 0.14} />
  </group>
);

// Penanda tua: rambut putih (kap + sanggul untuk nenek) + kacamata,
// digambar di posisi cast (kit tidak punya parameter usia).
const Elderly = ({ p, bun = false }: any) => (
  <group position={p}>
    <Ball p={[0, 1.88, -0.04]} r={0.37} color="#f2f2f2" sy={0.52} sz={0.95} />
    {bun && <Ball p={[0, 2.02, -0.3]} r={0.2} color="#e8e8e8" />}
    {[-0.15, 0.15].map((dx) => (
      <mesh key={dx} position={[dx, 1.58, 0.34]}>
        <ringGeometry args={[0.1, 0.135, 20]} />
        <meshBasicMaterial color="#2c3e50" />
      </mesh>
    ))}
    <Box p={[0, 1.58, 0.34]} s={[0.12, 0.035, 0.03]} color="#2c3e50" />
  </group>
);

// Bintang benturan/pusing berputar di titik tabrakan atau kepala hero.
const Burst = ({ p, t, s = 1 }: any) => (
  <group position={p} rotation={[0, 0, t * 2.4]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <Box key={i} p={[0, 0, 0]} s={[0.15, 1.0, 0.1]} color="#ffd93b" emissive="#ffb400" rz={i * Math.PI / 4} />
    ))}
    <Ball p={[0, 0, 0.05]} r={0.19} color="#ff8c42" emissive="#ff7b2e" />
  </group>
);

// Balon kata: ekor kerucut miring ke arah pembicara (tail).
const Speech = ({ p, text, t, i = 0, w = 1.05, s = 1, fg = '#b3392e', tail = 0 }: any) => (
  <group position={[p[0], p[1] + Math.sin(t * 3 + i * 2) * 0.05, p[2]]} scale={[s, s, s]}>
    <Ball p={[0, 0, 0]} r={0.52} color="#ffffff" sy={0.72} sz={0.42} />
    <Cone p={[tail, -0.44, 0]} r={0.14} h={0.34} color="#ffffff" rx={Math.PI} rz={tail * 1.1} />
    <TextSign p={[0, 0.02, 0.3]} lines={[text]} w={w} bg="#ffffff" fg={fg} post={false} />
  </group>
);

// Cincin gelombang suara bentuk BUSUR di sisi kanan mulut hero:
// tidak pernah melintasi wajah (cacat QC 24 Des).
const SoundRings = ({ p, t, big = 1 }: any) => (
  <group position={p}>
    {[0, 1, 2].map((i) => {
      const k = ((t * 0.85 + i / 3) % 1);
      const r = (0.24 + k * 0.78) * big;
      return (
        <mesh key={i} position={[0, 0, 0.05 * i]}>
          <ringGeometry args={[r - 0.06 * big, r, 32, 1, -1.15, 2.3]} />
          <meshBasicMaterial color="#ffd93b" transparent opacity={0.9 * (1 - k)} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);

// Gerobak labu: roda BESAR dua sisi + as roda + bayangan kontak,
// gagang pendek terangkat (bukan kaki meja — cacat QC beat 11).
const PumpkinCart = ({ p, t, roll = 0, rope = false }: any) => (
  <group position={p}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} scale={[1.15, 0.85, 1]} renderOrder={2}>
      <circleGeometry args={[1.05, 24]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
    </mesh>
    <Ball p={[0, 1.32, 0]} r={0.92} color="#f57c00" sy={0.88} />
    {[0, Math.PI / 4, -Math.PI / 4, Math.PI / 2].map((a, i) => (
      <mesh key={i} position={[0, 1.32, 0]} rotation={[0, a, 0]} scale={[1, 0.88, 1]}>
        <torusGeometry args={[0.9, 0.045, 8, 36]} />
        <meshStandardMaterial color="#d96a00" roughness={0.85} />
      </mesh>
    ))}
    <Cyl p={[0.08, 2.22, 0]} r={0.11} h={0.34} color="#388e3c" rz={-0.25} />
    <Ball p={[-0.38, 1.76, 0.72]} r={0.2} color="#ffb74d" sy={0.7} />
    <Box p={[0, 0.66, 0]} s={[1.95, 0.16, 1.5]} color="#8a5a33" />
    <Cyl p={[0, 0.52, 0]} r={0.06} h={2.0} color="#4e342e" rz={Math.PI / 2} />
    {[-0.85, 0.85].map((dx) => [-0.62, 0.62].map((dz) => (
      <Box key={`${dx}-${dz}`} p={[dx, 0.92, dz]} s={[0.12, 0.55, 0.12]} color="#6b4a2b" />
    )))}
    {[-0.98, 0.98].map((dx) => (
      <group key={dx} position={[dx, 0.52, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.46, 0.085, 10, 28]} />
          <meshStandardMaterial color="#4e342e" roughness={0.85} />
        </mesh>
        <group rotation={[roll, 0, 0]}>
          <Box p={[0, 0, 0]} s={[0.08, 0.92, 0.08]} color="#c98a4b" />
          <Box p={[0, 0, 0]} s={[0.08, 0.08, 0.92]} color="#c98a4b" />
        </group>
        <Ball p={[0, 0, 0]} r={0.16} color="#f7c948" />
      </group>
    ))}
    <Box p={[-0.55, 0.58, 1.02]} s={[0.1, 0.1, 0.7]} color="#6b4a2b" rx={0.18} />
    <Box p={[0.55, 0.58, 1.02]} s={[0.1, 0.1, 0.7]} color="#6b4a2b" rx={0.18} />
    {rope && <>
      <Box p={[-0.5, 0.9, -1.0]} s={[0.09, 0.09, 0.85]} color="#e74c3c"
        ry={0.5 + Math.sin(t * 6) * 0.3} />
      <Box p={[0.45, 0.75, -0.95]} s={[0.09, 0.09, 0.7]} color="#e74c3c"
        ry={-0.7 + Math.cos(t * 5) * 0.3} />
    </>}
  </group>
);

const HayBales = ({ p }: any) => (
  <group position={p}>
    {[[-0.52, 0.4, 0], [0.52, 0.4, 0], [0, 1.12, -0.1]].map(([dx, dy, dz], i) => (
      <group key={i} position={[dx, dy, dz]}>
        <Cyl p={[0, 0, 0]} r={0.4} h={0.82} color="#f2c94c" rz={Math.PI / 2} />
        {[-0.26, 0, 0.26].map((ox) => (
          <mesh key={ox} position={[ox, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.4, 0.035, 8, 24]} />
            <meshStandardMaterial color="#d9a62e" roughness={0.9} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// REVISI QC 24 Des: balon hero diperkecil (s 0,8-1,02; lebar efektif
// ~0,9-1,1 = tetap ~3x balon warga 0,32) dan diletakkan di sisi
// BERLAWANAN papan lokasi, lebih rendah dari papan. Posisi semua
// papan/balon divalidasi simulasi proyeksi kamera: bbox layar tidak
// terpotong dan tidak saling menimpa di kedua still pasangan.
const Whisper = ({ c, t, i = 0, text = '...', dx = 0.35, dy = 0 }: any) => c ? (
  <Speech p={[c.p[0] + dx, 2.2 + dy, c.p[2]]} text={text} t={t} i={i} w={0.62} s={0.52} fg="#5d6d9e" tail={-dx * 0.5} />
) : null;
const Shout = ({ c, t, text, s = 0.88, dx = 0.6, y = 2.35 }: any) => c ? (<>
  <Speech p={[c.p[0] + dx, y, c.p[2]]} text={text} t={t} i={9} w={1.05} s={s} fg="#c0392b" tail={-dx * 0.45} />
  <SoundRings p={[c.p[0] + 0.32, 1.5, c.p[2] + 0.45]} t={t} big={s * 0.9} />
</>) : null;

const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, Math.max(0, k));

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  switch (shot) {
    case 1: return (<>
      <TextSign p={[-0.8, 3.35, -3.0]} lines={['SEMUA WAJIB', 'BERBISIK!']} w={1.45} />
      <Flag p={[-1.75, 0, -2.3]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.55, 0, -2.3]} color="#3498db" t={t} i={1} />
      <Whisper c={byWho('sam')} t={t} i={0} dx={-0.75} />
      <Shout c={hero} t={t} text="HALO!" s={0.84} dx={0.76} y={2.26} />
    </>);
    case 2: { const dad = byWho('dad');
      const k = Math.min(1, Math.max(0, (t - 0.7) / 1.5));
      return (<>
      <TextSign p={[-1.1, 3.68, -3.2]} lines={['KOIN', 'HILANG!']} w={1.1} bg="#f7c948" fg="#7e5109" />
      {dad && <group position={[dad.p[0], 0, dad.p[2]]}>
        <Cyl p={[0, 1.92, 0]} r={0.36} h={0.3} color="#2471a3" />
        <Cyl p={[0, 1.78, 0.18]} r={0.42} h={0.07} color="#1a5276" />
        <Ball p={[0, 2.0, 0.34]} r={0.11} color="#ffd93b" emissive="#ffb400" />
        <Box p={[-0.62, 0.72, 0.3]} s={[0.5, 0.6, 0.34]} color="#8a5a33" />
        <Cyl p={[-0.62, 1.06, 0.3]} r={0.17} h={0.07} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2.6} />
      </group>}
      <Shout c={hero} t={t} text="MAAF!" s={0.8} dx={0.84} y={2.72} />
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
      <TextSign p={[0.7, 3.35, -3.1]} lines={['KANTOR', 'POS']} w={1.45} bg="#2471a3" fg="#ffffff" />
      <group position={[0.98, 0, 0.92]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.58, 0]} s={[0.6, 0.98, 0.48]} color="#c0392b" />
        <Box p={[0, 1.14, 0]} s={[0.7, 0.16, 0.56]} color="#96281b" />
        <Box p={[0, 0.92, 0.29]} s={[0.5, 0.09, 0.04]} color="#20202c" />
      </group>
      {dad && <group position={[dad.p[0] + 0.62, 0.78 + Math.abs(Math.sin(dad.phase * Math.PI)) * 0.05, dad.p[2] + 0.18]}
        rotation={[0, 0, Math.sin(dad.phase * Math.PI) * 0.12]}>
        <Box p={[-0.34, 0.52, 0.05]} s={[0.09, 1.05, 0.05]} color="#6b4a2b" rz={0.62} />
        <Box p={[0, 0.36, 0]} s={[0.4, 0.07, 0.07]} color="#6b4a2b" />
        <Box p={[-0.18, 0.28, 0]} s={[0.07, 0.18, 0.07]} color="#6b4a2b" />
        <Box p={[0.18, 0.28, 0]} s={[0.07, 0.18, 0.07]} color="#6b4a2b" />
        <Box p={[0, 0, 0]} s={[0.62, 0.55, 0.3]} color="#8a5a33" />
        <Box p={[-0.12, 0.36, 0]} s={[0.44, 0.3, 0.04]} color="#ffffff" rz={-0.22} />
        <Box p={[0.16, 0.38, 0.03]} s={[0.44, 0.3, 0.04]} color="#fff3d6" rz={0.2} />
        <Ball p={[0.16, 0.44, 0.06]} r={0.06} color="#e74c3c" />
      </group>}
      <Whisper c={dad} t={t} i={0} dx={0.35} />
      {dad && <Box p={[lerp(dad.p[0] + 0.62, 0.98, k), 1.15 + Math.sin(k * Math.PI) * 0.5,
        lerp(dad.p[2] + 0.2, 1.05, k)]} s={[0.46, 0.32, 0.04]} color="#ffffff" rz={Math.sin(t * 6) * 0.3} />}
    </>); }
    case 4: { const bz = Math.max(-2.8, -0.6 - 0.62 * t); return (<>
      <TextSign p={[-0.95, 3.4, -3.6]} lines={['TIM BISIK', 'TETAP GOL!']} w={1.4} bg="#1e8449" fg="#ffffff" />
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
      <Box p={[0, 0.05, 0.9]} s={[3.4, 0.025, 0.13]} color="#ffffff" opacity={0.9} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.055, -0.9]}>
        <ringGeometry args={[0.85, 0.98, 36]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
      </mesh>
      {/* bola berhenti DI DALAM gawang (tidak hilang, cacat QC) */}
      <group position={[-0.45, 0.3, bz]} rotation={[Math.min(2.2, 0.62 * t) / 0.3, 0, 0]}>
        <Ball p={[0, 0, 0]} r={0.3} color="#ffffff" />
        {[[0.16, 0.16], [-0.18, 0.1], [0, -0.2]].map(([dx, dy], i) => (
          <Ball key={i} p={[dx, dy, 0.24]} r={0.09} color="#20202c" />
        ))}
      </group>
      {t > 3.2 && <Burst p={[-0.45, 1.5, -2.7]} t={t} s={1.0} />}
      <Whisper c={byWho('maya')} t={t} i={1} text="...gol..." dx={0.4} />
      <Flag p={[-1.7, 0, -2.6]} color="#1e8449" t={t} i={2} />
      <Flag p={[1.65, 0, -2.6]} color="#f7c948" t={t} i={3} />
    </>); }
    case 5: { const mom = byWho('mom'); return (<>
      <TextSign p={[0.8, 3.55, -3.3]} lines={['PASAR', 'PAGI']} w={1.35} bg="#b5651d" fg="#ffffff" />
      {/* lapak sayur tempat nenek menawar (terbaca, cacat QC) */}
      <group position={[-1.5, 0, -2.95]} rotation={[0, 0.35, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.7, 1.1, 0.95]} color="#a9713f" />
        {[-0.78, 0.78].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[2.05, 0.14, 1.4]} color="#e67e22" />
        {[-0.55, -0.18, 0.18, 0.55].map((dx, i) => (
          <Ball key={i} p={[dx, 1.24, 0.28]} r={0.21}
            color={['#27ae60', '#e74c3c', '#f39c12', '#2ecc71'][i]} />
        ))}
        <Box p={[0.62, 0.28, 0.72]} s={[0.62, 0.56, 0.62]} color="#8a5a33" />
        {[-0.14, 0.14].map((dx, i) => (
          <Ball key={i} p={[0.62 + dx, 0.68, 0.72]} r={0.16} color={i ? '#e74c3c' : '#27ae60'} />
        ))}
      </group>
      {mom && <>
        <Elderly p={[mom.p[0], 0, mom.p[2]]} bun />
        <Box p={[mom.p[0] + 0.66, 0.58, mom.p[2] + 0.3]} s={[0.09, 1.24, 0.09]} color="#6b4a2b"
          rz={0.1 + Math.sin(mom.phase * Math.PI) * 0.08} />
        <Ball p={[mom.p[0] + 0.6, 1.2, mom.p[2] + 0.3]} r={0.13} color="#f2c094" />
        <group position={[mom.p[0] - 0.62, 0.7 + Math.abs(Math.sin(mom.phase * Math.PI)) * 0.05, mom.p[2] + 0.22]}>
          <Box p={[0, 0.42, 0]} s={[0.44, 0.07, 0.07]} color="#6b4a2b" />
          <Box p={[-0.2, 0.32, 0]} s={[0.07, 0.24, 0.07]} color="#6b4a2b" />
          <Box p={[0.2, 0.32, 0]} s={[0.07, 0.24, 0.07]} color="#6b4a2b" />
          <Ball p={[0.24, 0.46, 0]} r={0.12} color="#f2c094" />
          <Box p={[0, 0, 0]} s={[0.58, 0.44, 0.44]} color="#a9713f" />
          {[-0.16, 0.05, 0.2].map((dx, i) => (
            <Ball key={i} p={[dx, 0.3, 0.05]} r={0.15} color={['#e74c3c', '#f39c12', '#27ae60'][i]} />
          ))}
        </group>
      </>}
      <Whisper c={mom} t={t} i={0} text="...murah..." dx={0.35} />
    </>); }
    case 6: return (<>
      <TextSign p={[-0.35, 3.5, -3.0]} lines={['ATURAN: JANGAN', 'BERTERIAK!']} w={1.9} />
      <group position={[0.98, 3.02, -2.5]} scale={[0.62, 0.62, 0.62]}>
        <Cone p={[-0.05, 0, 0]} r={0.3} h={0.55} color="#e67e22" rz={Math.PI / 2} />
        <Cyl p={[0.32, 0, 0]} r={0.09} h={0.22} color="#96281b" rz={Math.PI / 2} />
        <mesh position={[0, 0, 0.18]}><ringGeometry args={[0.42, 0.54, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 0, 0.2]} s={[1.0, 0.15, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Whisper c={byWho('leo')} t={t} i={0} dx={-0.35} />
      <Whisper c={byWho('sam')} t={t} i={1} dx={-0.35} />
      <Flag p={[-1.8, 0, -2.1]} color="#5d6d9e" t={t} i={4} />
    </>);
    case 7: return (<>
      <TextSign p={[-0.85, 3.4, -3.6]} lines={['BISIKKU', 'KERAS…']} w={1.3} bg="#5d6d9e" fg="#ffffff" />
      <Shout c={hero} t={t} text="halo..." s={0.88} dx={0.6} y={2.34} />
      {['leo', 'maya'].map((w, i) => { const c = byWho(w); return c ? (
        <group key={w}>
          <Ball p={[c.p[0] - 0.42, 1.62, c.p[2] + 0.12]} r={0.14} color="#f2c094" />
          <Ball p={[c.p[0] + 0.42, 1.62, c.p[2] + 0.12]} r={0.14} color="#f2c094" />
          <Burst p={[c.p[0], 2.12, c.p[2]]} t={t + i} s={0.45} />
        </group>) : null; })}
    </>);
    case 8: return (<>
      <group position={[0, 0, -3.5]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[1.6, 3.25, 0.32]} r={0.42} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <Box p={[1.6, 3.38, 0.38]} s={[0.07, 0.3, 0.04]} color="#20202c" />
        <Box p={[1.72, 3.25, 0.38]} s={[0.26, 0.07, 0.04]} color="#20202c" />
      </group>
      <TextSign p={[-0.55, 3.35, -3.12]} lines={['SEKOLAH']} w={1.85} bg="#2471a3" fg="#ffffff" post={false} />
      <Whisper c={byWho('leo')} t={t} i={0} text="ha ha..." dx={-0.3} />
      <Shout c={hero} t={t} text="KENAPA?" s={0.9} dx={0.6} y={2.45} />
    </>);
    case 9: { const dad = byWho('dad'); return (<>
      <Ball p={[0.92, 3.02, -4.4]} r={0.5} color="#ff8c42" emissive="#ff7b2e" />
      {dad && <>
        <Elderly p={[dad.p[0], 0, dad.p[2]]} />
        {/* janggut di dagu, mulut bebas (cacat QC) */}
        <Ball p={[dad.p[0], 1.16, dad.p[2] + 0.27]} r={0.15} color="#f2f2f2" sy={0.85} sz={0.5} />
        <Box p={[dad.p[0] - 0.66, 0.58, dad.p[2] + 0.3]} s={[0.09, 1.24, 0.09]} color="#6b4a2b" rz={-0.08} />
        <Ball p={[dad.p[0] - 0.61, 1.2, dad.p[2] + 0.3]} r={0.13} color="#8d5524" />
      </>}
      <Whisper c={dad} t={t} i={0} text="dengar..." dx={0.3} />
      {hero && <SoundRings p={[hero.p[0] + 0.32, 1.5, hero.p[2] + 0.45]} t={t} big={0.5} />}
    </>); }
    case 10: { const k = Math.min(1, t / 3.4); return (<>
      <TextSign p={[-0.9, 3.6, -3.55]} lines={['HARI', 'PASAR']} w={1.4} bg="#b5651d" fg="#ffffff" />
      <PumpkinCart p={[0.7, 0, lerp(-3.15, -2.25, k)]} t={t} roll={k * 0.9 / 0.52} rope />
      <group position={[1.68, 0, -3.3]}>
        <Box p={[0, 1.1, 0]} s={[0.16, 2.2, 0.16]} color="#6b4a2b" />
        <Box p={[-0.32, 2.05, 0.15]} s={[0.09, 0.9, 0.09]} color="#e74c3c" rz={0.7 + Math.sin(t * 6) * 0.25} />
      </group>
      <Whisper c={byWho('leo')} t={t} i={0} dx={0.35} />
      <Whisper c={byWho('maya')} t={t} i={1} dx={-0.35} />
      <Flag p={[-1.82, 0, -1.9]} color="#e67e22" t={t} i={5} />
    </>); }
    case 11: { const kk = Math.min(1, t / 3.67); const cz = -3.3 + 3.9 * Math.pow(kk, 1.7);
      const cx = -0.06 + 0.44 * Math.pow(kk, 1.7); return (<>
      <TextSign p={[-0.95, 3.65, -3.9]} lines={['PASAR', 'LABU']} w={1.3} bg="#b5651d" fg="#ffffff" />
      {/* gerobak meluncur nyata: z -3,3 -> +0,6 dan x -0,06 -> 0,38
          (perpindahan layar terbaca antar-still, revisi QC beat 11) */}
      <PumpkinCart p={[cx, 0, cz]} t={t} roll={(cz + 3.3) / 0.52} rope />
      {[-0.5, 0, 0.5].map((dy, i) => (
        <Box key={i} p={[cx + dy * 0.8, 1.3 + dy, cz - 1.45 - (i % 2) * 0.35]}
          s={[0.09, 0.09, 0.95]} color="#ffffff" opacity={0.7} />
      ))}
      <Whisper c={byWho('leo')} t={t} i={0} text="awas..." dx={0.35} />
    </>); }
    case 12: { const cz = lerp(-3.6, -2.7, Math.min(1, t / 3.6)); return (<>
      <TextSign p={[-0.8, 3.45, -3.7]} lines={['PASAR', 'LABU']} w={1.3} bg="#b5651d" fg="#ffffff" />
      <PumpkinCart p={[0.75, 0, cz]} t={t} roll={(cz + 3.6) / 0.52} rope />
      <Whisper c={byWho('leo')} t={t} i={0} text="awas..." dx={0.35} />
      <Whisper c={byWho('sam')} t={t} i={2} text="awas..." dx={-0.4} />
      {hero && <Speech p={[hero.p[0] + 0.55, 2.45, hero.p[2]]} text="?" t={t} i={3} w={0.55} s={0.75} fg="#c0392b" tail={-0.25} />}
    </>); }
    case 13: { const dad = byWho('dad'); return (<>
      <TextSign p={[-0.9, 3.65, -3.7]} lines={['POS', 'PETUGAS']} w={1.35} bg="#2471a3" fg="#ffffff" />
      {dad && <group position={[dad.p[0], 0, dad.p[2]]}>
        <Cyl p={[0, 1.92, 0]} r={0.36} h={0.3} color="#2471a3" />
        <Cyl p={[0, 1.78, 0.18]} r={0.42} h={0.07} color="#1a5276" />
        <Ball p={[0, 2.0, 0.34]} r={0.11} color="#ffd93b" emissive="#ffb400" />
        {/* peluit KECIL di mulut, wajah bebas (cacat QC) */}
        <Cone p={[0.24, 1.5, 0.4]} r={0.07} h={0.2} color="#f7c948" rz={-Math.PI / 2} />
        <Cyl p={[0.1, 1.5, 0.4]} r={0.035} h={0.16} color="#d9a62e" rz={Math.PI / 2} />
      </group>}
      <Whisper c={dad} t={t} i={0} text="priit..." dx={0.45} />
      {[-0.4, 0.15, 0.7].map((dy, i) => (
        <Box key={i} p={[0.75 + Math.sin(t * 5 + i * 2) * 0.3, 2.0 + dy, -2.2]}
          s={[1.15, 0.07, 0.06]} color="#ffffff" opacity={0.55} rz={(i % 2 ? -1 : 1) * 0.18} />
      ))}
      <Whisper c={byWho('leo')} t={t} i={1} text="awas..." dx={-0.15} dy={0.02} />
      <Whisper c={byWho('maya')} t={t} i={2} text="awas..." dx={-0.4} />
    </>); }
    case 14: { const nina = byWho('nina');
      const cz = lerp(-3.5, -2.4, Math.min(1, t / 3.6)); return (<>
      <group position={[0.1, 0, -3.1]}>
        {[-1.45, 1.45].map((x) => <Box key={x} p={[x, 1.95, 0]} s={[0.3, 3.9, 0.3]} color="#b5651d" />)}
        <Box p={[0, 3.85, 0]} s={[3.3, 0.34, 0.4]} color="#8a5a33" />
      </group>
      <TextSign p={[0.1, 3.65, -2.85]} lines={['PASAR']} w={1.45} bg="#b5651d" fg="#ffffff" post={false} />
      <PumpkinCart p={[0.18, 0, cz]} t={t} roll={(cz + 3.5) / 0.52} rope />
      <Whisper c={nina} t={t} i={0} text="..." dx={0.4} />
      <Whisper c={byWho('sam')} t={t} i={1} text="..." dx={0.35} />
      {hero && <Speech p={[hero.p[0] + 0.45, 2.35, hero.p[2]]} text="!" t={t} i={2} w={0.55} s={0.8} fg="#c0392b" tail={-0.2} />}
    </>); }
    case 15: { const cz = lerp(-3.3, -2.2, Math.min(1, t / 3.8)); return (<>
      <PumpkinCart p={[0.52, 0, cz]} t={t} roll={(cz + 3.3) / 0.52} rope />
      <Shout c={hero} t={t} text="awas..." s={0.88} dx={0.9} y={2.38} />
      <TextSign p={[-0.85, 3.55, -3.7]} lines={['PENYEBERANGAN']} w={1.75} bg="#46538a" fg="#ffffff" />
    </>); }
    case 16: { const kk = Math.min(1, t / 4.6); const cz = -3.2 + 2.45 * Math.pow(kk, 1.5); return (<>
      {/* KLIMAKS: balon utuh dalam frame, mulut teriak terbuka,
          warga minggir menyamping setelah startAt (stage) */}
      {t >= 3.7 && <Shout c={hero} t={t} text={t > 4.35 ? 'MINGGIR!' : 'AWAS!!'} s={1.02} dx={0.55} y={2.65} />}
      {hero && t >= 3.7 && <group position={[hero.p[0] - 0.05, 1.08, hero.p[2] + 0.38]}>
        <Ball p={[0, 0, 0]} r={0.09} color="#7b241c" sy={1.15} sz={0.35} />
        <Box p={[0, 0.06, 0.03]} s={[0.13, 0.04, 0.03]} color="#ffffff" />
        <Ball p={[0, -0.055, 0.03]} r={0.05} color="#e57373" sy={0.7} sz={0.4} />
      </group>}
      <PumpkinCart p={[0.3, 0, cz]} t={t} roll={(cz + 3.2) / 0.52} rope />
      {[-0.5, 0.5].map((dy, i) => (
        <Box key={i} p={[0.3 + dy * 0.8, 1.3 + dy, cz - 1.45]}
          s={[0.09, 0.09, 0.95]} color="#ffffff" opacity={0.7} />
      ))}
      <Whisper c={byWho('leo')} t={t} i={0} text="!" dx={-0.35} />
    </>); }
    case 17: return (<>
      {/* gerobak menyentuh jerami di kanan, hero bebas di kiri */}
      <HayBales p={[0.72, 0, -0.7]} />
      <PumpkinCart p={[0.7, 0, -1.95]} t={t} roll={2.6 + Math.sin(t * 7) * 0.02} rope />
      <Burst p={[0.72, 2.05, -1.15]} t={t} s={0.7} />
      <Whisper c={byWho('leo')} t={t} i={0} text="...hore..." dx={0.35} />
      <Shout c={hero} t={t} text="AMAN!" s={0.9} dx={0.65} y={2.55} />
      <TextSign p={[-0.95, 3.65, -3.7]} lines={['SEMUA', 'SELAMAT!']} w={1.4} bg="#1e8449" fg="#ffffff" />
    </>);
    case 18: return (<>
      <TextSign p={[-0.95, 3.5, -3.35]} lines={['BERBISIK', 'KECUALI RAKA!']} w={1.3} bg="#fff3d6" fg="#1e8449" />
      <Flag p={[-1.75, 0, -2.2]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.65, 0, -2.2]} color="#f7c948" t={t} i={8} />
      <Shout c={hero} t={t} text="HORE!" s={0.83} dx={1.0} y={2.32} />
    </>);
    case 19: return (<>
      <TextSign p={[-0.95, 3.8, -2.7]} lines={['TIM', 'BISIK']} w={1.25} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.95, 3.8, -2.7]} lines={['TIM', 'TERIAK']} w={1.25} bg="#c0392b" fg="#ffe66d" />
      <Box p={[0, 1.55, -2.85]} s={[0.1, 3.1, 0.1]} color="#ffffff" opacity={0.65} />
      <Whisper c={byWho('leo')} t={t} i={0} dx={0.35} />
      <Whisper c={byWho('sam')} t={t} i={1} dx={0.35} />
      <Shout c={hero} t={t} text="AYO!" s={0.88} dx={0.55} y={2.38} />
    </>);
    default: return null;
  }
};
