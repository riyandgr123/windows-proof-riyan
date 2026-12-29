// Prop RELEVAN per beat episode 13 "Semua Orang Wajib
// Jalan Zigzag". Bahasa visual: warga zigzag kiri-kanan
// (stage osilasi lateral + jalur zigzag kuning di tanah
// mengikuti warga + kerucut penanda) + monumen zigzag
// besar objek aturan berjangkar tanah; hero lurus panah
// hijau. Krisis: sungai + papan sempit + dermaga dua
// ujung + gerbang festival; warga keluar papan berdiri
// di air dangkal samping papan (cipratan berjangkar
// permukaan air). ANTI-VETO ep03-12: TANPA topi/
// aksesori kepala, TANPA prop dipegang tangan, TANPA
// balon kata/mulut overlay, TANPA lengan/kaki prop,
// TANPA panggung, papan satu-dua baris jauh dari tepi;
// yang disebut narasi tampil (papan+monumen beat 1,
// lonceng+lampu merah beat 2, antre zigzag beat 3,
// tukang roti beat 4, nenek+zebra+kendaraan beat 6,
// polisi berompi beat 7/15, sungai+papan+anak dermaga
// beat 11-20, confetti gerbang terbuka beat 19).
import React, { useMemo } from 'react';
import { GATE, gateOpen, PLANK, ZIGOBJ, DIM, SIGNS } from './stage';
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

// Segmen tali silinder antara dua titik dunia (jangkar jelas).
export const RopeSeg = ({ a, b, r = 0.028, color = '#5d4037' }: any) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va);
  const len = Math.max(0.01, dir.length());
  const quat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <mesh position={[mid.x, mid.y, mid.z]} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 10]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
};

// Papan teks besar terbaca (auto-fit terukur, sama ep07).
export const TextSign = ({ p, lines, w = 2.4, bg = '#fff3d6', fg = '#b3392e', ry = 0, post = true, hang = false }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = Math.round(1024 * (lines.length === 1 ? 0.3 : 0.52));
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
  const h = w * (lines.length === 1 ? 0.3 : 0.52);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {hang && [-w / 2 + 0.3, w / 2 - 0.3].map((px) => (
        <Box key={'hang' + px} p={[px, h / 2 + 0.24, -0.16]} s={[0.09, 0.55, 0.09]} color="#5d4037" />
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

// Grup menempel cast (posisi kaki + ry): prop koordinat lokal.
const CastGroup = ({ c, children }: any) => c ? (
  <group position={[c.p[0], c.p[1], c.p[2]]}
    rotation={[((c.pitch ?? 0) + (c.lean ?? 0)) * 0.3, c.ry ?? 0, c.roll ?? 0]}>
    {children}
  </group>
) : null;

// Posisi tangan ASLI kit dunia dari target IK (ry + baseY).
export const handWorld = (c: any, side: 'l' | 'r'): [number, number, number] => {
  const [lx, ly, lz] = c.hands[side];
  return [c.p[0] + lx * Math.cos(c.ry) + lz * Math.sin(c.ry), c.p[1] + ly,
    c.p[2] - lx * Math.sin(c.ry) + lz * Math.cos(c.ry)];
};

// Lengkung bunyi di SAMPING sumber (lonceng alarm).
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



// Jalur zigzag kuning di TANAH mengikuti warga zigzag
// (segmen pipih menempel tanah di belakang warga,
// tidak berputar/melayang): keterbacaan belok kiri-
// kanan tanpa elemen melayang.
const ZigzagPath = ({ c }: any) => c && c.zigzag ? (
  <group position={[c.p[0], c.baseY + 0.045, c.p[2]]} renderOrder={1}>
    {[[0.3, -0.15, -0.3, -0.7], [-0.3, -0.7, 0.3, -1.25]].map(([x0, z0, x1, z1], i) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = Math.atan2(x1 - x0, z1 - z0);
      return (
        <mesh key={i} rotation={[-Math.PI / 2, 0, ang]}
          position={[(x0 + x1) / 2, 0, (z0 + z1) / 2]}>
          <planeGeometry args={[0.16, len]} />
          <meshBasicMaterial color="#ffd93b" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
) : null;

// Kerucut penanda zigzag berjangkar tanah (alas lebar
// menapak tanah, garis putih).
const ConeMark = ({ p }: any) => (
  <group position={p}>
    <Box p={[0, 0.035, 0]} s={[0.42, 0.07, 0.42]} color="#c65a1e" />
    <Cone p={[0, 0.38, 0]} r={0.27} h={0.68} color="#e67e22" />
    <Box p={[0, 0.4, 0]} s={[0.36, 0.12, 0.36]} color="#ffffff" />
  </group>
);

// Panah tanah lurus memanjang (jalur hero lurus).
const StraightArrow = ({ x, z, s = 1 }: any) => (
  <group position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} renderOrder={1}>
    <mesh>
      <planeGeometry args={[0.95 * s, 0.16 * s]} />
      <meshBasicMaterial color="#2ecc71" transparent opacity={0.85} depthWrite={false} />
    </mesh>
    <mesh position={[0.62 * s, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
      <coneGeometry args={[0.2 * s, 0.36 * s, 3]} />
      <meshBasicMaterial color="#2ecc71" transparent opacity={0.85} depthWrite={false} />
    </mesh>
  </group>
);

// Monumen zigzag BESAR objek aturan: panah zigzag
// kuning tebal tiga segmen di dua tiang penyangga
// berjangkar tanah + alas + kerucut di kaki tiang.
// Segmen menyambung ujung-ke-ujung (tidak melayang).
const ZigzagMonument = ({ p, t }: any) => {
  const pts: [number, number][] = [[-0.72, 2.25], [0.72, 2.25], [-0.72, 1.25], [0.72, 1.25]];
  return (
    <group position={[p[0], p[1], p[2]]} scale={[p[3] ?? 1, p[3] ?? 1, p[3] ?? 1]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
        <circleGeometry args={[0.95, 22]} />
        <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
      </mesh>
      {[-0.72, 0.72].map((x) => (
        <group key={x}>
          <Box p={[x, 0.62, -0.18]} s={[0.18, 1.25, 0.18]} color="#5d6d9e" />
          <Box p={[x, 0.07, -0.18]} s={[0.56, 0.14, 0.5]} color="#46538a" />
        </group>
      ))}
      {[0, 1, 2].map((i) => {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        const len = Math.hypot(x1 - x0, y1 - y0);
        const ang = Math.atan2(y1 - y0, x1 - x0);
        return <Box key={i} p={[(x0 + x1) / 2, (y0 + y1) / 2, 0]}
          s={[len + 0.22, 0.3, 0.22]} color={i === 1 ? '#ff8c42' : '#ffd93b'} rz={ang} />;
      })}
      <Cone p={[1.02, 1.25, 0]} r={0.3} h={0.55} color="#e74c3c" rz={-Math.PI / 2} />
      <Ball p={[-0.72, 2.25, 0.14]} r={0.13} color="#e74c3c" emissive="#c0392b" />
    </group>
  );
};

// Sungai + papan sempit + dermaga dua ujung (beat
// 11-20): air biru band z[-3,5..-1,7] permukaan y0,05,
// papan kayu x[-1,35..1,35] z=-2,6 lebar 0,55 top y0,24
// dengan bilah melintang + tiang penyangga masuk air,
// dermaga kayu x=+-1,5 top y0,24 tiang ke air/tanah,
// kerucut penanda di ujung papan, cipratan cincin di
// kaki warga yang berdiri di air dangkal.
const Bridge = ({ live, t }: any) => (
  <group>
    <Box p={[0, 0.0, (PLANK.riverZ0 + PLANK.riverZ1) / 2]}
      s={[16, 0.1, PLANK.riverZ1 - PLANK.riverZ0]} color="#3d9be9" />
    {[-2.6, -1.3, 0, 1.3, 2.6].map((x, i) => (
      <Box key={'w' + i} p={[x + Math.sin(t * 2 + i * 2.1) * 0.12, 0.06, -3.15 + (i % 2) * 1.05]}
        s={[0.85, 0.03, 0.14]} color="#bfe8ff" />
    ))}
    {/* dermaga kiri + kanan */}
    {[-1, 1].map((side) => (
      <group key={'dock' + side} position={[side * PLANK.dockX, 0, PLANK.z]}>
        <Box p={[0, PLANK.top - 0.07, 0]} s={[0.78, 0.14, 0.95]} color="#a9713f" />
        {[-0.3, 0.3].map((dx) => [-0.36, 0.36].map((dz) => (
          <Cyl key={dx + '-' + dz} p={[dx, -0.05, dz]} r={0.07} h={0.5} color="#6b4a2b" />
        )))}
      </group>
    ))}
    {/* papan sempit + bilah + penyangga */}
    <Box p={[0, PLANK.top - 0.06, PLANK.z]}
      s={[PLANK.x1 - PLANK.x0, 0.12, PLANK.width]} color="#b07a45" />
    {Array.from({ length: 9 }, (_, i) => (
      <Box key={'slat' + i} p={[-1.28 + i * 0.32, PLANK.top + 0.012, PLANK.z]}
        s={[0.3, 0.025, PLANK.width + 0.06]} color={i % 2 ? '#96662f' : '#c08a4e'} />
    ))}
    {[-1.0, 0, 1.0].map((x) => (
      <group key={'sup' + x}>
        <Cyl p={[x, -0.02, PLANK.z - 0.2]} r={0.07} h={0.55} color="#6b4a2b" />
        <Cyl p={[x, -0.02, PLANK.z + 0.2]} r={0.07} h={0.55} color="#6b4a2b" />
      </group>
    ))}
    {/* REVISI 1: kerucut di tepi bank jauh dari anak
        dermaga kanan (dulu tepat di depan anak
        menutupi kaki beat 11-17) */}
    <ConeMark p={[-1.95, 0, -1.42]} />
    <ConeMark p={[2.25, 0, -1.42]} />
    {/* cipratan di kaki warga di air dangkal */}
    {live.filter((c: any) => c.baseY === 0 && c.p[2] > PLANK.riverZ0
      && c.p[2] < PLANK.riverZ1 && c.who !== 'kid').map((c: any) => (
      <group key={'splash' + c.who} position={[c.p[0], 0.07, c.p[2]]}>
        {[0.34, 0.52].map((r, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
            <ringGeometry args={[r - 0.07, r, 24]} />
            <meshBasicMaterial color="#dff6ff" transparent opacity={0.85 - i * 0.25} depthWrite={false} />
          </mesh>
        ))}
        {[-0.3, 0, 0.3].map((dx, i) => (
          <Ball key={'drop' + i} p={[dx, 0.16 + Math.abs(Math.sin(t * 6 + i * 2)) * 0.12, 0.18]}
            r={0.055} color="#bfe8ff" />
        ))}
      </group>
    ))}
  </group>
);

// Gerbang festival: dua pilar berjangkar tanah +
// lengkung atas + bendera kecil, pintu jeruji besi
// (jeruji vertikal sampai y1,65, palang atas/bawah,
// gembok besar tengah) TERKUNCI beat 11-18; beat
// 19-20 pintu terbuka MELIPAT 1,35 rad ke pilar (celah
// tengah lebar jeruji terbelah jelas, revisi 1 veto 6)
// + gembok lepas.
// Anak kecil di dermaga kanan depan gerbang (stage).
const Gate = ({ shot, t }: any) => {
  const open = gateOpen(shot);
  const door = (side: number) => (
    <group position={[side * GATE.pillarX, 0, GATE.z]}
      rotation={[0, open ? side * -1.35 : 0, 0]}>
      {GATE.bars.filter((x) => side < 0 ? x < 0 : x > 0).map((x) => (
        <Cyl key={x} p={[x - side * GATE.pillarX, GATE.barTop / 2, 0]}
          r={0.035} h={GATE.barTop} color="#3d4a6b" />
      ))}
      <Box p={[-side * GATE.pillarX / 2, GATE.barTop, 0]}
        s={[GATE.pillarX, 0.09, 0.09]} color="#2c3e70" />
      <Box p={[-side * GATE.pillarX / 2, 0.32, 0]}
        s={[GATE.pillarX, 0.09, 0.09]} color="#2c3e70" />
    </group>
  );
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * GATE.pillarX, 0, GATE.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} renderOrder={2}>
            <circleGeometry args={[0.42, 20]} />
            <meshBasicMaterial color="#14142b" transparent opacity={0.28} depthWrite={false} />
          </mesh>
          <Box p={[0, 1.65, 0]} s={[0.42, 3.3, 0.42]} color="#a63d2f" />
          <Box p={[0, 3.42, 0]} s={[0.62, 0.24, 0.62]} color="#c0392b" />
          <Ball p={[0, 3.72, 0]} r={0.2} color="#f7c948" emissive="#d4a017" />
          <Ball p={[0, 2.5, 0.24]} r={0.13} color={open ? '#2ecc71' : '#e74c3c'}
            emissive={open ? '#1e8449' : '#ff2d20'} />
        </group>
      ))}
      <Box p={[0, GATE.archY, GATE.z]} s={[GATE.pillarX * 2 + 0.4, 0.3, 0.3]} color="#c0392b" />
      {Array.from({ length: 7 }, (_, i) => (
        <Ball key={i} p={[-1.5 + i * 0.5, GATE.archY - 0.28 + Math.sin(t * 3 + i) * 0.02, GATE.z + 0.1]}
          r={0.09} color={['#ff6b9d', '#ffd93b', '#4ecdc4'][i % 3]}
          emissive={['#ff6b9d', '#ffb400', '#2ec4b6'][i % 3]} />
      ))}
      {door(-1)}{door(1)}
      {!open && (
        <group position={[0, 1.05, GATE.z + 0.12]}>
          <Box p={[0, 0, 0]} s={[0.34, 0.4, 0.14]} color="#f7c948" />
          <mesh position={[0, 0.28, 0]}>
            <ringGeometry args={[0.1, 0.16, 18]} />
            <meshBasicMaterial color="#8a5a33" />
          </mesh>
          <Ball p={[0, 0.02, 0.09]} r={0.06} color="#5d4037" />
        </group>
      )}
    </group>
  );
};

// Rompi polisi (tanpa topi): torso biru + garis emas + lencana.
// Tepi atas jauh di bawah dagu, wajah utuh bebas.
const PoliceVest = ({ c }: any) => c ? (
  <CastGroup c={c}>
    {/* REVISI 1 veto 3: rompi diperkecil/diturunkan,
        tepi atas jauh di bawah dagu wajah utuh bebas */}
    <Box p={[0, c.who === 'dad' ? 0.9 : 0.64, 0.3]} s={[0.54, 0.56, 0.07]} color="#1d4e9e" />
    <Box p={[0, c.who === 'dad' ? 0.76 : 0.52, 0.36]} s={[0.54, 0.1, 0.04]} color="#f7c948" />
    <Ball p={[-0.16, c.who === 'dad' ? 1.04 : 0.78, 0.38]} r={0.08} color="#ffd93b" emissive="#ffb400" />
  </CastGroup>
) : null;

// Celemek tukang roti (tanpa nampan/topi).
const Apron = ({ c }: any) => c ? (
  <CastGroup c={c}>
    <Box p={[0, 0.94, 0.31]} s={[0.5, 0.52, 0.06]} color="#ffffff" />
    <Box p={[0, 1.16, 0.32]} s={[0.5, 0.09, 0.04]} color="#e67e22" />
  </CastGroup>
) : null;

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const dad = byWho('dad');
  const sam = byWho('sam');
  const signs = (SIGNS[shot] || []).map((sg, i) => (
    <TextSign key={'sign' + i} p={sg.p} lines={sg.lines} w={sg.w}
      bg={sg.bg} fg={sg.fg} post={sg.hang ? false : sg.post} hang={false} />
  ));
  const zigobj = ZIGOBJ[shot] ? <ZigzagMonument p={ZIGOBJ[shot]} t={t} /> : null;
  const marks = live.map((c: any) => <ZigzagPath key={'mark' + c.who + c.p[2].toFixed(1)} c={c} />);
  const gate = shot >= 11 ? <Gate shot={shot} t={t} /> : null;
  const bridge = shot >= 11 ? <Bridge live={live} t={t} /> : null;
  switch (shot) {
    case 1: return (<>{signs}{zigobj}{marks}
      <StraightArrow x={-0.78} z={-0.05} />
      <ConeMark p={[0.15, 0, -0.55]} /><ConeMark p={[1.15, 0, -1.25]} /><ConeMark p={[0.15, 0, -1.95]} />
    </>);
    case 2: return (<>{signs}{marks}
      {/* menara alarm BESAR: lonceng + lampu merah + lengkung bunyi */}
      <group position={[0.15, 0, -3.45]}>
        <Box p={[0, 1.05, 0]} s={[0.36, 2.1, 0.36]} color="#46538a" />
        <Box p={[0, 2.32, 0]} s={[0.95, 0.16, 0.75]} color="#a63d2f" />
        <Cone p={[0, 1.98, 0.12]} r={0.4} h={0.64} color="#f7c948" rx={Math.PI} />
        {/* REVISI 1: bola oranye anak lonceng BERJANGKAR
            tangkai silinder ke mulut lonceng */}
        <Cyl p={[0, 1.72, 0.12]} r={0.035} h={0.34} color="#5d4037" />
        <Ball p={[0, 1.56, 0.12]} r={0.15} color="#e67e22" />
        <Ball p={[0, 2.58, 0.12]} r={0.22 + Math.sin(t * 10) * 0.04}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[0.43, 2.0, -3.2]} t={t} color="#ffb400" s={0.8} />
      <SoundArcs p={[-0.13, 2.0, -3.2]} t={t} color="#ffb400" s={-0.85} />
    </>);
    case 3: return (<>{signs}{marks}
      <group position={[2.75, 0, -3.95]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.6, 1.1, 0.95]} color="#a9713f" />
        {[-0.72, 0.72].map((dx) => <Box key={dx} p={[dx, 1.35, -0.38]} s={[0.1, 1.9, 0.1]} color="#6b4a2b" />)}
        <Box p={[0, 2.18, 0]} s={[1.95, 0.14, 1.4]} color="#e67e22" />
        {[-0.5, -0.16, 0.18, 0.5].map((dx, i) => (
          <Ball key={i} p={[dx, 1.26, 0.28]} r={0.2} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 4: return (<>{signs}{marks}
      <Apron c={dad} />
      {/* etalase roti latar kanan (bukan di tangan) */}
      <group position={[1.95, 0, -3.3]} rotation={[0, -0.35, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.5, 1.1, 0.9]} color="#a9713f" />
        <Box p={[0, 2.05, 0]} s={[1.8, 0.14, 1.3]} color="#e67e22" />
        {[-0.45, 0, 0.45].map((dx, i) => (
          <Ball key={i} p={[dx, 1.24, 0.25]} r={0.19} color="#e8a856" sy={0.75} />
        ))}
      </group>
    </>);
    case 5: return (<>{signs}{zigobj}{marks}
      <StraightArrow x={0.88} z={-0.15} s={1.1} />
    </>);
    case 6: return (<>{signs}{marks}
      {/* zebra cross di bawah nenek + kendaraan menunggu */}
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((x) => (
        <Box key={x} p={[x, 0.035, -1.15]} s={[0.42, 0.03, 1.5]} color="#ffffff" />
      ))}
      <Car p={[-1.2, 0, -3.65]} color="#e74c3c" />
      <Box p={[-1.2, 0.04, -2.42]} s={[1.35, 0.03, 0.16]} color="#ffffff" />
      <Car p={[1.65, 0, -4.3]} color="#3498db" />
    </>);
    case 7: return (<>{signs}{marks}
      <PoliceVest c={dad} />
      <Car p={[-1.75, 0, -4.1]} color="#e74c3c" />
      <Car p={[1.8, 0, -4.1]} color="#3498db" />
      <group position={[1.62, 0, -2.7]}>
        <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#6b4a2b" />
        <Cyl p={[0, 1.18, 0]} r={0.32} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.18, 0.06]} s={[0.44, 0.14, 0.03]} color="#ffffff" />
      </group>
    </>);
    case 8: return (<>{signs}{marks}
      <StraightArrow x={-0.6} z={-0.2} s={1.1} />
    </>);
    case 9: return (<>
      <group position={[0, 0, -3.9]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[-1.12, 2.85, 0.32]} r={0.4} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <mesh position={[-1.12, 2.85, 0.38]}><ringGeometry args={[0.34, 0.42, 28]} />
          <meshBasicMaterial color="#20202c" /></mesh>
        <Box p={[-1.12, 2.98, 0.4]} s={[0.07, 0.28, 0.04]} color="#20202c" />
        <Box p={[-1.0, 2.85, 0.4]} s={[0.24, 0.07, 0.04]} color="#20202c" />
      </group>
      {signs}{marks}
    </>);
    case 10: return (<>{signs}{marks}</>);
    case 11: case 12: case 13: case 14: case 15: case 16: case 17:
      return (<>{signs}{marks}
        {bridge}{gate}
        {/* REVISI 1 veto 1: air mata biru menempel pipi
            anak menangis beat 12 (bola pipih di pipi,
            ikut posisi anak dermaga, bukan overlay) */}
        {shot === 12 && byWho('leo') && (
          <CastGroup c={byWho('leo')}>
            <Ball p={[-0.13, 0.76, 0.23]} r={0.055} color="#7fd4ff" sy={1.7} />
            <Ball p={[0.13, 0.76, 0.23]} r={0.055} color="#7fd4ff" sy={1.7} />
          </CastGroup>
        )}
        {shot === 15 && <PoliceVest c={sam} />}
        <Flag p={[-2.15, 0, -3.6]} color="#e74c3c" t={t} i={5} />
        <Flag p={[2.9, 0, -3.6]} color="#f7c948" t={t} i={6} />
      </>);
    case 18: return (<>{signs}
      {bridge}{gate}
      <Flag p={[-2.15, 0, -3.6]} color="#2ecc71" t={t} i={7} />
      <Flag p={[2.9, 0, -3.6]} color="#f7c948" t={t} i={8} />
    </>);
    case 19: return (<>{signs}{marks}
      {bridge}{gate}
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[i % 2 ? 2.05 + (i * 37 % 10) / 16 : -2.3 - (i * 37 % 10) / 20,
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.2 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
    </>);
    case 20: return (<>{signs}{marks}
      {bridge}{gate}
      <StraightArrow x={0.88} z={-0.2} s={1.05} />
    </>);
    default: return null;
  }
};
