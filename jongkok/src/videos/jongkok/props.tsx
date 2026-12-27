// Prop RELEVAN per beat episode 07 "Semua Orang Wajib Jongkok".
// Bahasa visual: warga jongkok sit kit + lingkaran kuning titik
// jongkok di tanah (set.tsx), hero tegak, bintang emas festival
// di gerbang alun-alun. ANTI-VETO ep03-06: TANPA topi/aksesori
// kepala, TANPA balon kata/mulut overlay, TANPA lengan/kaki
// prop; papan teks y<=3,1 jauh dari tepi; yang disebut narasi
// tampil (alarm beat 2, nampan di tangan tukang roti beat 4,
// tongkat nenek menapak tanah beat 5, kendaraan + rambu beat 6,
// bintang miring beat 12-18 disentuh tangan asli hero).
import React, { useMemo } from 'react';
import { starAt, STAR_R, DIM, SIGNS } from './stage';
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
// Dipakai dengan y<=3,1 dan |x|<=1,0 agar utuh jauh dari tepi.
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

// Grup menempel cast persis transform wrapper set.tsx (posisi
// kaki + pitch/ry/roll): prop di koordinat lokal karakter,
// y sudah dikurangi penurunan jongkok sitDrop bila perlu.
const CastGroup = ({ c, children }: any) => c ? (
  <group position={[c.p[0], c.p[1], c.p[2]]}
    rotation={[((c.pitch ?? 0) + (c.lean ?? 0)) * 0.3, c.ry ?? 0, c.roll ?? 0]}>
    {children}
  </group>
) : null;

// Posisi tangan ASLI kit (dimensi spec asli DIM + penurunan
// jongkok) — hanya menaruh prop persis di tangan / simulasi.
export const handPos = (c: any, flex: number, side = 1): [number, number, number] => {
  const dim = DIM[c.who] ?? DIM.maya;
  const ly = dim.sh - dim.sitDrop * (c.sit ?? 0) - dim.arm * Math.cos(flex);
  const lz = dim.arm * Math.sin(flex);
  const pitch = (c.pitch ?? 0) + (c.lean ?? 0);
  const y = ly * Math.cos(pitch) - lz * Math.sin(pitch);
  const z = ly * Math.sin(pitch) + lz * Math.cos(pitch);
  const dx = side * dim.xo, ry = c.ry ?? 0;
  return [c.p[0] + dx * Math.cos(ry) + z * Math.sin(ry),
    c.p[1] + y,
    c.p[2] - dx * Math.sin(ry) + z * Math.cos(ry)];
};

// Penanda nenek: sanggul abu kecil menempel + kacamata pas mata,
// mengikuti pose jongkok mom persis (kepala turun sitDrop).
const Elderly = ({ c }: any) => (
  <CastGroup c={c}>
    <Ball p={[0, 1.34, 0.08]} r={0.15} color="#d9d9d9" />
    {[-0.13, 0.13].map((dx) => (
      <mesh key={dx} position={[dx, 1.18, 0.42]}>
        <ringGeometry args={[0.07, 0.1, 20]} />
        <meshBasicMaterial color="#2c3e50" />
      </mesh>
    ))}
    <Box p={[0, 1.2, 0.42]} s={[0.1, 0.03, 0.03]} color="#2c3e50" />
  </CastGroup>
);

// Lengkung bunyi di SAMPING sumber (lonceng alarm), tidak
// menimpa wajah/teks.
const SoundArcs = ({ p, t, color = '#ffe66d', s = 1 }: any) => (
  <group position={p} scale={[s, s, s]}>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[i * 0.16, 0, 0.05]}>
        <ringGeometry args={[0.14 + i * 0.13 + Math.sin(t * 9 + i) * 0.02,
          0.2 + i * 0.13 + Math.sin(t * 9 + i) * 0.02, 20, 1, -0.9, 1.8]} />
        <meshBasicMaterial color={color} transparent opacity={0.85 - i * 0.22} />
      </mesh>
    ))}
  </group>
);

// Gerbang alun-alun + bintang emas festival tergantung tali.
// Bintang: inti + 5 kerucut, berputar miring sesuai starAt,
// cahaya lembut; tali ke palang gerbang selalu tersambung.
const FestivalStar = ({ shot, t }: any) => {
  const s = starAt(shot, t);
  const topY = 2.52, starTop = s.p[1] + STAR_R;
  const len = Math.max(0.08, topY - starTop);
  return (<>
    {[-1.3, 1.5].map((x) => (
      <group key={x} position={[x, 0, -2.35]}>
        <Box p={[0, 1.3, 0]} s={[0.22, 2.6, 0.22]} color="#8a5a33" />
        <Ball p={[0, 2.74, 0]} r={0.18} color="#f7c948" emissive="#d4a017" />
      </group>
    ))}
    <Box p={[0.1, 2.52, -2.35]} s={[3.1, 0.2, 0.24]} color="#a63d2f" />
    {Array.from({ length: 9 }, (_, i) => (
      <Cone key={i} p={[-1.1 + i * 0.3, 2.3, -2.22]} r={0.12} h={0.28}
        color={['#e74c3c', '#f7c948', '#3498db', '#2ecc71'][i % 4]} rx={Math.PI} />
    ))}
    <Box p={[s.p[0], starTop + len / 2, s.p[2]]} s={[0.04, len, 0.04]}
      color="#5d4037" rz={s.roll * 0.4} />
    <group position={s.p} rotation={[0, 0, s.roll]}>
      <Ball p={[0, 0, -0.05]} r={STAR_R * 1.45} color="#ffd93b"
        emissive="#ffb400" opacity={0.22} />
      <Ball p={[0, 0, 0]} r={0.23} color="#ffc400" emissive="#ff9d00" />
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return <Cone key={i} p={[Math.sin(a) * 0.28, Math.cos(a) * 0.28, 0]}
          r={0.16} h={0.5} color="#ffb300" rz={-a} />;
      })}
      <Ball p={[-0.07, 0.09, 0.19]} r={0.08} color="#fff3b0" emissive="#ffe66d" />
    </group>
  </>);
};

// Garis putus-putus kuning tegak di bawah bintang: jarak tinggi
// yang tak tersampai tangan warga jongkok (beat 13-15).
const GapDashes = () => (<>
  {[0.3, 0.55, 0.8, 1.05].map((y) => (
    <Box key={y} p={[0.2, y, -2.3]} s={[0.13, 0.13, 0.13]} color="#f7c948" />
  ))}
</>);

const Car = ({ p, color, ry = 0 }: any) => (
  <group position={p} rotation={[0, ry, 0]}>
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
  const mom = byWho('mom');
  const signs = (SIGNS[shot] || []).map((sg, i) => (
    <TextSign key={'sign' + i} p={sg.p} lines={sg.lines} w={sg.w}
      bg={sg.bg} fg={sg.fg} post={sg.post} />
  ));
  switch (shot) {
    case 1: return (<>{signs}
      <Flag p={[-1.95, 0, -2.4]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.95, 0, -2.4]} color="#3498db" t={t} i={1} />
    </>);
    case 2: return (<>{signs}
      {/* menara alarm BESAR: lonceng + lampu merah + lengkung
          bunyi jelas di frame; warga menunjuk hero tegak */}
      <group position={[1.45, 0, -3.1]}>
        <Box p={[0, 1.3, 0]} s={[0.4, 2.6, 0.4]} color="#46538a" />
        <Box p={[0, 2.78, 0]} s={[1.25, 0.18, 0.85]} color="#a63d2f" />
        <Cone p={[0, 2.38, 0.12]} r={0.46} h={0.72} color="#f7c948" rx={Math.PI} />
        <Ball p={[0, 2.02, 0.12]} r={0.16} color="#e67e22" />
        <Ball p={[0, 3.08, 0.12]} r={0.26 + Math.sin(t * 10) * 0.05}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[1.95, 2.42, -2.85]} t={t} color="#ffb400" s={1.9} />
      <SoundArcs p={[0.72, 2.42, -2.85]} t={t} color="#ffb400" s={-1.9} />
    </>);
    case 3: return (<>{signs}
      <group position={[1.75, 0, -3.3]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 4: { const leo = byWho('leo'); return (<>{signs}
      {/* tukang roti jongkok: celemek putih + nampan BESAR di
          depan lutut dipegang dua tangan asli, roti terbaca */}
      {leo && <CastGroup c={leo}>
        <Box p={[0, 0.58, 0.24]} s={[0.56, 0.62, 0.06]} color="#ffffff" rx={0.32} />
        <group position={[0, 0.32, 0.5]}
          rotation={[Math.sin(t * 5) * 0.03, 0, Math.sin(t * 4.1) * 0.04]}>
          <Box p={[0, 0, 0]} s={[0.92, 0.08, 0.48]} color="#8d959e" />
          {[-0.3, 0, 0.3].map((dx, i) => (
            <Ball key={i} p={[dx, 0.14 + Math.abs(Math.sin(t * 5 + i * 2.1)) * 0.025, 0]}
              r={0.15} color="#e8a856" sy={0.75} />
          ))}
        </group>
      </CastGroup>}
    </>); }
    case 5: return (<>{signs}
      <Elderly c={mom} />
      {/* tongkat nenek TEBAL: gagang di tangan asli, ujung
          MENAPAK tanah di depan, mengetuk mengikuti langkah */}
      {mom && <CastGroup c={mom}>
        <group position={[0.48, 0, 0.55 + Math.sin(t * 3.2) * 0.06]}
          rotation={[0.42 + Math.sin(t * 3.2) * 0.12, 0, 0]}>
          <Cyl p={[0, 0.22, 0]} r={0.055} h={0.72} color="#8a5a33" />
          <Ball p={[0, 0.62, 0]} r={0.11} color="#6b4a2b" />
          <Cyl p={[0, -0.12, 0]} r={0.11} h={0.09} color="#2c3e50" />
        </group>
      </CastGroup>}
    </>);
    case 6: return (<>{signs}
      {/* polisi jongkok beridentitas: rompi biru + lencana emas
          + garis reflektif (tanpa topi melayang), gestur dua
          tangan asli mengatur; kendaraan berhenti + rambu */}
      {dad && <CastGroup c={dad}>
        <Box p={[0, 0.8, 0.3]} s={[0.64, 0.72, 0.07]} color="#1d4e9e" rx={0.3} />
        <Box p={[0, 0.66, 0.36]} s={[0.64, 0.11, 0.04]} color="#f7c948" rx={0.3} />
        <Ball p={[-0.18, 0.98, 0.38]} r={0.09} color="#ffd93b" emissive="#ffb400" />
      </CastGroup>}
      <Car p={[-1.85, 0, -3.6]} color="#e74c3c" />
      <Car p={[1.9, 0, -3.6]} color="#3498db" />
      <Car p={[0.15, 0, -5.0]} color="#f7c948" />
      {dad && <group position={[dad.p[0] - 0.95, 0, dad.p[2] + 0.35]}>
        <Cyl p={[0, 0.55, 0]} r={0.05} h={1.1} color="#6b4a2b" />
        <Cyl p={[0, 1.28, 0]} r={0.4} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.28, 0.06]} s={[0.54, 0.16, 0.03]} color="#ffffff" />
      </group>}
    </>);
    case 7: return (<>{signs}
      <group position={[-1.6, 0, -2.6]}>
        <Box p={[0, 0.5, 0]} s={[0.1, 1.0, 0.1]} color="#6b4a2b" />
        <mesh position={[0, 1.2, 0.06]}><ringGeometry args={[0.34, 0.45, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 1.2, 0.08]} s={[0.82, 0.13, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Flag p={[1.9, 0, -2.3]} color="#5d6d9e" t={t} i={4} />
    </>);
    case 8: return (<>{signs}
      {hero && <SoundArcs p={[hero.p[0] + 0.7, 0.8, hero.p[2] + 0.35]} t={t} color="#b9c6d2" s={1.5} />}
      {hero && <SoundArcs p={[hero.p[0] - 0.7, 0.8, hero.p[2] + 0.35]} t={t} color="#b9c6d2" s={-1.5} />}
    </>);
    case 9: return (<>
      <group position={[0, 0, -3.9]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[1.32, 3.25, 0.32]} r={0.42} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <Box p={[1.32, 3.38, 0.38]} s={[0.07, 0.3, 0.04]} color="#20202c" />
        <Box p={[1.44, 3.25, 0.38]} s={[0.26, 0.07, 0.04]} color="#20202c" />
      </group>
      {signs}
    </>);
    case 10: return (<>{signs}</>);
    case 11: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
      <Flag p={[-1.95, 0, -1.7]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.95, 0, -1.7]} color="#f7c948" t={t} i={6} />
    </>);
    case 12: case 13: case 14: case 16: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 15: return (<>{signs}
      <Elderly c={mom} />
      <FestivalStar shot={shot} t={t} />
    </>);
    case 17: return (<>{signs}
      {hero && <group position={[hero.p[0] + 0.72, 2.05 + Math.sin(t * 3) * 0.05, hero.p[2] + 0.2]}>
        <Ball p={[0, 0, 0]} r={0.24} color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, -0.3, 0]} s={[0.14, 0.14, 0.14]} color="#8d959e" />
      </group>}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 18: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 19: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
      <Flag p={[-1.95, 0, -2.3]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.95, 0, -2.3]} color="#f7c948" t={t} i={8} />
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[(i % 2 ? 1 : -1) * (1.9 + (i * 37 % 10) / 12),
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.2 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
    </>);
    case 20: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
    </>);
    default: return null;
  }
};
