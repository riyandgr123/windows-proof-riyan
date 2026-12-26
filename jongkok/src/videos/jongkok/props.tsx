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
import { starAt, STAR_R, DIM } from './stage';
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
    rotation={[(c.pitch ?? 0) + (c.lean ?? 0), c.ry ?? 0, c.roll ?? 0]}>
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
    <Ball p={[0, 1.4, -0.16]} r={0.14} color="#d9d9d9" />
    {[-0.13, 0.13].map((dx) => (
      <mesh key={dx} position={[dx, 1.24, 0.21]}>
        <ringGeometry args={[0.07, 0.1, 20]} />
        <meshBasicMaterial color="#2c3e50" />
      </mesh>
    ))}
    <Box p={[0, 1.26, 0.21]} s={[0.1, 0.03, 0.03]} color="#2c3e50" />
  </CastGroup>
);

// Lengkung bunyi di SAMPING sumber (lonceng alarm), tidak
// menimpa wajah/teks.
const SoundArcs = ({ p, t, color = '#ffe66d' }: any) => (
  <group position={p}>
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
  const topY = 2.02, starTop = s.p[1] + STAR_R;
  const len = Math.max(0.08, topY - starTop);
  return (<>
    {[-0.85, 1.15].map((x) => (
      <group key={x} position={[x, 0, -2.3]}>
        <Box p={[0, 1.0, 0]} s={[0.2, 2.0, 0.2]} color="#8a5a33" />
        <Ball p={[0, 2.12, 0]} r={0.16} color="#f7c948" emissive="#d4a017" />
      </group>
    ))}
    <Box p={[0.15, 2.02, -2.3]} s={[2.35, 0.18, 0.22]} color="#a63d2f" />
    {Array.from({ length: 7 }, (_, i) => (
      <Cone key={i} p={[-0.75 + i * 0.3, 1.82, -2.18]} r={0.11} h={0.26}
        color={['#e74c3c', '#f7c948', '#3498db', '#2ecc71'][i % 4]} rx={Math.PI} />
    ))}
    <Box p={[s.p[0], starTop + len / 2, s.p[2]]} s={[0.035, len, 0.035]}
      color="#5d4037" rz={s.roll * 0.4} />
    <group position={s.p} rotation={[0, 0, s.roll]}>
      <Ball p={[0, 0, -0.04]} r={STAR_R * 1.45} color="#ffd93b"
        emissive="#ffb400" opacity={0.22} />
      <Ball p={[0, 0, 0]} r={0.155} color="#ffc400" emissive="#ff9d00" />
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return <Cone key={i} p={[Math.sin(a) * 0.19, Math.cos(a) * 0.19, 0]}
          r={0.105} h={0.34} color="#ffb300" rz={-a} />;
      })}
      <Ball p={[-0.05, 0.06, 0.13]} r={0.055} color="#fff3b0" emissive="#ffe66d" />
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
  switch (shot) {
    case 1: return (<>
      <TextSign p={[-0.55, 2.92, -3.55]} lines={['SEMUA WAJIB', 'JONGKOK!']} w={1.85} />
      <Flag p={[-1.95, 0, -2.4]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.95, 0, -2.4]} color="#3498db" t={t} i={1} />
    </>);
    case 2: return (<>
      <TextSign p={[-0.9, 2.95, -3.4]} lines={['ALARM', 'KOTA!']} w={1.3} bg="#f7c948" fg="#7e2418" />
      {/* menara alarm kota: lonceng + lampu merah berkedip,
          lengkung bunyi di samping lonceng (bukan di wajah) */}
      <group position={[1.6, 0, -3.3]}>
        <Box p={[0, 1.15, 0]} s={[0.34, 2.3, 0.34]} color="#46538a" />
        <Box p={[0, 2.42, 0]} s={[0.95, 0.16, 0.7]} color="#a63d2f" />
        <Cone p={[0, 2.12, 0.1]} r={0.3} h={0.48} color="#f7c948" rx={Math.PI} />
        <Ball p={[0, 1.86, 0.1]} r={0.11} color="#e67e22" />
        <Ball p={[0, 2.68, 0.1]} r={0.17 + Math.sin(t * 10) * 0.035}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[1.95, 2.15, -3.05]} t={t} color="#ffb400" />
    </>);
    case 3: return (<>
      <TextSign p={[-0.7, 2.95, -3.45]} lines={['ANTRE', 'ROTI']} w={1.3} bg="#b5651d" fg="#ffffff" />
      <group position={[1.75, 0, -3.3]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 4: { const leo = byWho('leo'); return (<>
      <TextSign p={[-0.75, 2.95, -3.45]} lines={['TOKO', 'ROTI']} w={1.3} bg="#b5651d" fg="#ffffff" />
      {/* tukang roti jongkok: nampan rendah di depan lutut
          dipegang dua tangan asli flex 0,85 (tangan y~0,23
          dunia, tepi nampan persis di tangan), roti menapak
          nampan, wajah jauh di atas nampan, TANPA topi chef */}
      {leo && <CastGroup c={leo}>
        <group position={[0, 0.34, 0.36]}
          rotation={[Math.sin(t * 5) * 0.03, 0, Math.sin(t * 4.1) * 0.04]}>
          <Box p={[0, 0, 0]} s={[0.74, 0.07, 0.4]} color="#8d959e" />
          {[-0.24, 0, 0.24].map((dx, i) => (
            <Ball key={i} p={[dx, 0.11 + Math.abs(Math.sin(t * 5 + i * 2.1)) * 0.02, 0]}
              r={0.12} color="#e8a856" sy={0.75} />
          ))}
        </group>
      </CastGroup>}
    </>); }
    case 5: return (<>
      <TextSign p={[-0.75, 2.95, -3.45]} lines={['PASAR', 'PAGI']} w={1.3} bg="#b5651d" fg="#ffffff" />
      <Elderly c={mom} />
      {/* tongkat nenek jongkok: gagang di tangan asli, ujung
          MENAPAK tanah di depan, mengetuk mengikuti langkah */}
      {mom && <CastGroup c={mom}>
        <group position={[0.45, 0, 0.5 + Math.sin(t * 3.2) * 0.05]}
          rotation={[0.38 + Math.sin(t * 3.2) * 0.1, 0, 0]}>
          <Cyl p={[0, 0.2, 0]} r={0.04} h={0.58} color="#8a5a33" />
          <Ball p={[0, 0.52, 0]} r={0.085} color="#6b4a2b" />
          <Cyl p={[0, -0.08, 0]} r={0.085} h={0.07} color="#2c3e50" />
        </group>
      </CastGroup>}
    </>);
    case 6: return (<>
      <TextSign p={[-0.95, 2.95, -3.4]} lines={['LALU', 'LINTAS']} w={1.3} bg="#2471a3" fg="#ffffff" />
      {/* kendaraan BERHENTI diatur polisi jongkok (wajib tampil),
          rambu berhenti di samping badan polisi, TANPA topi */}
      <Car p={[-1.8, 0, -3.8]} color="#e74c3c" />
      <Car p={[1.85, 0, -3.8]} color="#3498db" />
      <Car p={[0.15, 0, -5.2]} color="#f7c948" />
      {dad && <group position={[dad.p[0] - 0.78, 0, dad.p[2] + 0.3]}>
        <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#6b4a2b" />
        <Cyl p={[0, 1.12, 0]} r={0.32} h={0.06} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.12, 0.05]} s={[0.42, 0.13, 0.03]} color="#ffffff" />
      </group>}
    </>);
    case 7: return (<>
      <TextSign p={[-0.3, 2.88, -3.3]} lines={['JANGAN BERDIRI', 'TEGAK!']} w={1.95} />
      <group position={[-1.6, 0, -2.6]}>
        <Box p={[0, 0.5, 0]} s={[0.1, 1.0, 0.1]} color="#6b4a2b" />
        <mesh position={[0, 1.2, 0.06]}><ringGeometry args={[0.34, 0.45, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 1.2, 0.08]} s={[0.82, 0.13, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Flag p={[1.9, 0, -2.3]} color="#5d6d9e" t={t} i={4} />
    </>);
    case 8: return (<>
      <TextSign p={[-0.8, 2.95, -3.5]} lines={['LUTUTKU', 'KRAM!']} w={1.45} bg="#5d6d9e" fg="#ffffff" />
      {/* garis gerak oleng di samping hero (bukan di wajah) */}
      {hero && <SoundArcs p={[hero.p[0] + 0.62, 0.85, hero.p[2] + 0.3]} t={t} color="#b9c6d2" />}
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
      <TextSign p={[-0.85, 2.95, -3.45]} lines={['SEKOLAH']} w={1.6} bg="#2471a3" fg="#ffffff" post={false} />
    </>);
    case 10: return (<>
      <TextSign p={[-0.72, 2.88, -3.35]} lines={['BERDIRI SENDIRI', 'BUKAN SOMBONG']} w={1.85} bg="#fff3d6" fg="#1e8449" />
    </>);
    case 11: return (<>
      <TextSign p={[-0.85, 2.95, -3.6]} lines={['FESTIVAL', 'BINTANG!']} w={1.45} bg="#c0392b" fg="#ffe66d" />
      <FestivalStar shot={shot} t={t} />
      <Flag p={[-1.95, 0, -1.7]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.95, 0, -1.7]} color="#f7c948" t={t} i={6} />
    </>);
    case 12: return (<>
      <TextSign p={[-0.85, 2.95, -3.6]} lines={['BINTANG', 'MIRING!']} w={1.4} bg="#f7c948" fg="#7e2418" />
      <FestivalStar shot={shot} t={t} />
    </>);
    case 13: return (<>
      <TextSign p={[-0.85, 2.95, -3.7]} lines={['TAK', 'SAMPAI!']} w={1.3} bg="#5d6d9e" fg="#ffffff" />
      <FestivalStar shot={shot} t={t} />
      <GapDashes />
    </>);
    case 14: return (<>
      <TextSign p={[-0.85, 2.95, -3.7]} lines={['TAK', 'SAMPAI!']} w={1.3} bg="#2471a3" fg="#ffffff" />
      <FestivalStar shot={shot} t={t} />
      <GapDashes />
    </>);
    case 15: return (<>
      <TextSign p={[-0.8, 2.95, -3.8]} lines={['TANGAN TAK', 'SAMPAI!']} w={1.55} bg="#46538a" fg="#ffffff" />
      <Elderly c={mom} />
      <FestivalStar shot={shot} t={t} />
      <GapDashes />
    </>);
    case 16: return (<>
      <TextSign p={[-0.85, 2.95, -3.7]} lines={['FESTIVAL', 'BERHENTI…']} w={1.5} bg="#46538a" fg="#ffffff" />
      <FestivalStar shot={shot} t={t} />
    </>);
    case 17: return (<>
      {hero && <group position={[hero.p[0] + 0.62, 1.95 + Math.sin(t * 3) * 0.04, hero.p[2] + 0.15]}>
        <Ball p={[0, 0, 0]} r={0.16} color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, -0.2, 0]} s={[0.11, 0.11, 0.11]} color="#8d959e" />
      </group>}
      <FestivalStar shot={shot} t={t} />
    </>);
    case 18: return (<>
      <TextSign p={[-0.8, 2.95, -3.95]} lines={['AKU LURUSKAN', 'BINTANGNYA!']} w={1.6} bg="#1e8449" fg="#ffffff" />
      <FestivalStar shot={shot} t={t} />
    </>);
    case 19: return (<>
      <TextSign p={[-0.45, 2.9, -3.55]} lines={['SEMUA JONGKOK', 'KECUALI RAKA!']} w={2.0} bg="#fff3d6" fg="#1e8449" />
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
    case 20: return (<>
      <TextSign p={[-0.95, 3.0, -3.4]} lines={['TIM', 'JONGKOK']} w={1.35} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.95, 3.0, -3.4]} lines={['TIM', 'BERDIRI']} w={1.35} bg="#c0392b" fg="#ffe66d" />
      <FestivalStar shot={shot} t={t} />
    </>);
    default: return null;
  }
};
