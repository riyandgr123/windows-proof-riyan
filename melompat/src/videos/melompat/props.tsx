// Prop RELEVAN per beat episode 05 "Semua Orang Wajib Melompat".
// Bahasa visual: warga melompat parabola (stage) + cincin debu
// titik tumpu, hero jalan pelan, lonceng emas + kolong panggung.
// TANPA balon kata, TANPA mulut overlay (veto ep03). Papan teks
// canvas menghadap kamera, utuh dalam frame. Primitif/TextSign
// sama pilot/ep03 (terbukti render).
import React, { useMemo } from 'react';
import { liftPose } from './stage';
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
    {/* rambut putih menempel di atas+sisi kepala, bukan piringan belakang */}
    <Ball p={[0, 1.93, -0.02]} r={0.3} color="#f2f2f2" sy={0.5} sz={0.95} />
    {[-0.31, 0.31].map((dx) => (
      <Ball key={dx} p={[dx, 1.7, 0.02]} r={0.13} color="#f2f2f2" sy={1.15} />
    ))}
    {bun && <Ball p={[0, 2.0, -0.24]} r={0.16} color="#e8e8e8" />}
    {/* kacamata kecil pas di mata (QC: cincin raksasa meleset) */}
    {[-0.13, 0.13].map((dx) => (
      <mesh key={dx} position={[dx, 1.63, 0.37]}>
        <ringGeometry args={[0.072, 0.102, 20]} />
        <meshBasicMaterial color="#2c3e50" />
      </mesh>
    ))}
    <Box p={[0, 1.65, 0.37]} s={[0.1, 0.03, 0.03]} color="#2c3e50" />
    {[-0.3, 0.3].map((dx) => (
      <Box key={dx} p={[dx, 1.68, 0.2]} s={[0.035, 0.035, 0.34]} color="#2c3e50" />
    ))}
  </group>
);

// Bintang benturan/pusing berputar di titik tabrakan atau kepala hero.
const Burst = ({ p, t, s = 1 }: any) => (
  <group position={p} rotation={[0, 0, t * 2.4]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <Box key={i} p={[0, 0, 0]} s={[0.12, 0.72, 0.08]} color="#ffd93b" emissive="#ffb400" rz={i * Math.PI / 4} />
    ))}
    <Ball p={[0, 0, 0.05]} r={0.15} color="#ff8c42" emissive="#ff7b2e" />
  </group>
);


// Lonceng emas BESAR berkilau: cincin gantung + badan kerucut +
// bibir bawah + bandul, emissive. Terbaca utuh dari jauh.
const GoldBell = ({ p, rz = 0, s = 1, t = 0, sparkle = true }: any) => (
  <group position={p} rotation={[0, Math.sin(t * 2.2) * 0.18, rz]} scale={[s, s, s]}>
    <mesh position={[0, 0.52, 0]}>
      <torusGeometry args={[0.16, 0.06, 10, 28]} />
      <meshStandardMaterial color="#ffd93b" emissive="#ffb400" emissiveIntensity={0.9} roughness={0.35} />
    </mesh>
    <Cyl p={[0, 0.36, 0]} r={0.14} h={0.16} color="#f7c948" emissive="#d4a017" />
    <Cone p={[0, 0.02, 0]} r={0.42} h={0.62} color="#ffd93b" />
    <Cyl p={[0, -0.3, 0]} r={0.46} h={0.13} color="#f7c948" emissive="#d4a017" />
    <Ball p={[0, -0.36, 0]} r={0.13} color="#ff8c42" emissive="#ff7b2e" />
    {sparkle && [[-0.48, 0.34], [0.5, 0.22], [0.46, -0.32]].map(([dx, dy], i) => (
      <group key={i} position={[dx, dy, 0.06]} rotation={[0, 0, t * 3 + i]}>
        <Box p={[0, 0, 0]} s={[0.04, 0.16, 0.03]} color="#fff3b0" emissive="#ffdf5e" />
        <Box p={[0, 0, 0]} s={[0.16, 0.04, 0.03]} color="#fff3b0" emissive="#ffdf5e" />
      </group>
    ))}
  </group>
);

// Panggung festival RENDAH: dek kayu y=1,52, kolong gelap tinggi
// 1,38 di bawahnya. Pelompat mentok atap kolong; hero menunduk
// jalan pelan bisa masuk. Lonceng di dalam kolong terlihat.
export const DECK_Y = 1.52;
export const BELL_UNDER: [number, number, number] = [0.3, 0.42, -2.35];
const StageDeck = ({ t = 0, showBell = true }: any) => (
  <group position={[0, 0, -2.2]}>
    {/* kolong BERONGGA terang: dinding belakang+samping, lantai kayu,
        lampu gantung + cahaya hangat agar hero/lonceng terbaca utuh */}
    <Box p={[0, 0.7, -0.98]} s={[3.9, 1.4, 0.15]} color="#4a3a5e" />
    {[-1.82, 1.82].map((x) => (
      <Box key={'w' + x} p={[x, 0.7, -0.25]} s={[0.16, 1.4, 1.55]} color="#5d4632" />
    ))}
    <Box p={[0, 0.03, -0.25]} s={[3.65, 0.06, 1.6]} color="#9a7448" />
    <Box p={[0, 1.33, 0.52]} s={[3.9, 0.15, 0.2]} color="#5d4037" />
    <pointLight position={[0, 1.05, 0.35]} intensity={7} distance={4.5} decay={1.7} color="#ffd9a0" />
    {[-1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5].map((x, i) => (
      <Ball key={'sl' + i} p={[x, 1.22 - Math.abs(x) * 0.04, 0.45]} r={0.065}
        color={['#ffd93b', '#ff6b9d', '#4ecdc4'][i % 3]} emissive={['#ffb400', '#ff4d7e', '#2ec4b6'][i % 3]} />
    ))}
    {/* kaki panggung */}
    {[-1.65, 1.65].map((x) => (
      <Box key={x} p={[x, 0.76, 0.25]} s={[0.34, 1.52, 0.34]} color="#6b4a2b" />
    ))}
    {[-1.65, 1.65].map((x) => (
      <Box key={'b' + x} p={[x, 0.76, -0.75]} s={[0.34, 1.52, 0.34]} color="#5d4037" />
    ))}
    {/* dek + lis depan bergaris festival */}
    <Box p={[0, DECK_Y, -0.25]} s={[3.9, 0.24, 1.7]} color="#a9713f" />
    {Array.from({ length: 7 }, (_, i) => (
      <Box key={i} p={[-1.68 + i * 0.56, DECK_Y - 0.02, 0.62]} s={[0.56, 0.3, 0.08]}
        color={i % 2 ? '#f7c948' : '#e74c3c'} />
    ))}
    {/* tiang + balok atas + bunting panggung */}
    {[-1.85, 1.85].map((x) => (
      <Box key={'p' + x} p={[x, 2.6, -0.7]} s={[0.26, 2.4, 0.26]} color="#8a5a33" />
    ))}
    <Box p={[0, 3.85, -0.7]} s={[4.1, 0.3, 0.3]} color="#8a5a33" />
    {showBell && <GoldBell p={[BELL_UNDER[0], BELL_UNDER[1], BELL_UNDER[2] + 2.2]} s={0.95} t={t} sparkle />}
  </group>
);

// Posisi tangan ASLI kit (bahu +-0,48/1,32, lengan 0,78, flex rotasi
// bahu kit + pitch badan) — hanya untuk menaruh lonceng PERSIS di
// tangan karakter. TIDAK ada lengan prop/anggota ketiga.
export const handPos = (c: any, flex: number, pitch = 0, side = 1): [number, number, number] => {
  const hy = 1.32 - 0.78 * Math.cos(flex), hz = 0.78 * Math.sin(flex);
  return [c.p[0] + side * 0.48,
    c.p[1] + hy * Math.cos(pitch) - hz * Math.sin(pitch),
    c.p[2] + hy * Math.sin(pitch) + hz * Math.cos(pitch)];
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, Math.max(0, k));
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// Cincin debu titik tumpu di bawah pelompat: besar+terang saat
// mendarat (kontak), mengecil saat di puncak lompatan.
const DustRing = ({ c, t }: any) => c && c.hover > 0 ? (
  <mesh position={[c.p[0], (c.baseY ?? 0) + 0.05, c.p[2]]}
    rotation={[-Math.PI / 2, 0, t * 2]} renderOrder={2}>
    <ringGeometry args={[0.36 + (1 - Math.min(1, c.hopH / Math.max(0.01, c.hover))) * 0.16,
      0.44 + (1 - Math.min(1, c.hopH / Math.max(0.01, c.hover))) * 0.22, 24]} />
    <meshBasicMaterial color="#ffffff" transparent
      opacity={0.14 + 0.34 * (1 - Math.min(1, c.hopH / Math.max(0.01, c.hover)))}
      depthWrite={false} />
  </mesh>
) : null;

// Topi + kantong koin petugas (mengikuti lompatan dad).
const Officer = ({ c }: any) => c ? (
  <group position={[c.p[0], c.p[1], c.p[2]]} rotation={[(c.pitch ?? 0) + (c.lean ?? 0), 0, c.roll ?? 0]}>
    <group rotation={[0, c.ry ?? 0, 0]}>
      <Cyl p={[0, 1.92, 0]} r={0.36} h={0.3} color="#2471a3" />
      <Cyl p={[0, 1.78, 0.18]} r={0.42} h={0.07} color="#1a5276" />
      <Ball p={[0, 2.0, 0.34]} r={0.11} color="#ffd93b" emissive="#ffb400" />
      <Box p={[-0.58, 0.66, 0.28]} s={[0.42, 0.5, 0.3]} color="#8a5a33" />
      <Cyl p={[-0.58, 0.95, 0.28]} r={0.15} h={0.07} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2.6} />
    </group>
  </group>
) : null;

const Car = ({ p, color }: any) => (
  <group position={p}>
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

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  const dad = byWho('dad');
  const dust = live.filter((c: any) => c.who !== 'kid')
    .map((c: any, i: number) => <DustRing key={'du' + c.who} c={c} t={t + i} />);
  switch (shot) {
    case 1: return (<>
      <TextSign p={[-0.72, 3.15, -2.65]} lines={['SEMUA WAJIB', 'MELOMPAT!']} w={1.95} />
      <Flag p={[-1.85, 0, -2.3]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.7, 0, -2.3]} color="#3498db" t={t} i={1} />
      {dust}
    </>);
    case 2: { const k = clamp01((t - 0.7) / 1.5); return (<>
      <TextSign p={[-1.1, 3.45, -3.2]} lines={['KOIN', 'HILANG!']} w={1.1} bg="#f7c948" fg="#7e5109" />
      <Officer c={dad} />
      {hero && dad && <group position={[
        lerp(hero.p[0] + 0.45, dad.p[0] - 0.58, k),
        lerp(1.15, dad.p[1] + 1.0, k) + Math.sin(k * Math.PI) * 0.5,
        lerp(hero.p[2] + 0.4, dad.p[2] + 0.35, k)]} rotation={[0, t * 4, 0]}>
        <Cyl p={[0, 0, 0]} r={0.3} h={0.08} color="#ffd93b" emissive="#ffb400" rx={Math.PI / 2} />
        <Cyl p={[0, 0, 0.05]} r={0.19} h={0.03} color="#f39c12" rx={Math.PI / 2} />
      </group>}
      {dust}
    </>); }
    case 3: return (<>
      <TextSign p={[0.55, 3.3, -3.35]} lines={['ANTRE', 'ROTI']} w={1.35} bg="#b5651d" fg="#ffffff" />
      {/* kios roti di ujung antrean kiri */}
      <group position={[-1.55, 0, -3.15]} rotation={[0, 0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
      {dust}
    </>);
    case 4: { const leo = byWho('leo'); return (<>
      <TextSign p={[0.85, 3.3, -3.35]} lines={['TOKO', 'ROTI']} w={1.35} bg="#b5651d" fg="#ffffff" />
      {/* tukang roti: topi chef + celemek; nampan besar di depan dada
          dipegang dua tangan, roti menari kecil di atas nampan */}
      {leo && <>
        <group position={[leo.p[0], leo.p[1], leo.p[2]]}>
          <Cyl p={[0, 2.02, 0]} r={0.3} h={0.24} color="#ffffff" />
          <Ball p={[0, 2.2, 0]} r={0.34} color="#ffffff" sy={0.72} />
          <Box p={[0, 0.82, 0.34]} s={[0.64, 0.8, 0.08]} color="#fff8e7" />
        </group>
        <group position={[leo.p[0], leo.p[1] + 1.08, leo.p[2] + 0.58]}
          rotation={[Math.sin(t * 7) * 0.05, 0, Math.sin(t * 5.3) * 0.06]}>
          <Box p={[0, 0, 0]} s={[1.18, 0.08, 0.68]} color="#8d959e" />
          {[-0.36, 0, 0.36].map((dx, i) => (
            <Ball key={i} p={[dx, 0.17 + Math.abs(Math.sin(t * 6 + i * 2.1)) * 0.07, 0]}
              r={0.2} color="#e8a856" sy={0.78} />
          ))}
        </group>
      </>}
      {dust}
    </>); }
    case 5: { const mom = byWho('mom'); return (<>
      <TextSign p={[0.85, 3.35, -3.35]} lines={['PASAR', 'PAGI']} w={1.35} bg="#b5651d" fg="#ffffff" />
      {mom && <>
        <Elderly p={[mom.p[0], mom.p[1], mom.p[2]]} bun />
        {/* tongkat pogo DINAiki nenek: peg di bawah telapak kaki,
            setang di tangan, pegas+ujung di bawah peg; seluruh pogo
            ikut melompat, ujung menyentuh tanah saat mendarat */}
        <group position={[mom.p[0], mom.p[1], mom.p[2] + 0.14]}>
          <Box p={[0, 0.42, 0]} s={[0.09, 1.75, 0.09]} color="#c0392b" />
          <Box p={[0, -0.06, 0]} s={[0.85, 0.08, 0.34]} color="#2c3e50" />
          {[-0.24, 0.24].map((dx) => (
            <Box key={dx} p={[dx, -0.01, 0]} s={[0.36, 0.05, 0.44]} color="#46538a" />
          ))}
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, -0.2 - i * 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.15, 0.04, 8, 20]} />
              <meshStandardMaterial color="#8d959e" roughness={0.5} />
            </mesh>
          ))}
          <Box p={[0, -0.62, 0]} s={[0.34, 0.1, 0.34]} color="#2c3e50" />
          <Box p={[0, 1.02, 0.28]} s={[0.08, 0.08, 0.62]} color="#c0392b" />
          <Cyl p={[0, 1.04, 0.56]} r={0.05} h={1.06} color="#7e2418" rz={Math.PI / 2} />
          {[-0.48, 0.48].map((dx) => (
            <Ball key={'g' + dx} p={[dx, 1.04, 0.56]} r={0.1} color="#f2c094" />
          ))}
        </group>
      </>}
      {dust}
    </>); }
    case 6: return (<>
      <TextSign p={[-1.0, 3.4, -3.25]} lines={['LALU', 'LINTAS']} w={1.35} bg="#2471a3" fg="#ffffff" />
      <Officer c={dad} />
      {/* kendaraan berhenti diatur polisi melompat */}
      <Car p={[-1.62, 0, -3.55]} color="#e74c3c" />
      <Car p={[1.62, 0, -3.55]} color="#3498db" />
      <Car p={[0.15, 0, -4.9]} color="#f7c948" />
      {/* rambu berhenti menghadap kamera di tangan polisi */}
      {dad && <group position={[dad.p[0] - 0.72, dad.p[1] + 1.35, dad.p[2] + 0.35]}>
        <Cyl p={[0, -0.42, 0]} r={0.045} h={0.85} color="#6b4a2b" />
        <Cyl p={[0, 0.14, 0]} r={0.34} h={0.06} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 0.14, 0.05]} s={[0.44, 0.13, 0.03]} color="#ffffff" />
      </group>}
      {dust}
    </>);
    case 7: return (<>
      <TextSign p={[-0.3, 2.95, -3.0]} lines={['ATURAN: JANGAN', 'BERJALAN BIASA!']} w={1.9} />
      {/* ikon larangan di atas jejak kaki berjalan */}
      <group position={[1.32, 0, -2.7]}>
        <Box p={[0, 0.5, 0]} s={[0.1, 1.0, 0.1]} color="#6b4a2b" />
        <mesh position={[0, 1.18, 0.06]}><ringGeometry args={[0.34, 0.45, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 1.18, 0.08]} s={[0.82, 0.13, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Flag p={[-1.85, 0, -2.1]} color="#5d6d9e" t={t} i={4} />
      {dust}
    </>);
    case 8: return (<>
      <TextSign p={[-0.85, 3.35, -3.6]} lines={['AKU TAK BISA', 'MELOMPAT…']} w={1.5} bg="#5d6d9e" fg="#ffffff" />
      {/* jejak kaki hero jelas berjalan pelan di tanah */}
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} p={[(i % 2 ? 0.2 : -0.2), 0.045, -1.15 - i * 0.5]}
          s={[0.22, 0.025, 0.4]} color="#8a6a42" opacity={0.6} />
      ))}
      {dust}
    </>);
    case 9: return (<>
      <group position={[0, 0, -3.6]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[1.32, 3.25, 0.32]} r={0.42} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <Box p={[1.32, 3.38, 0.38]} s={[0.07, 0.3, 0.04]} color="#20202c" />
        <Box p={[1.44, 3.25, 0.38]} s={[0.26, 0.07, 0.04]} color="#20202c" />
      </group>
      <TextSign p={[-0.55, 3.45, -3.22]} lines={['SEKOLAH']} w={1.85} bg="#2471a3" fg="#ffffff" post={false} />
      {dust}
    </>);
    case 10: { const mom = byWho('mom'); return (<>
      <TextSign p={[-0.85, 3.1, -3.15]} lines={['YANG PELAN', 'JUGA SAMPAI']} w={1.7} bg="#fff3d6" fg="#1e8449" />
      {mom && <>
        {/* sanggul ibu menempel kepala */}
        <Ball p={[mom.p[0], mom.p[1] + 1.94, mom.p[2] - 0.22]} r={0.16} color="#3e2723" />
      </>}
      {dust}
    </>); }
    case 11: return (<>
      <StageDeck t={t} showBell={false} />
      <TextSign p={[0, 3.85, -2.75]} lines={['FESTIVAL!']} w={1.6} bg="#c0392b" fg="#ffe66d" post={false} />
      <Officer c={dad} />
      {/* lonceng emas tergantung di ring pada tangan petugas melompat */}
      {dad && (() => { const h = handPos(dad, 2.0); return <GoldBell p={[h[0] + 0.02, h[1] - 0.44, h[2] + 0.04]} rz={-0.12} s={0.85} t={t} />; })()}
      <Flag p={[-1.9, 0, -1.6]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.9, 0, -1.6]} color="#f7c948" t={t} i={6} />
      {dust}
    </>);
    case 12: { const k = clamp01((t - 0.8) / 1.9);
      // fase 1 jatuh memantul di tanah depan panggung, fase 2
      // menggelinding masuk mulut kolong sampai posisi BELL_UNDER
      const k1 = clamp01(k / 0.55), k2 = clamp01((k - 0.55) / 0.45);
      const bx = k < 0.55 ? lerp(1.42, 0.85, k1) : lerp(0.85, BELL_UNDER[0], k2);
      const by = k < 0.55
        ? lerp(1.55, 0.42, k1 * k1) + Math.abs(Math.sin(k1 * Math.PI * 2)) * 0.3 * (1 - k1)
        : 0.42;
      const bz = k < 0.55 ? lerp(-0.3, -1.1, k1) : lerp(-1.1, BELL_UNDER[2], k2);
      return (<>
      <StageDeck t={t} showBell={false} />
      <TextSign p={[0, 4.0, -2.75]} lines={['LONCENG', 'JATUH!']} w={1.4} bg="#f7c948" fg="#7e5109" post={false} />
      <Officer c={dad} />
      <GoldBell p={[bx, by, bz]} rz={k < 0.55 ? lerp(-0.12, 0.3, k1) : Math.sin(k2 * Math.PI * 3) * 0.18 * (1 - k2)}
        s={lerp(0.85, 0.95, k)} t={t} sparkle={k < 0.9} />
      {dust}
    </>); }
    case 13: { const leo = byWho('leo'); const maya = byWho('maya'); return (<>
      <StageDeck t={t} />
      <TextSign p={[0, 4.0, -2.75]} lines={['MENTOK', 'ATAPNYA!']} w={1.4} bg="#5d6d9e" fg="#ffffff" post={false} />
      {/* bintang benturan di balok atap kolong, di samping kepala */}
      {leo && leo.hopH > 0.16 && <Burst p={[leo.p[0] - 0.5, 1.52, -1.5]} t={t} s={0.5} />}
      {maya && maya.hopH > 0.16 && <Burst p={[maya.p[0] + 0.5, 1.52, -1.5]} t={t} s={0.5} />}
      {dust}
    </>); }
    case 14: return (<>
      <StageDeck t={t} />
      <TextSign p={[0, 4.0, -2.75]} lines={['TAK BISA', 'MASUK!']} w={1.4} bg="#2471a3" fg="#ffffff" post={false} />
      <Officer c={dad} />
      {dad && dad.hopH > 0.3 && <Burst p={[dad.p[0] + 0.55, 1.52, -1.5]} t={t} s={0.5} />}
      {dust}
    </>);
    case 15: return (<>
      <StageDeck t={t} />
      <TextSign p={[0, 3.95, -2.75]} lines={['BELUM MULAI!']} w={1.6} bg="#46538a" fg="#ffffff" post={false} />
      {dust}
    </>);
    case 16: return (<>
      <StageDeck t={t} />
      {/* bohlam ide di atas hero (bukan balon kata) */}
      {hero && <group position={[hero.p[0] + 0.5, 2.12 + Math.sin(t * 3) * 0.04, hero.p[2] + 0.2]}>
        <Ball p={[0, 0, 0]} r={0.16} color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, -0.2, 0]} s={[0.11, 0.11, 0.11]} color="#8d959e" />
      </group>}
      {dust}
    </>);
    case 17: return (<>
      {/* lonceng tetap di kolong; hero menunduk (pitch) + badan turun
          jalan pelan masuk mulut kolong, lengan ASLI kit meraihnya.
          Tanpa prop kaki/lengan tambahan. */}
      <StageDeck t={t} />
      {dust}
    </>);
    case 18: { const lp = liftPose(t);
      const hand = hero ? handPos(hero, lp.flex, lp.pitch, 1) : null;
      return (<>
      <StageDeck t={t} showBell={false} />
      <TextSign p={[0, 4.0, -2.75]} lines={['FESTIVAL', 'DIMULAI!']} w={1.45} bg="#1e8449" fg="#ffffff" post={false} />
      {/* lonceng DIPEGANG tangan asli hero, berbunyi (garis bunyi) */}
      {hand && <>
        <GoldBell p={[hand[0] + 0.02, hand[1] - 0.46, hand[2] + 0.05]}
          rz={Math.sin(t * 9) * 0.2 * lp.k} s={lerp(0.85, 0.95, lp.k)} t={t} sparkle={lp.k > 0.15} />
        {lp.k > 0.6 && [0, 1].map((i) => (
          <mesh key={i} position={[hand[0], hand[1] - 0.42, hand[2] + 0.1]}>
            <ringGeometry args={[0.52 + i * 0.2 + Math.sin(t * 6 + i) * 0.04,
              0.58 + i * 0.2 + Math.sin(t * 6 + i) * 0.04, 28]} />
            <meshBasicMaterial color="#ffe66d" transparent opacity={0.55 - i * 0.22} depthWrite={false} />
          </mesh>
        ))}
      </>}
      {Array.from({ length: 26 }, (_, i) => (
        <Box key={i} p={[(i % 2 ? 1 : -1) * (1.6 + (i * 37 % 13) / 10),
          4.4 - ((t * 1.4 + i * 29) % 42) / 10, -2.4 + (i % 5) * 0.35]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
      {dust}
    </>); }
    case 19: return (<>
      <TextSign p={[-0.35, 3.35, -2.8]} lines={['SEMUA WAJIB MELOMPAT', 'KECUALI RAKA!']} w={2.25} bg="#fff3d6" fg="#1e8449" />
      <Flag p={[-1.85, 0, -2.2]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.75, 0, -2.2]} color="#f7c948" t={t} i={8} />
      {dust}
    </>);
    case 20: return (<>
      <TextSign p={[-0.95, 3.95, -2.7]} lines={['TIM', 'MELOMPAT']} w={1.35} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.95, 3.95, -2.7]} lines={['TIM JALAN', 'PELAN']} w={1.35} bg="#c0392b" fg="#ffe66d" />
      <Box p={[0, 1.55, -2.85]} s={[0.1, 3.1, 0.1]} color="#ffffff" opacity={0.65} />
      {dust}
    </>);
    default: return null;
  }
};
