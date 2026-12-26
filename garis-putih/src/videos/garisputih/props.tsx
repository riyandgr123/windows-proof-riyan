// Prop RELEVAN per beat episode 06 "Semua Orang Wajib Jalan di
// Garis Putih". Bahasa visual: garis putih tebal (set.tsx),
// warga berjalan DI ATAS garis, hero bebas di rumput, bola
// merah raksasa selalu menapak + bayangan kontak.
// ANTI-VETO ep05: papan teks y<=3,1 jauh dari tepi atas frame,
// tanpa sparkle menimpa teks/wajah; topi menempel kepala
// (mengikuti posisi cast persis, tanpa spin); tidak ada objek
// melayang tanpa dipegang/menapak; yang disebut narasi tampil
// (kendaraan beat 6, nampan di tangan tukang roti beat 4,
// tongkat nenek menapak garis beat 5, peluit+klakson beat 2).
// TANPA balon kata, TANPA mulut overlay. Primitif/TextSign
// sama pilot/ep03/ep05 (terbukti render).
import React, { useMemo } from 'react';
import { ballAt, BALL_R, BALL_R18, LINE_X, LINE_W, LINE_TOP } from './stage';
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

// Penanda tua: rambut putih (kap + sanggul) + kacamata pas mata,
// digambar di posisi cast persis (menempel, ikut jalan di garis).
const Elderly = ({ p, bun = false }: any) => (
  <group position={p}>
    {/* revisi1: TANPA kap/bola putih melayang di atas kepala;
        hanya sanggul abu kecil MENEMPEL rambut belakang */}
    {bun && <Ball p={[0, 1.76, -0.25]} r={0.15} color="#d9d9d9" />}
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

// Topi petugas MENEMPEL kepala (posisi cast persis incl. baseY
// garis, tanpa spin — veto topi melayang ep05 beat 14).
const Officer = ({ c }: any) => c ? (
  <group position={[c.p[0], c.p[1], c.p[2]]}
    rotation={[(c.pitch ?? 0) + (c.lean ?? 0), c.ry ?? 0, c.roll ?? 0]}>
    {/* revisi2: brim NAIK y1,88 r0,38 z0,08 di atas mata,
        topi tetap menempel kepala (dasar tabung y1,85) */}
    <Cyl p={[0, 2.0, 0]} r={0.36} h={0.3} color="#2471a3" />
    <Cyl p={[0, 1.88, 0.08]} r={0.38} h={0.07} color="#1a5276" />
    <Ball p={[0, 2.06, 0.31]} r={0.11} color="#ffd93b" emissive="#ffb400" />
    {/* tali dagu: topi terikat, tak mungkin terlepas */}
    <Box p={[-0.34, 1.58, 0.1]} s={[0.05, 0.34, 0.05]} color="#1a5276" />
    <Box p={[0.34, 1.58, 0.1]} s={[0.05, 0.34, 0.05]} color="#1a5276" />
  </group>
) : null;

// Posisi tangan ASLI kit (dimensi per who di bawah, flex
// rotasi bahu kit + pitch badan) — hanya untuk menaruh prop
// PERSIS di tangan karakter. TIDAK ada lengan prop.
export const handPos = (c: any, flex: number, pitch = 0, side = 1): [number, number, number] => {
  // revisi2: dimensi kit ASLI per karakter (ep05), bukan
  // 1,32/0,78 seragam yang membuat kontak tangan meleset
  const dim = c.who === 'kid' ? { sh: 0.84, arm: 0.5, xo: 0.46 }
    : c.who === 'dad' ? { sh: 1.28, arm: 0.68, xo: 0.52 } : { sh: 1.05, arm: 0.58, xo: 0.48 };
  const hy = dim.sh - dim.arm * Math.cos(flex), hz = dim.arm * Math.sin(flex);
  return [c.p[0] + side * dim.xo,
    c.p[1] + hy * Math.cos(pitch) - hz * Math.sin(pitch),
    c.p[2] + hy * Math.sin(pitch) + hz * Math.cos(pitch)];
};

// Lengkung bunyi (peluit/klakson) di SAMPING sumber bunyi,
// tidak menimpa wajah/teks.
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

// Bola merah raksasa festival: badan + garis putih melingkar
// berputar sesuai gelinding, SELALU menapak (pusat y = r di
// ballAt) + bayangan kontak elips tepat di bawahnya.
const RedBall = ({ shot, t }: any) => {
  const b = ballAt(shot, t);
  const r = shot === 20 ? 0.55 : shot === 18 ? BALL_R18 : BALL_R; // revisi2 bola beat18 r0,6
  const groundY = (shot === 11 || shot === 19) ? LINE_TOP : 0;
  return (<>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[b.p[0], groundY + 0.05, b.p[2]]}
      renderOrder={2}>
      <circleGeometry args={[r * 0.92, 26]} />
      <meshBasicMaterial color="#14142b" transparent opacity={0.38} depthWrite={false} />
    </mesh>
    <group position={b.p} rotation={[b.roll, 0, 0]}>
      <Ball p={[0, 0, 0]} r={r} color="#e53935" />
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[r * 0.99, r * 0.09, 10, 36]} />
        <meshStandardMaterial color="#ffffff" roughness={0.7} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r * 0.99, r * 0.07, 10, 36]} />
        <meshStandardMaterial color="#ffd93b" roughness={0.7} />
      </mesh>
      <Ball p={[-r * 0.38, r * 0.42, r * 0.78]} r={r * 0.2} color="#ff9a94" />
    </group>
  </>);
};

// Garis putus-putus merah di tanah: jarak garis-ke-bola yang
// tak tersampai tangan/rantai warga (beat 13-15).
const GapDashes = ({ shot }: any) => {
  const x0 = LINE_X[shot] - LINE_W / 2, x1 = -1.25 + BALL_R;
  const n = 5;
  return (<>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + (x1 - x0) * (i + 0.5) / n;
      return <Box key={i} p={[x, 0.05, -2.05]} s={[0.16, 0.03, 0.16]} color="#e74c3c" />;
    })}
    {/* tanda X di ujung dekat bola */}
    <group position={[x1 - 0.28, 0.06, -2.05]}>
      <Box p={[0, 0, 0]} s={[0.5, 0.03, 0.11]} color="#e74c3c" ry={0.7} />
      <Box p={[0, 0, 0]} s={[0.5, 0.03, 0.11]} color="#e74c3c" ry={-0.7} />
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
  switch (shot) {
    case 1: return (<>
      <TextSign p={[-0.62, 2.92, -3.55]} lines={['SEMUA JALAN', 'DI GARIS PUTIH!']} w={1.85} />
      <Flag p={[-1.95, 0, -2.4]} color="#5d6d9e" t={t} i={0} />
      <Flag p={[1.85, 0, -2.4]} color="#3498db" t={t} i={1} />
    </>);
    case 2: return (<>
      <TextSign p={[-0.85, 2.95, -3.4]} lines={['KLAKSON!', 'PELUIT!']} w={1.35} bg="#f7c948" fg="#7e2418" />
      <Officer c={dad} />
      {/* revisi2: peluit KECIL tepat di TENGAH MULUT petugas
          (y1,47 = mulut dad, z+0,36 di bibir), corong merah
          menghadap kamera + ujung kuning di bibir; tangan asli
          terangkat setinggi mulut (flex 1,85), lengkung bunyi
          berawal dari peluit */}
      {dad && <>
        <group position={[dad.p[0], dad.p[1] + 1.47, dad.p[2] + 0.36]}>
          <Cone p={[0, 0, 0.1]} r={0.1} h={0.2} color="#e74c3c" rx={Math.PI / 2} />
          <Ball p={[0, 0, -0.02]} r={0.055} color="#ffd93b" emissive="#ffb400" />
          <Box p={[0, 0.09, 0.02]} s={[0.07, 0.07, 0.14]} color="#c0392b" />
        </group>
        <SoundArcs p={[dad.p[0] + 0.3, dad.p[1] + 1.56, dad.p[2] + 0.52]} t={t} />
      </>}
      {/* klakson di sepatu hero (luar garis) + lengkung bunyi */}
      {hero && <>
        <group position={[hero.p[0] + 0.34, 0.16, hero.p[2] + 0.42]}>
          <Cone p={[0, 0, 0]} r={0.17} h={0.34} color="#f39c12" rx={Math.PI / 2} />
          <Ball p={[0, 0, -0.18]} r={0.09} color="#e67e22" />
        </group>
        <SoundArcs p={[hero.p[0] + 0.55, 0.3, hero.p[2] + 0.55]} t={t + 1} color="#ffb400" />
      </>}
    </>);
    case 3: return (<>
      <TextSign p={[-0.7, 2.95, -3.45]} lines={['ANTRE', 'ROTI']} w={1.3} bg="#b5651d" fg="#ffffff" />
      {/* kios roti di ujung antrean, roti di rak kios */}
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
      {/* tukang roti DI garis: topi chef menempel + celemek;
          nampan besar di depan dada dipegang dua tangan asli
          (arms.flex 1,45), roti menapak nampan */}
      {leo && <>
        <group position={[leo.p[0], leo.p[1], leo.p[2]]}>
          {/* revisi2: topi chef TURUN MENEMPEL rambut leo
              (kepala warga pusat y~1,32 atas ~1,55): tabung
              y1,58 dasar 1,47 menyentuh rambut, kuncup y1,74
              r0,3; tali dagu terlihat; celemek + syal merah
              membedakan tukang roti */}
          <Cyl p={[0, 1.58, 0]} r={0.29} h={0.22} color="#ffffff" />
          <Ball p={[0, 1.74, 0]} r={0.3} color="#ffffff" sy={0.65} />
          <Box p={[-0.29, 1.38, 0.08]} s={[0.05, 0.34, 0.05]} color="#e8e0cc" />
          <Box p={[0.29, 1.38, 0.08]} s={[0.05, 0.34, 0.05]} color="#e8e0cc" />
          <Box p={[0, 1.02, 0.34]} s={[0.5, 0.16, 0.08]} color="#c0392b" />
          <Box p={[0, 0.55, 0.33]} s={[0.66, 0.7, 0.08]} color="#fff8e7" />
        </group>
        {/* revisi2: nampan LEBIH RENDAH+KECIL (y+0,63, lebar
            0,82 < jarak tangan +-0,48) agar kedua tangan asli
            flex 0,55 (y0,56 z+0,3 x+-0,48) terlihat memegang
            tepi samping nampan dari bawah; roti r0,13 puncak
            y~0,85 jauh di bawah dagu, wajah utuh bebas */}
        <group position={[leo.p[0], leo.p[1] + 0.63, leo.p[2] + 0.36]}
          rotation={[Math.sin(t * 5) * 0.03, 0, Math.sin(t * 4.1) * 0.04]}>
          <Box p={[0, 0, 0]} s={[0.82, 0.07, 0.42]} color="#8d959e" />
          {[-0.26, 0, 0.26].map((dx, i) => (
            <Ball key={i} p={[dx, 0.12 + Math.abs(Math.sin(t * 5 + i * 2.1)) * 0.02, 0]}
              r={0.13} color="#e8a856" sy={0.75} />
          ))}
        </group>
      </>}
    </>); }
    case 5: { const mom = byWho('mom'); return (<>
      <TextSign p={[-0.75, 2.95, -3.45]} lines={['PASAR', 'PAGI']} w={1.3} bg="#b5651d" fg="#ffffff" />
      {mom && <>
        <Elderly p={[mom.p[0], mom.p[1], mom.p[2]]} bun />
        {/* tongkat nenek: ujung MENAPAK garis putih, gagang di
            tangan asli; mengetuk mengikuti langkah */}
        <group position={[mom.p[0] + 0.5, mom.p[1], mom.p[2] + 0.3 + Math.sin(t * 3.2) * 0.12]}
          rotation={[Math.sin(t * 3.2) * 0.14, 0, 0]}>
          <Cyl p={[0, 0.5, 0]} r={0.045} h={1.0} color="#8a5a33" />
          <Ball p={[0, 1.02, 0]} r={0.09} color="#6b4a2b" />
          <Cyl p={[0, 0.03, 0]} r={0.09} h={0.07} color="#2c3e50" />
        </group>
      </>}
    </>); }
    case 6: return (<>
      <TextSign p={[-0.95, 2.95, -3.4]} lines={['LALU', 'LINTAS']} w={1.3} bg="#2471a3" fg="#ffffff" />
      <Officer c={dad} />
      {/* kendaraan BERHENTI diatur polisi di garis (wajib tampil) */}
      <Car p={[-1.75, 0, -3.7]} color="#e74c3c" />
      <Car p={[1.85, 0, -3.7]} color="#3498db" />
      <Car p={[0.1, 0, -5.1]} color="#f7c948" />
      {/* rambu berhenti di samping tangan polisi */}
      {dad && <group position={[dad.p[0] - 0.72, dad.p[1] + 1.35, dad.p[2] + 0.35]}>
        <Cyl p={[0, -0.42, 0]} r={0.045} h={0.85} color="#6b4a2b" />
        <Cyl p={[0, 0.14, 0]} r={0.34} h={0.06} color="#e74c3c" rx={Math.PI / 2} />
        <Box p={[0, 0.14, 0.05]} s={[0.44, 0.13, 0.03]} color="#ffffff" />
      </group>}
    </>);
    case 7: return (<>
      <TextSign p={[-0.35, 2.88, -3.3]} lines={['JANGAN KELUAR', 'GARIS PUTIH!']} w={1.95} />
      {/* ikon larangan di atas jejak kaki di rumput */}
      <group position={[-1.55, 0, -2.6]}>
        <Box p={[0, 0.5, 0]} s={[0.1, 1.0, 0.1]} color="#6b4a2b" />
        <mesh position={[0, 1.2, 0.06]}><ringGeometry args={[0.34, 0.45, 32]} />
          <meshBasicMaterial color="#e74c3c" /></mesh>
        <Box p={[0, 1.2, 0.08]} s={[0.82, 0.13, 0.05]} color="#e74c3c" rz={-0.7} />
      </group>
      <Flag p={[1.85, 0, -2.3]} color="#5d6d9e" t={t} i={4} />
    </>);
    case 8: return (<>
      <TextSign p={[-0.8, 2.95, -3.5]} lines={['AKU SELALU', 'JATUH…']} w={1.5} bg="#5d6d9e" fg="#ffffff" />
      {/* jejak kaki hero oleng di rumput tepi garis */}
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} p={[-0.35 + (i % 2 ? 0.28 : -0.05), 0.045, -1.3 - i * 0.5]}
          s={[0.22, 0.025, 0.4]} color="#5d8a42" opacity={0.75} ry={i % 2 ? 0.5 : -0.4} />
      ))}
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
      <TextSign p={[-0.72, 2.88, -3.35]} lines={['JALANMU SENDIRI', 'BUKAN TERSESAT']} w={1.85} bg="#fff3d6" fg="#1e8449" />
      {/* revisi1: TANPA bola hitam melayang di atas sanggul ibu */}
    </>);
    case 11: return (<>
      <TextSign p={[-0.8, 2.95, -3.5]} lines={['FESTIVAL', 'BOLA!']} w={1.4} bg="#c0392b" fg="#ffe66d" />
      <Officer c={dad} />
      <RedBall shot={shot} t={t} />
      <Flag p={[-1.95, 0, -1.7]} color="#e74c3c" t={t} i={5} />
      <Flag p={[1.95, 0, -1.7]} color="#f7c948" t={t} i={6} />
    </>);
    case 12: return (<>
      <TextSign p={[-0.75, 2.95, -3.5]} lines={['BOLA KE', 'RUMPUT!']} w={1.4} bg="#f7c948" fg="#7e2418" />
      <Officer c={dad} />
      <RedBall shot={shot} t={t} />
    </>);
    case 13: return (<>
      <TextSign p={[-0.55, 2.95, -3.7]} lines={['HANYA BISA', 'MENATAP…']} w={1.5} bg="#5d6d9e" fg="#ffffff" />
      <RedBall shot={shot} t={t} />
      <GapDashes shot={shot} />
    </>);
    case 14: return (<>
      <TextSign p={[-0.55, 2.95, -3.7]} lines={['TAK', 'SAMPAI!']} w={1.3} bg="#2471a3" fg="#ffffff" />
      <Officer c={dad} />
      <RedBall shot={shot} t={t} />
      <GapDashes shot={shot} />
    </>);
    case 15: return (<>
      <TextSign p={[-0.5, 2.95, -3.8]} lines={['RANTAI WARGA', 'TAK SAMPAI!']} w={1.6} bg="#46538a" fg="#ffffff" />
      <RedBall shot={shot} t={t} />
      <GapDashes shot={shot} />
    </>);
    case 16: return (<>
      <TextSign p={[-0.55, 2.95, -3.7]} lines={['FESTIVAL', 'BERHENTI…']} w={1.5} bg="#46538a" fg="#ffffff" />
      <Officer c={dad} />
      <RedBall shot={shot} t={t} />
    </>);
    case 17: return (<>
      {/* bohlam ide di samping kepala hero (bukan balon kata,
          tidak menimpa wajah/papan) */}
      {hero && <group position={[hero.p[0] + 0.62, 2.15 + Math.sin(t * 3) * 0.04, hero.p[2] + 0.15]}>
        <Ball p={[0, 0, 0]} r={0.16} color="#ffe66d" emissive="#ffb400" />
        <Box p={[0, -0.2, 0]} s={[0.11, 0.11, 0.11]} color="#8d959e" />
      </group>}
      <RedBall shot={shot} t={t} />
    </>);
    case 18: return (<>
      <TextSign p={[-0.7, 2.95, -3.9]} lines={['AKU DORONG', 'BOLANYA!']} w={1.45} bg="#1e8449" fg="#ffffff" />
      <RedBall shot={shot} t={t} />
    </>);
    case 19: return (<>
      <TextSign p={[-0.45, 2.9, -3.45]} lines={['SEMUA DI GARIS', 'KECUALI RAKA!']} w={2.0} bg="#fff3d6" fg="#1e8449" />
      <RedBall shot={shot} t={t} />
      <Flag p={[-1.95, 0, -2.3]} color="#2ecc71" t={t} i={7} />
      <Flag p={[1.95, 0, -2.3]} color="#f7c948" t={t} i={8} />
      {/* confetti di tepi frame saja, jauh dari papan/wajah */}
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={i} p={[(i % 2 ? 1 : -1) * (1.9 + (i * 37 % 10) / 12),
          3.6 - ((t * 1.2 + i * 29) % 34) / 10, -2.2 + (i % 4) * 0.3]}
          s={[0.12, 0.16, 0.03]} color={['#ff6b9d', '#ffd93b', '#4ecdc4', '#ff8c42'][i % 4]}
          ry={t * 2 + i} rz={t * 2.4 + i * 2} />
      ))}
    </>);
    case 20: return (<>
      <TextSign p={[-0.95, 3.0, -3.4]} lines={['TIM', 'GARIS']} w={1.3} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.95, 3.0, -3.4]} lines={['TIM', 'BEBAS']} w={1.3} bg="#c0392b" fg="#ffe66d" />
      <RedBall shot={shot} t={t} />
    </>);
    default: return null;
  }
};
