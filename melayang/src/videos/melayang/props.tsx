// Prop RELEVAN per beat episode 04 "Semua Orang Melayang".
// Bahasa visual: warga melayang (stage hover + bayangan terpisah),
// hero menapak, kunci emas besar + celah batu + gerbang festival.
// TANPA balon kata, TANPA mulut overlay (veto ep03). Papan teks
// canvas menghadap kamera, utuh dalam frame. Primitif/TextSign
// sama pilot/ep03 (terbukti render).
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


// Kunci emas BESAR berkilau: cincin + batang + gigi, emissive.
const GoldKey = ({ p, rz = 0, s = 1, t = 0 }: any) => (
  <group position={p} rotation={[0, Math.sin(t * 2.2) * 0.18, rz]} scale={[s, s, s]}>
    <mesh position={[0, 0.34, 0]}>
      <torusGeometry args={[0.2, 0.075, 10, 28]} />
      <meshStandardMaterial color="#ffd93b" emissive="#ffb400" emissiveIntensity={0.9} roughness={0.35} />
    </mesh>
    <Box p={[0, -0.12, 0]} s={[0.13, 0.62, 0.09]} color="#f7c948" emissive="#d4a017" />
    <Box p={[0.14, -0.3, 0]} s={[0.17, 0.11, 0.09]} color="#f7c948" emissive="#d4a017" />
    <Box p={[0.12, -0.46, 0]} s={[0.13, 0.11, 0.09]} color="#f7c948" emissive="#d4a017" />
    {[[-0.34, 0.42], [0.36, 0.3], [0.3, -0.42]].map(([dx, dy], i) => (
      <group key={i} position={[dx, dy, 0.06]} rotation={[0, 0, t * 3 + i]}>
        <Box p={[0, 0, 0]} s={[0.05, 0.24, 0.03]} color="#fff3b0" emissive="#ffdf5e" />
        <Box p={[0, 0, 0]} s={[0.24, 0.05, 0.03]} color="#fff3b0" emissive="#ffdf5e" />
      </group>
    ))}
  </group>
);

// Celah batu sempit di alun-alun: dua batu miring + celah gelap
// di tengah; kunci di dalam celah terlihat sebagian berkilau.
export const CRACK: [number, number] = [0.55, -1.15];
const StoneCrack = ({ keyY = 0.3, t = 0, showKey = true }: any) => (
  <group position={[CRACK[0], 0, CRACK[1]]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} scale={[1.25, 0.8, 1]} renderOrder={2}>
      <circleGeometry args={[0.78, 24]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.28} depthWrite={false} />
    </mesh>
    <Box p={[-0.52, 0.34, 0]} s={[0.72, 0.72, 0.85]} color="#8d959e" rz={0.16} ry={0.12} />
    <Box p={[0.55, 0.3, -0.05]} s={[0.68, 0.64, 0.8]} color="#7a828c" rz={-0.14} ry={-0.1} />
    <Box p={[-0.1, 0.16, 0.28]} s={[0.42, 0.34, 0.5]} color="#9aa3ad" rz={0.3} />
    <Box p={[0.02, 0.3, 0.05]} s={[0.3, 0.62, 0.6]} color="#23232e" />
    {showKey && <GoldKey p={[0.02, keyY, 0.18]} rz={0.5} s={0.95} t={t} />}
  </group>
);

// Gerbang festival: dua tiang + lengkung + pintu jeruji.
// open=0 tertutup terkunci, open=1 pintu terbuka menyamping.
const FestivalGate = ({ open = 0, t = 0 }: any) => (
  <group position={[0, 0, -2.55]}>
    {[-1.65, 1.65].map((x) => (
      <group key={x} position={[x, 0, 0]}>
        <Box p={[0, 1.85, 0]} s={[0.42, 3.7, 0.42]} color="#a63d2f" />
        <Ball p={[0, 3.95, 0]} r={0.34} color="#f7c948" emissive="#d4a017" />
        <Box p={[0, 3.55, 0]} s={[0.6, 0.22, 0.6]} color="#c0392b" />
      </group>
    ))}
    <Box p={[0, 3.62, 0]} s={[3.75, 0.36, 0.4]} color="#8a5a33" />
    {[-1, 1].map((side) => (
      <group key={side} position={[side * 1.44, 0, 0]}
        rotation={[0, side * open * 1.15, 0]}>
        {Array.from({ length: 5 }, (_, i) => (
          <Box key={i} p={[-side * (0.18 + i * 0.3), 1.45, 0]}
            s={[0.09, 2.9, 0.09]} color="#46538a" />
        ))}
        {[0.45, 1.45, 2.45].map((y) => (
          <Box key={y} p={[-side * 0.72, y, 0]} s={[1.44, 0.11, 0.11]} color="#5d6d9e" />
        ))}
        <Ball p={[-side * 1.38, 1.45, 0.1]} r={0.11} color="#f7c948" emissive="#ffb400" />
      </group>
    ))}
    {open < 0.5 && <group position={[0, 1.45, 0.16]}>
      <Box p={[0, 0, 0]} s={[0.34, 0.42, 0.14]} color="#f7c948" emissive="#d4a017" />
      <mesh position={[0, 0.3, 0]}>
        <torusGeometry args={[0.15, 0.045, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#8d959e" roughness={0.5} />
      </mesh>
      <Ball p={[0, 0.02, 0.09]} r={0.06} color="#23232e" />
    </group>}
  </group>
);

// Lengan meraih: dari bahu cast ke titik target, tangan bola di ujung.
// Dipakai warga meraih celah (ujung BERHENTI jauh di atas kunci =
// jarak tak sampai terbaca) dan hero berlutut masuk celah.
const ReachArm = ({ from, to, skin = '#f2c094' }: any) => {
  const dx = to[0] - from[0], dy = to[1] - from[1], dz = to[2] - from[2];
  const len = Math.hypot(dx, dy, dz);
  const rz = Math.atan2(dy, dx) - Math.PI / 2;
  const ry = -Math.atan2(dz, Math.hypot(dx, dy));
  return (
    <group position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]}
      rotation={[0, ry, rz]}>
      <Box p={[0, 0, 0]} s={[0.17, len, 0.17]} color={skin} />
      <Ball p={[0, len / 2, 0]} r={0.14} color={skin} />
    </group>
  );
};

// Pusaran angin kecil di bawah kaki warga melayang (mengayuh udara).
const AirSwirls = ({ c, t }: any) => c && c.hover > 0 ? (<>
  {[-0.24, 0.24].map((dx, i) => (
    <mesh key={i} position={[c.p[0] + dx, Math.max(0.12, c.p[1] - 0.16), c.p[2] + 0.1]}
      rotation={[-Math.PI / 2, 0, t * 4 + i * 2]}>
      <ringGeometry args={[0.14, 0.21, 20, 1, 0, 4.2]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.75} depthWrite={false} />
    </mesh>
  ))}
</>) : null;

// Topi + kantong koin petugas (mengikuti hover dad).
const Officer = ({ c }: any) => c ? (
  <group position={[c.p[0], c.p[1], c.p[2]]}>
    <Cyl p={[0, 1.92, 0]} r={0.36} h={0.3} color="#2471a3" />
    <Cyl p={[0, 1.78, 0.18]} r={0.42} h={0.07} color="#1a5276" />
    <Ball p={[0, 2.0, 0.34]} r={0.11} color="#ffd93b" emissive="#ffb400" />
    <Box p={[-0.62, 0.72, 0.3]} s={[0.5, 0.6, 0.34]} color="#8a5a33" />
    <Cyl p={[-0.62, 1.06, 0.3]} r={0.17} h={0.07} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2.6} />
  </group>
) : null;

const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, Math.max(0, k));
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  const dad = byWho('dad');
  const swirls = live.filter((c: any) => c.who !== 'kid')
    .map((c: any, i: number) => <AirSwirls key={'sw' + c.who} c={c} t={t + i} />);
  switch (shot) {
    case 1: return (<>
      <TextSign p={[-0.8, 3.5, -3.0]} lines={['SEMUA WAJIB', 'MELAYANG!']} w={1.55} />
      <Flag p={[-1.8, 0, -2.3]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.6, 0, -2.3]} color="#3498db" t={t} i={1} />
      {swirls}
    </>);
    case 2: { const k = clamp01((t - 0.7) / 1.5); return (<>
      <TextSign p={[-1.1, 3.7, -3.2]} lines={['KOIN', 'HILANG!']} w={1.1} bg="#f7c948" fg="#7e5109" />
      <Officer c={dad} />
      {hero && dad && <group position={[
        lerp(hero.p[0] + 0.45, dad.p[0] - 0.62, k),
        lerp(1.15, dad.p[1] + 1.1, k) + Math.sin(k * Math.PI) * 0.5,
        lerp(hero.p[2] + 0.4, dad.p[2] + 0.35, k)]} rotation={[0, t * 4, 0]}>
        <Cyl p={[0, 0, 0]} r={0.3} h={0.08} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2} />
        <Cyl p={[0, 0, 0.05]} r={0.19} h={0.03} color="#f39c12" rx={Math.PI / 2} />
      </group>}
      {swirls}
    </>); }
    case 3: { const k = clamp01((t - 2.2) / 1.1); return (<>
      <TextSign p={[0.7, 3.5, -3.1]} lines={['KANTOR', 'POS']} w={1.45} bg="#2471a3" fg="#ffffff" />
      <group position={[0.98, 0, 0.92]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.58, 0]} s={[0.6, 0.98, 0.48]} color="#c0392b" />
        <Box p={[0, 1.14, 0]} s={[0.7, 0.16, 0.56]} color="#96281b" />
        <Box p={[0, 0.92, 0.29]} s={[0.5, 0.09, 0.04]} color="#20202c" />
      </group>
      {dad && <group position={[dad.p[0] + 0.62, dad.p[1] + 0.78, dad.p[2] + 0.18]}
        rotation={[0, 0, Math.sin(dad.phase * Math.PI) * 0.12]}>
        <Box p={[0, 0, 0]} s={[0.62, 0.55, 0.3]} color="#8a5a33" />
        <Box p={[-0.12, 0.36, 0]} s={[0.44, 0.3, 0.04]} color="#ffffff" rz={-0.22} />
        <Box p={[0.16, 0.38, 0.03]} s={[0.44, 0.3, 0.04]} color="#fff3d6" rz={0.2} />
        <Ball p={[0.16, 0.44, 0.06]} r={0.06} color="#e74c3c" />
      </group>}
      {dad && <Box p={[lerp(dad.p[0] + 0.62, 0.98, k),
        lerp(dad.p[1] + 1.15, 1.15, k) + Math.sin(k * Math.PI) * 0.45,
        lerp(dad.p[2] + 0.2, 1.05, k)]} s={[0.46, 0.32, 0.04]} color="#ffffff" rz={Math.sin(t * 6) * 0.3} />}
      {swirls}
    </>); }
    case 4: { const bz = Math.max(-2.8, -0.6 - 0.62 * t); return (<>
      <TextSign p={[-0.95, 3.55, -3.6]} lines={['TIM MELAYANG', 'TETAP GOL!']} w={1.5} bg="#1e8449" fg="#ffffff" />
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
      <group position={[-0.45, 0.3, bz]} rotation={[Math.min(2.2, 0.62 * t) / 0.3, 0, 0]}>
        <Ball p={[0, 0, 0]} r={0.3} color="#ffffff" />
        {[[0.16, 0.16], [-0.18, 0.1], [0, -0.2]].map(([dx, dy], i) => (
          <Ball key={i} p={[dx, dy, 0.24]} r={0.09} color="#20202c" />
        ))}
      </group>
      {t > 3.2 && <Burst p={[-0.45, 1.9, -2.7]} t={t} s={1.0} />}
      <Flag p={[-1.7, 0, -2.6]} color="#1e8449" t={t} i={2} />
      <Flag p={[1.65, 0, -2.6]} color="#f7c948" t={t} i={3} />
      {swirls}
    </>); }
    case 5: { const mom = byWho('mom'); return (<>
      <TextSign p={[0.8, 3.65, -3.3]} lines={['PASAR', 'PAGI']} w={1.35} bg="#b5651d" fg="#ffffff" />
      <group position={[-1.5, 0, -2.95]} rotation={[0, 0.35, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.7, 1.1, 0.95]} color="#a9713f" />
        {[-0.78, 0.78].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[2.05, 0.14, 1.4]} color="#e67e22" />
        {[-0.55, -0.18, 0.18, 0.55].map((dx, i) => (
          <Ball key={i} p={[dx, 1.24, 0.28]} r={0.21}
            color={['#27ae60', '#e74c3c', '#f39c12', '#2ecc71'][i]} />
        ))}
      </group>
      {mom && <>
        <Elderly p={[mom.p[0], mom.p[1], mom.p[2]]} bun />
        {/* tongkat nenek menggantung, ujung jauh di atas tanah */}
        <Box p={[mom.p[0] + 0.66, mom.p[1] + 0.72, mom.p[2] + 0.3]} s={[0.09, 1.05, 0.09]} color="#6b4a2b"
          rz={0.1 + Math.sin(mom.phase * Math.PI) * 0.08} />
        <Ball p={[mom.p[0] + 0.6, mom.p[1] + 1.28, mom.p[2] + 0.3]} r={0.13} color="#f2c094" />
        <group position={[mom.p[0] - 0.62, mom.p[1] + 0.7, mom.p[2] + 0.22]}>
          <Box p={[0, 0, 0]} s={[0.58, 0.44, 0.44]} color="#a9713f" />
          {[-0.16, 0.05, 0.2].map((dx, i) => (
            <Ball key={i} p={[dx, 0.3, 0.05]} r={0.15} color={['#e74c3c', '#f39c12', '#27ae60'][i]} />
          ))}
        </group>
      </>}
      {swirls}
    </>); }
    case 6: return (<>
      <TextSign p={[-0.3, 3.6, -3.0]} lines={['ATURAN: JANGAN', 'MENYENTUH TANAH!']} w={1.95} />
      {/* ikon larangan di atas jejak kaki di tanah */}
      <group position={[1.05, 0.75, -2.2]}>
        <mesh position={[0, 0, 0.1]}><ringGeometry args={[0.42, 0.54, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 0, 0.12]} s={[1.0, 0.15, 0.05]} color="#e74c3c" rz={-0.7} />
        <Box p={[0, -0.62, 0]} s={[0.34, 0.1, 0.62]} color="#46538a" />
      </group>
      <Flag p={[-1.8, 0, -2.1]} color="#5d6d9e" t={t} i={4} />
      {swirls}
    </>);
    case 7: return (<>
      <TextSign p={[-0.85, 3.55, -3.6]} lines={['AKU TAK BISA', 'MELAYANG…']} w={1.45} bg="#5d6d9e" fg="#ffffff" />
      {/* jejak kaki hero jelas menapak tanah */}
      {[0, 1, 2].map((i) => (
        <Box key={i} p={[(i % 2 ? 0.22 : -0.22), 0.05, 0.75 - i * 0.62]}
          s={[0.26, 0.03, 0.46]} color="#8a6a42" opacity={0.85} />
      ))}
      {swirls}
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
      <TextSign p={[-0.55, 3.45, -3.12]} lines={['SEKOLAH']} w={1.85} bg="#2471a3" fg="#ffffff" post={false} />
      {swirls}
    </>);
    case 9: return (<>
      <Ball p={[0.92, 3.1, -4.4]} r={0.5} color="#ff8c42" emissive="#ff7b2e" />
      {dad && <>
        <Elderly p={[dad.p[0], dad.p[1], dad.p[2]]} />
        <Ball p={[dad.p[0], dad.p[1] + 1.16, dad.p[2] + 0.27]} r={0.15} color="#f2f2f2" sy={0.85} sz={0.5} />
        <Box p={[dad.p[0] - 0.66, dad.p[1] + 0.66, dad.p[2] + 0.3]} s={[0.09, 1.1, 0.09]} color="#6b4a2b" rz={-0.08} />
        <Ball p={[dad.p[0] - 0.61, dad.p[1] + 1.24, dad.p[2] + 0.3]} r={0.13} color="#8d5524" />
      </>}
      {swirls}
    </>);
    case 10: return (<>
      <FestivalGate open={0} t={t} />
      <TextSign p={[0, 4.35, -2.55]} lines={['FESTIVAL!']} w={1.7} bg="#c0392b" fg="#ffe66d" post={false} />
      <Officer c={dad} />
      {/* kunci emas besar di tangan petugas melayang */}
      {dad && <GoldKey p={[dad.p[0] + 0.72, dad.p[1] + 1.55, dad.p[2] + 0.35]} rz={-0.25} s={1.25} t={t} />}
      <Flag p={[-1.85, 0, -1.7]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.85, 0, -1.7]} color="#f7c948" t={t} i={6} />
      {swirls}
    </>);
    case 11: { const k = clamp01((t - 0.9) / 1.6);
      const ky = lerp(2.1, 0.32, k * k);
      return (<>
      <FestivalGate open={0} t={t} />
      <TextSign p={[-0.95, 3.9, -3.3]} lines={['KUNCI', 'JATUH!']} w={1.25} bg="#f7c948" fg="#7e5109" />
      <Officer c={dad} />
      <StoneCrack showKey={false} t={t} />
      {/* kunci jatuh dari tangan petugas ke celah, mendarat di celah */}
      <GoldKey p={[lerp(1.27, CRACK[0] + 0.02, k), ky, lerp(-1.75, CRACK[1] + 0.18, k)]}
        rz={lerp(-0.25, 0.5, k)} s={1.1} t={t} />
      {k >= 1 && <Burst p={[CRACK[0], 0.75, CRACK[1] + 0.2]} t={t} s={0.65} />}
      {swirls}
    </>); }
    case 12: { const leo = byWho('leo'); const maya = byWho('maya'); return (<>
      <FestivalGate open={0} t={t} />
      <TextSign p={[-0.95, 3.9, -3.3]} lines={['TAK', 'SAMPAI!']} w={1.25} bg="#5d6d9e" fg="#ffffff" />
      <StoneCrack t={t} />
      {/* tangan warga meraih turun tapi BERHENTI +-0,65 di atas kunci */}
      {leo && <ReachArm from={[leo.p[0] + 0.42, leo.p[1] + 1.25, leo.p[2] + 0.15]}
        to={[CRACK[0] - 0.28, 1.02, CRACK[1] + 0.25]} />}
      {maya && <ReachArm from={[maya.p[0] - 0.42, maya.p[1] + 1.25, maya.p[2] + 0.15]}
        to={[CRACK[0] + 0.34, 1.08, CRACK[1] + 0.25]} skin="#c68642" />}
      {/* garis putus-putus jarak tangan -> kunci (tak sampai terbaca) */}
      {[0, 1, 2].map((i) => (
        <Box key={i} p={[CRACK[0] - 0.28, 0.88 - i * 0.17, CRACK[1] + 0.28]}
          s={[0.05, 0.1, 0.03]} color="#ffffff" opacity={0.8} />
      ))}
      {swirls}
    </>); }
    case 13: return (<>
      <FestivalGate open={0} t={t} />
      <TextSign p={[-0.95, 3.9, -3.3]} lines={['POS', 'PETUGAS']} w={1.35} bg="#2471a3" fg="#ffffff" />
      <Officer c={dad} />
      <StoneCrack t={t} />
      {dad && <ReachArm from={[dad.p[0] + 0.42, dad.p[1] + 1.25, dad.p[2] + 0.15]}
        to={[CRACK[0] + 0.3, 1.05, CRACK[1] + 0.25]} skin="#8d5524" />}
      {swirls}
    </>);
    case 14: return (<>
      <FestivalGate open={0} t={t} />
      <TextSign p={[0, 4.35, -2.55]} lines={['TERKUNCI!']} w={1.7} bg="#46538a" fg="#ffffff" post={false} />
      <StoneCrack t={t} />
      {swirls}
    </>);
    case 15: return (<>
      <FestivalGate open={0} t={t} />
      <StoneCrack t={t} />
      {/* bohlam ide di atas hero (bukan balon kata) */}
      {hero && <group position={[hero.p[0] + 0.45, 2.25 + Math.sin(t * 3) * 0.05, hero.p[2] + 0.2]}>
        <Ball p={[0, 0, 0]} r={0.21} color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, -0.26, 0]} s={[0.14, 0.14, 0.14]} color="#8d959e" />
      </group>}
      {swirls}
    </>);
    case 16: { const got = t >= 2.6; return (<>
      <FestivalGate open={0} t={t} />
      <StoneCrack showKey={!got} t={t} />
      {/* lutut hero kontak tanah di depan celah */}
      {hero && <>
        <Box p={[hero.p[0] - 0.24, 0.11, hero.p[2] + 0.52]} s={[0.3, 0.22, 0.34]} color="#2c3e70" />
        <Box p={[hero.p[0] + 0.26, 0.11, hero.p[2] + 0.46]} s={[0.3, 0.22, 0.34]} color="#2c3e70" />
        {/* tangan masuk celah: ujung di mulut celah, tidak menembus batu */}
        <ReachArm from={[hero.p[0] + 0.4, 0.95, hero.p[2] + 0.42]}
          to={got ? [CRACK[0] - 0.05, 0.85, CRACK[1] + 0.3]
                  : [CRACK[0] - 0.02, 0.42, CRACK[1] + 0.3]} />
      </>}
      {/* kunci baru terangkat SETELAH tangan masuk (gag tidak bocor) */}
      {got && <GoldKey p={[CRACK[0] - 0.05, 1.05, CRACK[1] + 0.32]} rz={0.3} s={1.15} t={t} />}
      {got && <Burst p={[CRACK[0], 1.35, CRACK[1] + 0.3]} t={t} s={0.7} />}
      {swirls}
    </>); }
    case 17: { const open = clamp01((t - 0.6) / 1.8); return (<>
      <FestivalGate open={open} t={t} />
      <TextSign p={[-0.95, 3.9, -3.3]} lines={['GERBANG', 'TERBUKA!']} w={1.45} bg="#1e8449" fg="#ffffff" />
      <StoneCrack showKey={false} t={t} />
      {/* kunci di tangan hero terangkat */}
      {hero && <GoldKey p={[hero.p[0] + 0.68, 1.95, hero.p[2] + 0.3]} rz={-0.3} s={1.2} t={t} />}
      {Array.from({ length: 26 }, (_, i) => (
        <Box key={i} p={[(i % 2 ? 1 : -1) * (1.6 + (i * 37 % 13) / 10),
          4.4 - ((t * 1.4 + i * 29) % 42) / 10, -2.4 + (i % 5) * 0.35]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
      {swirls}
    </>); }
    case 18: return (<>
      <TextSign p={[-0.85, 3.65, -3.35]} lines={['MELAYANG', 'KECUALI RAKA!']} w={1.55} bg="#fff3d6" fg="#1e8449" />
      <Flag p={[-1.8, 0, -2.2]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.7, 0, -2.2]} color="#f7c948" t={t} i={8} />
      {swirls}
    </>);
    case 19: return (<>
      <TextSign p={[-0.95, 3.95, -2.7]} lines={['TIM', 'MELAYANG']} w={1.35} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.95, 3.95, -2.7]} lines={['TIM', 'MENAPAK']} w={1.35} bg="#c0392b" fg="#ffe66d" />
      <Box p={[0, 1.55, -2.85]} s={[0.1, 3.1, 0.1]} color="#ffffff" opacity={0.65} />
      {swirls}
    </>);
    default: return null;
  }
};
