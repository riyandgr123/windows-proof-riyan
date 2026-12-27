// Prop RELEVAN per beat episode 08 "Semua Orang Wajib Angkat
// Tangan" REVISI 1. Bahasa visual: kedua lengan warga tegak
// lurus ke atas (IK 1,10x lengan, stage.ts), hero tangan
// bebas diagonal turun, balon udara garis warna PENUH
// mengelilingi selubung + gondola keranjang besar + tali
// polyline menyambung ke pasak tertancap tanah.
// ANTI-VETO ep03-07: TANPA topi/aksesori kepala, TANPA balon
// kata/mulut overlay, TANPA lengan/kaki prop, TANPA objek
// melayang tanpa jangkar (balon selalu bertali ke gondola,
// tali utama ke pasak / ujung rendah / tangan asli hero);
// papan teks satu baris jauh dari tepi; yang disebut narasi
// tampil (alarm beat 2, nampan di tangan tukang roti di atas
// kepala beat 4, kendaraan beat 6, tali putus rendah 12-17,
// tali digenggam tangan asli hero + pasak beat 18).
import React, { useMemo } from 'react';
import { balloonAt, BALLOON_R, STAKE, DIM, SIGNS } from './stage';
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

// Balon udara festival REVISI 1: selubung garis warna PENUH
// mengelilingi (10 gore sphere phi-slice bergantian 5 warna,
// terbaca dari kamera depan seperti thumbnail, bukan bola
// merah), rok kerucut bawah, gondola keranjang BESAR berpalang,
// 4 tali selubung->gondola, tali utama polyline menyambung
// gondola->sag/ujung rendah berkain->pasak. Pasak tertancap:
// tiang dari tanah + kerucut terbenam + gundukan tanah +
// bayangan kontak, tidak melayang.
const FestivalBalloon = ({ shot, t, hero }: any) => {
  const b = balloonAt(shot, t);
  const [cx, cy, cz] = b.center;
  const [gx, gy, gz] = b.gondola;
  const stripes = ['#e74c3c', '#f7c948', '#3498db', '#2ecc71', '#ff6b9d'];
  const gondBottom: [number, number, number] = [gx, gy - 0.24, gz];
  // Tali utama SELALU menyambung: beat 18 lewat PERSIS kedua
  // tangan asli hero; terikat lewat sag ke pasak; putus lewat
  // sag ke ujung rendah berkain merah.
  const ropePts: [number, number, number][] = shot === 18 && hero?.hands
    ? [gondBottom, handWorld(hero, 'l'), handWorld(hero, 'r'), STAKE]
    : [gondBottom, b.ropeMid, b.ropeEnd];
  return (<>
    {/* pasak tertancap tanah + gundukan + bayangan kontak */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[STAKE[0], 0.045, STAKE[2]]}
      renderOrder={2}>
      <circleGeometry args={[0.36, 22]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.3} depthWrite={false} />
    </mesh>
    <group position={[STAKE[0], 0, STAKE[2]]}>
      <Ball p={[0, 0.02, 0]} r={0.34} color="#8a6a45" sy={0.3} />
      <Cone p={[0, 0.12, 0]} r={0.15} h={0.36} color="#8a5a33" rx={Math.PI} />
      <Cyl p={[0, 0.25, 0]} r={0.085} h={0.5} color="#6b4a2b" />
      <mesh position={[0, STAKE[1], 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.12, 0.04, 10, 20]} />
        <meshStandardMaterial color="#5d4037" roughness={0.95} />
      </mesh>
      <Ball p={[0, 0.52, 0]} r={0.1} color="#a9713f" />
    </group>
    {/* selubung garis warna penuh mengelilingi */}
    <group position={[cx, cy, cz]} rotation={[0, 0.31, b.tilt]} scale={[1, 1.12, 1]}>
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[BALLOON_R, 6, 16,
            (i * Math.PI) / 5, Math.PI / 5 + 0.012]} />
          <meshStandardMaterial color={stripes[i % 5]} roughness={0.8} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[BALLOON_R * 0.995, 0.022, 8, 40]} />
        <meshStandardMaterial color="#ffffff" roughness={0.8} />
      </mesh>
    </group>
    <Ball p={[cx - 0.3, cy + 0.34, cz + 0.56]} r={0.15} color="#ffffff"
      opacity={0.28} sy={1.3} />
    {/* rok kerucut selubung -> mulut gondola */}
    <mesh position={[cx, cy - BALLOON_R * 1.12 - 0.1, cz]} rotation={[0, 0, b.tilt]}>
      <cylinderGeometry args={[0.4, 0.17, 0.42, 18]} />
      <meshStandardMaterial color="#a63d2f" roughness={0.85} />
    </mesh>
    {/* tali selubung -> gondola (4 sudut keranjang) */}
    {[[-0.3, -0.23], [0.3, -0.23], [-0.3, 0.23], [0.3, 0.23]].map(([dx, dz], i) => (
      <RopeSeg key={i} a={[cx + dx * 0.55, cy - BALLOON_R * 1.12 - 0.26, cz + dz * 0.55]}
        b={[gx + dx, gy + 0.26, gz + dz]} r={0.024} />
    ))}
    {/* gondola keranjang besar berpalang + karung pasir */}
    <group position={[gx, gy, gz]} rotation={[0, 0, b.tilt * 0.7]}>
      <Box p={[0, 0, 0]} s={[0.66, 0.46, 0.54]} color="#a9713f" />
      <Box p={[0, 0.2, 0]} s={[0.72, 0.09, 0.6]} color="#8a5a33" />
      <Box p={[0, -0.18, 0]} s={[0.7, 0.08, 0.58]} color="#8a5a33" />
      {[-0.22, 0, 0.22].map((dx) => (
        <Box key={dx} p={[dx, 0, 0.285]} s={[0.09, 0.44, 0.03]} color="#8a5a33" />
      ))}
      <Ball p={[-0.42, -0.05, 0]} r={0.15} color="#c9a86a" sy={1.25} />
      <Ball p={[0.42, -0.05, 0]} r={0.15} color="#c9a86a" sy={1.25} />
      <Ball p={[-0.15, 0.32, 0]} r={0.13} color="#f7c948" emissive="#d4a017" />
      <Ball p={[0.16, 0.32, 0.05]} r={0.13} color="#ff6b9d" />
    </group>
    {/* tali utama menyambung (pasak / ujung rendah / tangan hero) */}
    {ropePts.slice(0, -1).map((a, i) => (
      <RopeSeg key={'rope' + i} a={a} b={ropePts[i + 1]} r={0.028} />
    ))}
    {/* ujung tali putus: simpul + kain merah berkibar agar
        gag tali rendah terbaca; sisa tali melingkar di tanah
        samping pasak, tersambung ke pasak */}
    {!b.tied && <>
      <Ball p={b.ropeEnd} r={0.085} color="#5d4037" />
      <Box p={[b.ropeEnd[0] + 0.14, b.ropeEnd[1] - 0.05, b.ropeEnd[2]]}
        s={[0.26, 0.17, 0.03]} color="#e74c3c"
        rz={Math.sin(t * 6) * 0.25} ry={Math.sin(t * 4.3) * 0.4} />
      <RopeSeg a={STAKE} b={[STAKE[0] + 0.34, 0.07, STAKE[2] + 0.26]} r={0.026} />
      <mesh position={[STAKE[0] + 0.42, 0.06, STAKE[2] + 0.32]}
        rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.17, 0.04, 10, 24]} />
        <meshStandardMaterial color="#5d4037" roughness={0.95} />
      </mesh>
    </>}
    {shot === 18 && hero?.hands && <>
      <Ball p={handWorld(hero, 'l')} r={0.07} color="#5d4037" />
      <Ball p={handWorld(hero, 'r')} r={0.07} color="#5d4037" />
    </>}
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
      {/* menara alarm BESAR: lonceng + lampu merah + lengkung bunyi */}
      <group position={[1.38, 0, -3.1]}>
        <Box p={[0, 1.05, 0]} s={[0.38, 2.1, 0.38]} color="#46538a" />
        <Box p={[0, 2.32, 0]} s={[1.1, 0.16, 0.8]} color="#a63d2f" />
        <Cone p={[0, 1.98, 0.12]} r={0.42} h={0.64} color="#f7c948" rx={Math.PI} />
        <Ball p={[0, 1.66, 0.12]} r={0.15} color="#e67e22" />
        <Ball p={[0, 2.58, 0.12]} r={0.22 + Math.sin(t * 10) * 0.04}
          color="#e74c3c" emissive="#ff2d20" />
      </group>
      <SoundArcs p={[1.54, 2.0, -2.85]} t={t} color="#ffb400" s={0.95} />
      <SoundArcs p={[1.02, 2.0, -2.85]} t={t} color="#ffb400" s={-1.0} />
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
    case 4: { const baker = byWho('dad'); return (<>{signs}
      {/* tukang roti: celemek kecil torso + nampan JELAS DI
          ATAS KEPALA (y2,02, celah 0,12 dari ubun-ubun dad
          1,90) dipegang dua tangan asli tegak di bawah
          tepinya (target IK y1,94), wajah utuh di bawah */}
      {baker && <CastGroup c={baker}>
        <Box p={[0, 1.0, 0.31]} s={[0.52, 0.56, 0.06]} color="#ffffff" />
        <Box p={[0, 1.24, 0.32]} s={[0.52, 0.09, 0.04]} color="#e67e22" />
        <group position={[0, 2.02, 0.12]}
          rotation={[Math.sin(t * 5) * 0.03, 0, Math.sin(t * 4.1) * 0.04]}>
          <Box p={[0, 0, 0]} s={[0.92, 0.07, 0.46]} color="#8d959e" />
          <Box p={[0, -0.055, 0]} s={[0.98, 0.04, 0.52]} color="#6e767f" />
          {[-0.3, 0, 0.3].map((dx, i) => (
            <Ball key={i} p={[dx, 0.14 + Math.abs(Math.sin(t * 5 + i * 2.1)) * 0.02, 0]}
              r={0.14} color="#e8a856" sy={0.75} />
          ))}
        </group>
      </CastGroup>}
    </>); }
    case 5: return (<>{signs}</>);
    case 6: return (<>{signs}
      {/* polisi beridentitas rompi biru + lencana emas (tanpa
          topi), kedua tangan tegak mengatur; kendaraan berhenti */}
      {dad && <CastGroup c={dad}>
        <Box p={[0, 0.95, 0.3]} s={[0.64, 0.72, 0.07]} color="#1d4e9e" />
        <Box p={[0, 0.8, 0.36]} s={[0.64, 0.11, 0.04]} color="#f7c948" />
        <Ball p={[-0.18, 1.12, 0.38]} r={0.09} color="#ffd93b" emissive="#ffb400" />
      </CastGroup>}
      <Car p={[-1.7, 0, -4.3]} color="#e74c3c" />
      <Car p={[1.75, 0, -4.3]} color="#3498db" />
      <Car p={[0.1, 0, -5.6]} color="#f7c948" />
      {/* rambu berhenti KECIL di antara polisi dan anak,
          tidak menutup wajah siapa pun (cek simulasi) */}
      <group position={[0.3, 0, -1.15]}>
        <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#6b4a2b" />
        <Cyl p={[0, 1.18, 0]} r={0.32} h={0.07} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 1.18, 0.06]} s={[0.44, 0.14, 0.03]} color="#ffffff" />
      </group>
    </>);
    case 7: return (<>{signs}
      <group position={[-1.62, 0, -2.35]}>
        <Box p={[0, 0.5, 0]} s={[0.1, 1.0, 0.1]} color="#6b4a2b" />
        <mesh position={[0, 1.2, 0.06]}><ringGeometry args={[0.34, 0.45, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 1.2, 0.08]} s={[0.82, 0.13, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Flag p={[1.62, 0, -2.3]} color="#5d6d9e" t={t} i={4} />
    </>);
    case 8: return (<>{signs}
      {/* lengkung pegal di samping bahu hero (bukan di wajah) */}
      {hero && <SoundArcs p={[hero.p[0] + 0.82, 0.72, hero.p[2] + 0.1]} t={t} color="#b9c6d2" s={0.85} />}
      {hero && <SoundArcs p={[hero.p[0] - 0.82, 0.72, hero.p[2] + 0.1]} t={t} color="#b9c6d2" s={-0.85} />}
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
      {signs}
    </>);
    case 10: return (<>{signs}</>);
    case 11: return (<>{signs}
      <FestivalBalloon shot={shot} t={t} hero={hero} />
      <Flag p={[-1.62, 0, -1.7]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.62, 0, -1.7]} color="#f7c948" t={t} i={6} />
    </>);
    case 12: case 13: case 15: case 16: return (<>{signs}
      <FestivalBalloon shot={shot} t={t} hero={hero} />
    </>);
    case 14: return (<>{signs}
      {/* polisi melompat tetap berompi+lencana */}
      {dad && <CastGroup c={dad}>
        <Box p={[0, 0.95, 0.3]} s={[0.64, 0.72, 0.07]} color="#1d4e9e" />
        <Box p={[0, 0.8, 0.36]} s={[0.64, 0.11, 0.04]} color="#f7c948" />
        <Ball p={[-0.18, 1.12, 0.38]} r={0.09} color="#ffd93b" emissive="#ffb400" />
      </CastGroup>}
      <FestivalBalloon shot={shot} t={t} hero={hero} />
    </>);
    case 17: return (<>{signs}
      {/* lampu ide BERTIANG di kiri hero (tidak melayang) */}
      <group position={[-1.22, 0, -1.35]}>
        <Cyl p={[0, 1.0, 0]} r={0.055} h={2.0} color="#3d4451" />
        <Cyl p={[0, 0.06, 0]} r={0.2} h={0.12} color="#2c3e50" />
        <Ball p={[0, 2.22 + Math.sin(t * 3) * 0.03, 0]} r={0.22}
          color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, 1.94, 0]} s={[0.15, 0.15, 0.15]} color="#8d959e" />
        {[-0.5, 0, 0.5].map((rz, i) => (
          <Box key={i} p={[Math.sin(rz) * 0.4, 2.22 + Math.cos(rz) * 0.4, 0]}
            s={[0.06, 0.18, 0.06]} color="#ffd93b" rz={-rz} />
        ))}
      </group>
      <FestivalBalloon shot={shot} t={t} hero={hero} />
    </>);
    case 18: return (<>{signs}
      <FestivalBalloon shot={shot} t={t} hero={hero} />
    </>);
    case 19: return (<>{signs}
      <FestivalBalloon shot={shot} t={t} hero={hero} />
      <Flag p={[-1.62, 0, -2.3]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.62, 0, -2.3]} color="#f7c948" t={t} i={8} />
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[i % 2 ? 1.5 + (i * 37 % 10) / 16 : -2.15 - (i * 37 % 10) / 20,
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.2 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
    </>);
    case 20: return (<>{signs}
      <FestivalBalloon shot={shot} t={t} hero={hero} />
    </>);
    default: return null;
  }
};
