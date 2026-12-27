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
export const TextSign = ({ p, lines, w = 2.4, bg = '#fff3d6', fg = '#b3392e', ry = 0, post = true, hang = false }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = Math.round(1024 * (lines.length === 1 ? 0.3 : lines.length * 0.34 + 0.18));
    const g = cv.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
    g.strokeStyle = fg; g.lineWidth = 30; g.strokeRect(15, 15, cv.width - 30, cv.height - 30);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let fs = 240;
    g.font = `900 ${fs}px Arial, sans-serif`;
    const widest = Math.max(...lines.map((l: string) => g.measureText(l).width));
    fs = Math.min(240, fs * (cv.width - 120) / widest, cv.height / lines.length * 0.74);
    g.font = `900 ${fs}px Arial, sans-serif`;
    lines.forEach((l: string, i: number) => g.fillText(l, cv.width / 2, cv.height * (i + 0.5) / lines.length));
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [lines.join('|'), bg, fg]);
  const h = w * (lines.length === 1 ? 0.3 : lines.length * 0.34 + 0.18);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {hang && [-w / 2 + 0.3, w / 2 - 0.3].map((px) => (
        <Box key={'hang' + px} p={[px, -h / 2 - 0.02, -0.16]} s={[0.09, 0.55, 0.09]} color="#5d4037" />
      ))}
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
    {/* rambut PUTIH menempel kepala (bukan topi): cap atas +
        sanggul belakang; ibu beat10 rambut cokelat tanpa ini */}
    <Ball p={[0, 1.42, 0.1]} r={0.29} color="#ececec" sy={0.68} sz={0.95} />
    <Ball p={[0, 1.4, -0.24]} r={0.17} color="#dcdcdc" />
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
  const topY = 3.0, starTop = s.p[1] + STAR_R;
  const len = Math.max(0.1, topY - starTop);
  return (<>
    {[-1.35, 1.55].map((x) => (
      <group key={x} position={[x, 0, -2.35]}>
        <Box p={[0, 1.58, 0]} s={[0.24, 3.16, 0.24]} color="#8a5a33" />
        <Ball p={[0, 3.3, 0]} r={0.19} color="#f7c948" emissive="#d4a017" />
      </group>
    ))}
    {/* palang DI ATAS bintang; papan satu baris di depan/atas
        palang (SIGNS hang) — tidak ada bunting di palang yang
        menutup teks (veto rev1) */}
    <Box p={[0.1, 3.0, -2.35]} s={[3.14, 0.2, 0.24]} color="#a63d2f" />
    {/* panggung festival di bawah bintang: hero beat18 berdiri
        tegak di atasnya (baseY0,42 = permukaan panggung),
        warga jongkok di tanah di depan/samping panggung */}
    <group position={[0.1, 0, -2.05]}>
      <Box p={[0, 0.21, 0]} s={[1.6, 0.42, 1.0]} color="#a63d2f" />
      <Box p={[0, 0.4, 0]} s={[1.72, 0.07, 1.12]} color="#f7c948" />
      <Box p={[0, 0.21, 0.53]} s={[1.6, 0.3, 0.05]} color="#c0392b" />
      {[-0.6, -0.2, 0.2, 0.6].map((dx, i) => (
        <Cone key={i} p={[dx, 0.3, 0.58]} r={0.11} h={0.24}
          color={['#f7c948', '#3498db', '#2ecc71', '#ff6b9d'][i]} rx={Math.PI} />
      ))}
    </group>
    {/* tali bintang ke palang selalu tersambung + simpul */}
    <Box p={[s.p[0], starTop + len / 2, s.p[2]]} s={[0.045, len, 0.045]}
      color="#5d4037" rz={s.roll * 0.4} />
    <Ball p={[s.p[0], starTop + 0.03, s.p[2]]} r={0.07} color="#5d4037" />
    <group position={s.p} rotation={[0, 0, s.roll]}>
      <Ball p={[0, 0, -0.05]} r={STAR_R * 1.3} color="#ffd93b"
        emissive="#ffb400" opacity={0.18} />
      <Ball p={[0, 0, 0]} r={0.26} color="#ffc400" emissive="#ff9d00" />
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return <Cone key={i} p={[Math.sin(a) * 0.3, Math.cos(a) * 0.3, 0]}
          r={0.19} h={0.55} color="#ffb300" rz={-a} />;
      })}
      <Ball p={[-0.08, 0.1, 0.22]} r={0.09} color="#fff3b0" emissive="#ffe66d" />
    </group>
  </>);
};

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
      bg={sg.bg} fg={sg.fg} post={sg.post} hang={sg.hang} />
  ));
  switch (shot) {
    case 1: return (<>{signs}
      <Flag p={[-1.62, 0, -2.4]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.62, 0, -2.4]} color="#3498db" t={t} i={1} />
    </>);
    case 2: return (<>{signs}
      {/* menara alarm BESAR: lonceng + lampu merah + lengkung
          bunyi jelas di frame; warga menunjuk hero tegak */}
      <group position={[1.02, 0, -3.05]}>
        <Box p={[0, 1.05, 0]} s={[0.38, 2.1, 0.38]} color="#46538a" />
        <Box p={[0, 2.32, 0]} s={[1.1, 0.16, 0.8]} color="#a63d2f" />
        <Cone p={[0, 1.98, 0.12]} r={0.42} h={0.64} color="#f7c948" rx={Math.PI} />
        <Ball p={[0, 1.66, 0.12]} r={0.15} color="#e67e22" />
        <Ball p={[0, 2.58, 0.12]} r={0.22 + Math.sin(t * 10) * 0.04}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[1.18, 2.0, -2.8]} t={t} color="#ffb400" s={0.95} />
      <SoundArcs p={[0.66, 2.0, -2.8]} t={t} color="#ffb400" s={-1.0} />
    </>);
    case 3: return (<>{signs}
      <group position={[1.5, 0, -3.3]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 4: { const sam = byWho('sam'); return (<>{signs}
      {/* tukang roti jongkok: celemek putih di torso + nampan
          SETINGGI DADA (y0,74) dipegang dua tangan IK asli di
          tepinya, wajah utuh DI ATAS nampan/roti */}
      {sam && <CastGroup c={sam}>
        <Box p={[0, 0.48, 0.26]} s={[0.54, 0.54, 0.06]} color="#ffffff" rx={0.3} />
        <group position={[0, 0.71, 0.35]}
          rotation={[Math.sin(t * 5) * 0.03, 0, Math.sin(t * 4.1) * 0.04]}>
          <Box p={[0, 0, 0]} s={[0.88, 0.07, 0.44]} color="#8d959e" />
          {[-0.28, 0, 0.28].map((dx, i) => (
            <Ball key={i} p={[dx, 0.13 + Math.abs(Math.sin(t * 5 + i * 2.1)) * 0.02, 0]}
              r={0.13} color="#e8a856" sy={0.75} />
          ))}
        </group>
      </CastGroup>}
    </>); }
    case 5: return (<>{signs}
      <Elderly c={mom} />
      {/* tongkat nenek: gagang PERSIS di tangan IK kanan
          lokal [-0,52, 0,64, 0,42] (stage), ujung MENAPAK
          tanah lokal [-0,66, 0, 0,66], jauh dari kaki hero;
          mengetuk kecil mengelilingi titik genggam */}
      {mom && <CastGroup c={mom}>
        <group position={[-0.52, 0.67, 0.42]}
          rotation={[-0.36 + Math.sin(t * 3.2) * 0.05, 0, -0.2]}>
          <Cyl p={[0, -0.31, 0]} r={0.05} h={0.72} color="#8a5a33" />
          <Ball p={[0, 0.05, 0]} r={0.1} color="#6b4a2b" />
          <Cyl p={[0, -0.67, 0]} r={0.1} h={0.09} color="#2c3e50" />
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
      <Car p={[-1.55, 0, -3.6]} color="#e74c3c" />
      <Car p={[1.6, 0, -3.6]} color="#3498db" />
      <Car p={[0.15, 0, -5.0]} color="#f7c948" />
      {dad && <group position={[dad.p[0] + 0.88, 0, dad.p[2] + 0.35]}>
        <Cyl p={[0, 0.55, 0]} r={0.05} h={1.1} color="#6b4a2b" />
        <Cyl p={[0, 1.28, 0]} r={0.4} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.28, 0.06]} s={[0.54, 0.16, 0.03]} color="#ffffff" />
      </group>}
    </>);
    case 7: return (<>{signs}
      <group position={[-1.28, 0, -2.5]}>
        <Box p={[0, 0.5, 0]} s={[0.1, 1.0, 0.1]} color="#6b4a2b" />
        <mesh position={[0, 1.2, 0.06]}><ringGeometry args={[0.34, 0.45, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 1.2, 0.08]} s={[0.82, 0.13, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Flag p={[1.62, 0, -2.3]} color="#5d6d9e" t={t} i={4} />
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
        <Cyl p={[-1.28, 2.85, 0.32]} r={0.4} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <mesh position={[-1.28, 2.85, 0.38]}><ringGeometry args={[0.34, 0.42, 28]} />
          <meshBasicMaterial color="#20202c" /></mesh>
        <Box p={[-1.28, 2.98, 0.4]} s={[0.07, 0.28, 0.04]} color="#20202c" />
        <Box p={[-1.16, 2.85, 0.4]} s={[0.24, 0.07, 0.04]} color="#20202c" />
      </group>
      {signs}
    </>);
    case 10: return (<>{signs}</>);
    case 11: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
      <Flag p={[-1.62, 0, -1.7]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.62, 0, -1.7]} color="#f7c948" t={t} i={6} />
    </>);
    case 12: case 13: case 14: case 16: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 15: return (<>{signs}
      <Elderly c={mom} />
      <FestivalStar shot={shot} t={t} />
    </>);
    case 17: return (<>{signs}
      {hero && <group position={[hero.p[0] - 0.62, 1.98 + Math.sin(t * 3) * 0.05, hero.p[2] + 0.2]}>
        <Ball p={[0, 0, 0]} r={0.22} color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, -0.28, 0]} s={[0.14, 0.14, 0.14]} color="#8d959e" />
        {[-0.5, 0, 0.5].map((rz, i) => (
          <Box key={i} p={[Math.sin(rz) * 0.38, Math.cos(rz) * 0.38, 0]}
            s={[0.06, 0.18, 0.06]} color="#ffd93b" rz={-rz} />
        ))}
      </group>}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 18: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 19: return (<>{signs}
      <FestivalStar shot={shot} t={t} />
      <Flag p={[-1.62, 0, -2.3]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.62, 0, -2.3]} color="#f7c948" t={t} i={8} />
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[(i % 2 ? 1 : -1) * (1.35 + (i * 37 % 10) / 16),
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
