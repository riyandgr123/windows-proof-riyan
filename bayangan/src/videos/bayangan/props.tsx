// Prop RELEVAN per beat naskah (rebuild 23 Des). Semua prop berada di
// zona aman frame (|x| <= 2.1, latar z -3.4..-1.8 atau foreground dekat
// hero) agar tidak terpotong komposisi. Teks papan = canvas texture
// menghadap kamera, huruf besar terbaca di still.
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
export const Cone = ({ p, r, h, color, rx = 0, rz = 0, opacity }: any) => (
  <mesh position={p} rotation={[rx, 0, rz]}>
    <coneGeometry args={[r, h, 18]} />
    <meshStandardMaterial color={color} roughness={0.85} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);

// Papan teks besar terbaca: lines = baris teks, bg/fg kontras tinggi.
export const TextSign = ({ p, lines, w = 2.4, bg = '#fff3d6', fg = '#b3392e', ry = 0, post = true }: any) => {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = Math.round(1024 * (lines.length * 0.42 + 0.22));
    const g = cv.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
    g.strokeStyle = fg; g.lineWidth = 30; g.strokeRect(15, 15, cv.width - 30, cv.height - 30);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    // Auto-fit terukur: rumus lama menebak lebar huruf -> teks meluber
    // keluar canvas ("JANGAN BERHENTI" jadi "ANGAN BERHEN"). Ukur nyata.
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
      {/* tiang sampai tanah (dulu melayang, cast tampak menembusnya) */}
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

const Cat = ({ t }: any) => {
  // Kucing jalan ke mangkuk di foreground kanan; bayangannya sampai duluan.
  const k = Math.min(1, t / 2.6);
  const x = 0.02 + k * 0.3, z = -0.85 + k * 1.55;
  const step = Math.sin(t * 7);
  return (
    <group>
      {/* bayangan kucing memanjang mendahului, kepala bayangan menyentuh mangkuk */}
      <group position={[x, 0.075, z]} rotation={[0, -0.32, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.85]}>
          <planeGeometry args={[0.34, 1.7]} />
          <meshBasicMaterial color="#171733" transparent opacity={0.78} depthWrite={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 1.78]}>
          <circleGeometry args={[0.21, 20]} />
          <meshBasicMaterial color="#171733" transparent opacity={0.78} depthWrite={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0.5]} position={[-0.13, 0.005, 1.95]}>
          <planeGeometry args={[0.1, 0.3]} />
          <meshBasicMaterial color="#171733" transparent opacity={0.78} depthWrite={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, -0.5]} position={[0.13, 0.005, 1.95]}>
          <planeGeometry args={[0.1, 0.3]} />
          <meshBasicMaterial color="#171733" transparent opacity={0.78} depthWrite={false} />
        </mesh>
      </group>
      <group position={[x, 0.34 + Math.abs(step) * 0.035, z]} rotation={[0, -0.32, 0]}>
        <Box p={[0, 0, 0]} s={[0.42, 0.36, 0.72]} color="#f39c3c" />
        <Box p={[0, 0.16, 0.48]} s={[0.4, 0.38, 0.36]} color="#f7b25c" />
        <Cone p={[-0.13, 0.45, 0.44]} r={0.11} h={0.24} color="#f39c3c" />
        <Cone p={[0.13, 0.45, 0.44]} r={0.11} h={0.24} color="#f39c3c" />
        <Ball p={[-0.1, 0.2, 0.67]} r={0.045} color="#20202c" />
        <Ball p={[0.1, 0.2, 0.67]} r={0.045} color="#20202c" />
        <Ball p={[0, 0.1, 0.67]} r={0.04} color="#e5638c" />
        {[-0.14, 0.14].map((lx) => [0.24, -0.24].map((lz, j) => (
          <Box key={`${lx}-${lz}`} p={[lx, -0.3, lz]} s={[0.12, 0.34, 0.12]} color="#e8892e"
            rx={step * 0.55 * ((lx > 0) === (j === 0) ? 1 : -1)} />
        )))}
        <Box p={[0, 0.22, -0.55]} s={[0.1, 0.1, 0.55]} color="#f39c3c" rx={-0.7 + Math.sin(t * 5) * 0.25} />
      </group>
      {/* mangkuk + ikan di titik bayangan tiba */}
      <group position={[0.6, 0, 1.28]}>
        <Cyl p={[0, 0.13, 0]} r={0.36} h={0.26} color="#e74c3c" />
        <Cyl p={[0, 0.27, 0]} r={0.31} h={0.05} color="#f7c948" />
        <Ball p={[0.05, 0.34, 0]} r={0.17} color="#7fb3d5" sy={0.45} />
        <Cone p={[-0.22, 0.34, 0]} r={0.11} h={0.22} color="#5d8fb5" rz={Math.PI / 2} />
        <Ball p={[0.16, 0.37, 0.08]} r={0.035} color="#20202c" />
      </group>
    </group>
  );
};

const SwitchBox = ({ t, shot }: any) => {
  // Saklar darurat besar di kanan; shot 16 berdenyut menyala, shot 17 tuas
  // ditarik hero (rotasi) lalu lampu kota menyala.
  const pulled = shot === 17 ? Math.min(1, Math.max(0, (t - 1.5) / 0.45)) : 0;
  const glow = shot === 16 ? 0.75 + Math.sin(t * 5) * 0.45 : shot === 17 ? 1.4 : 0.5;
  return (
    <group position={[0.72, 0, -0.95]} rotation={[0, -0.18, 0]}>
      <Box p={[0, 1.25, 0]} s={[1.18, 2.5, 0.55]} color="#c0392b" />
      <Box p={[0, 1.25, 0.3]} s={[0.98, 2.28, 0.05]} color="#96281b" />
      <Ball p={[0, 2.12, 0.36]} r={0.2} color="#ffd93b" emissive="#ffb400" />
      <group position={[0, 1.3, 0.46]} rotation={[0, 0, -0.75 + pulled * 1.5]}>
        <Box p={[0, 0.5, 0]} s={[0.17, 1.05, 0.17]} color="#f1c40f" emissive="#f39c12" />
        <Ball p={[0, 1.06, 0]} r={0.21} color="#ffe66d" emissive="#ffcf2e" />
      </group>
      <mesh position={[0, 1.35, 0.34]}>
        <ringGeometry args={[0.52 + glow * 0.1, 0.62 + glow * 0.1, 32]} />
        <meshBasicMaterial color="#ffd93b" transparent opacity={0.55 + glow * 0.2} />
      </mesh>
      <TextSign p={[0, 2.82, 0.34]} lines={['SAKLAR', 'DARURAT']} w={1.0} bg="#c0392b" fg="#ffffff" post={false} />
    </group>
  );
};

export const BeatProps = ({ shot, t, live, lit }: any) => {
  const byWho = (w: string) => live.find((c: any) => c.who === w);
  const hero = byWho('kid');
  switch (shot) {
    case 1: return (<>
      <TextSign p={[0, 3.0, -2.8]} lines={['JANGAN', 'BERHENTI!']} w={2.35} />
      <Flag p={[-1.78, 0, -2.3]} color="#e74c3c" t={t} i={0} />
      <Flag p={[1.78, 0, -2.3]} color="#3498db" t={t} i={1} />
    </>);
    case 2: { const sam = byWho('sam'); return (<>
      {/* sam membeku dalam balok es, matahari terbenam besar di latar */}
      <Ball p={[1.15, 2.5, -4.0]} r={0.95} color="#ff8c42" emissive="#ff7b2e" />
      {sam && <group position={[sam.p[0], 0, sam.p[2]]}>
        <Box p={[0, 0.95, 0]} s={[1.25, 1.95, 1.05]} color="#bfe8ff" opacity={0.42} />
        <Box p={[0, 1.98, 0]} s={[1.05, 0.18, 0.9]} color="#e8f7ff" opacity={0.75} />
        {[-0.4, 0, 0.4].map((dx, i) => <Ball key={i} p={[dx, 2.2 + Math.sin(t * 2 + i * 2) * 0.08, 0.2]} r={0.09} color="#ffffff" />)}
      </group>}
      <TextSign p={[-0.72, 2.95, -2.7]} lines={['MEMBEKU!']} w={1.9} bg="#dff3ff" fg="#2471a3" />
    </>); }
    case 3: { const dad = byWho('dad'); return (<>
      <TextSign p={[0.38, 3.0, -2.8]} lines={['KANTOR', 'POS']} w={2.1} bg="#2471a3" fg="#ffffff" />
      {/* kotak pos merah foreground kanan */}
      <group position={[1.16, 0, 0.92]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.58, 0]} s={[0.6, 0.98, 0.48]} color="#c0392b" />
        <Box p={[0, 1.14, 0]} s={[0.7, 0.16, 0.56]} color="#96281b" />
        <Box p={[0, 0.92, 0.29]} s={[0.5, 0.09, 0.04]} color="#20202c" />
        <Box p={[0.1, 1.02, 0.3]} s={[0.42, 0.28, 0.03]} color="#ffffff" rz={0.18} />
      </group>
      {/* tas surat + amplop mengikuti pak pos */}
      {dad && <group position={[dad.p[0] + 0.72, 0.8 + Math.abs(Math.sin(dad.phase * Math.PI)) * 0.05, dad.p[2] + 0.15]} rotation={[0, 0, Math.sin(dad.phase * Math.PI) * 0.12]}>
        <Box p={[0, 0, 0]} s={[0.62, 0.55, 0.3]} color="#8a5a33" />
        <Box p={[-0.12, 0.36, 0]} s={[0.44, 0.3, 0.04]} color="#ffffff" rz={-0.22} />
        <Box p={[0.16, 0.38, 0.03]} s={[0.44, 0.3, 0.04]} color="#fff3d6" rz={0.2} />
        <Ball p={[0.16, 0.44, 0.06]} r={0.06} color="#e74c3c" />
      </group>}
      {/* jejak amplop di jalan */}
      {[-1.4, -0.4, 0.6].map((z, i) => <Box key={i} p={[-0.15 + i * 0.22, 0.09, z]} s={[0.4, 0.03, 0.27]} color="#ffffff" ry={i * 0.5} />)}
    </>); }
    case 4: return (<>
      {/* garis finish + spanduk + lintasan balap */}
      <TextSign p={[0, 2.82, -2.8]} lines={['BALAPAN', 'BAYANGAN']} w={2.35} bg="#1e8449" fg="#ffffff" />
      {[-0.68, -0.23, 0.23, 0.68].map((x, i) => (
        <Box key={i} p={[x, 0.055, -0.4]} s={[0.09, 0.02, 5.6]} color="#ffffff" opacity={0.85} />
      ))}
      <group position={[0, 0, 2.55]}>
        {Array.from({ length: 8 }, (_, i) => (
          <Box key={i} p={[-1.4 + i * 0.4, 0.07, (i % 2) * 0.42]} s={[0.4, 0.03, 0.42]} color={i % 2 ? '#20202c' : '#ffffff'} />
        ))}
      </group>
      <Flag p={[-1.68, 0, 2.55]} color="#20202c" t={t} i={2} />
      <Flag p={[1.68, 0, 2.55]} color="#ffffff" t={t} i={3} />
      {/* piala di kanan finish */}
      <group position={[1.5, 0, -2.25]}>
        <Cyl p={[0, 0.72, 0]} r={0.3} h={0.5} color="#f7c948" emissive="#d4a017" />
        <Box p={[0, 0.34, 0]} s={[0.16, 0.3, 0.16]} color="#d4a017" />
        <Box p={[0, 0.14, 0]} s={[0.55, 0.14, 0.55]} color="#8a5a33" />
        <Ball p={[0, 1.12, 0]} r={0.13} color="#ffe66d" emissive="#ffcf2e" />
      </group>
    </>);
    case 5: return <Cat t={t} />;
    case 6: return (<>
      {/* gedung sekolah: dinding, pintu kelas terbuka, papan SEKOLAH, jam */}
      <group position={[0, 0, -3.5]}>
        <Box p={[0, 1.9, 0]} s={[5.6, 3.8, 0.5]} color="#f5d7a1" />
        <Box p={[0, 4.05, 0]} s={[6.1, 0.55, 0.9]} color="#a63d2f" />
        <Box p={[0, 1.05, 0.28]} s={[1.25, 2.1, 0.1]} color="#4a2f1d" />
        <Box p={[-1.02, 1.05, 0.3]} s={[0.62, 2.1, 0.08]} color="#7a4a2b" ry={0.12} />
        {[-2.1, 2.1].map((x) => <Box key={x} p={[x, 2.35, 0.28]} s={[1.15, 1.15, 0.08]} color="#dff3ff" />)}
        <Cyl p={[1.6, 3.25, 0.32]} r={0.42} h={0.09} color="#ffffff" rx={Math.PI / 2} />
        <Box p={[1.6, 3.38, 0.38]} s={[0.07, 0.3, 0.04]} color="#20202c" />
        <Box p={[1.72, 3.25, 0.38]} s={[0.26, 0.07, 0.04]} color="#20202c" />
      </group>
      <TextSign p={[0, 3.32, -3.12]} lines={['SEKOLAH']} w={2.3} bg="#2471a3" fg="#ffffff" post={false} />
      {/* bangku murid */}
      {[-1.14, 1.14].map((x) => (
        <group key={x} position={[x, 0, 0.22]}>
          <Box p={[0, 0.52, 0]} s={[0.82, 0.12, 0.55]} color="#a9713f" />
          <Box p={[0, 0.24, 0.18]} s={[0.74, 0.5, 0.1]} color="#8a5a33" />
          <Box p={[-0.2, 0.66, 0]} s={[0.42, 0.05, 0.32]} color="#ffffff" ry={0.15} />
        </group>
      ))}
      {/* tas guru di tangan mrsgreen */}
      {byWho('mrsgreen') && <Box p={[byWho('mrsgreen').p[0] + 0.7, 0.78, byWho('mrsgreen').p[2] - 0.12]} s={[0.5, 0.62, 0.28]} color="#5d4037" />}
    </>);
    case 7: return (<>
      <TextSign p={[0, 3.0, -2.8]} lines={['JANGAN', 'BERHENTI!']} w={2.35} />
      {/* bintang benturan bayangan menabrak sam */}
      {byWho('sam') && <group position={[byWho('sam').p[0] - 0.72, 1.62, byWho('sam').p[2] - 0.3]} rotation={[0, 0, t * 2.2]}>
        {[0, 1, 2, 3].map((i) => <Box key={i} p={[0, 0, 0]} s={[0.16, 1.05, 0.1]} color="#ffd93b" emissive="#ffb400" rz={i * Math.PI / 4} />)}
        <Ball p={[0, 0, 0.05]} r={0.2} color="#ff8c42" emissive="#ff7b2e" />
      </group>}
      <Flag p={[1.78, 0, -2.2]} color="#e74c3c" t={t} i={4} />
    </>);
    case 8: return (<>
      {/* garis ukur sepuluh langkah: penanda langkah warga vs hero */}
      {Array.from({ length: 5 }, (_, i) => (
        <Box key={i} p={[0, 0.06, -1.9 + i * 0.85]} s={[2.6, 0.02, 0.1]} color="#ffffff" opacity={0.55} />
      ))}
      <TextSign p={[0, 2.95, -2.8]} lines={['10 LANGKAH']} w={2.2} bg="#5d6d9e" fg="#ffffff" />
    </>);
    case 9: return (<>
      {/* balon ejekan di atas teman-teman */}
      {[-0.8, 0.8].map((x, i) => (
        <group key={x} position={[x, 2.72 + Math.sin(t * 3 + i * 2) * 0.09, -0.95]}>
          <Ball p={[0, 0, 0]} r={0.54} color="#ffffff" sy={0.78} sz={0.42} />
          <Cone p={[0, -0.52, 0]} r={0.15} h={0.32} color="#ffffff" rx={Math.PI} />
          <TextSign p={[0, 0.02, 0.3]} lines={[i ? 'HA HA!' : 'PENGECUT!']} w={i ? 0.85 : 1.18} bg="#ffffff" fg="#b3392e" post={false} />
        </group>
      ))}
    </>);
    case 10: { const mom = byWho('mom'); return (<>
      {/* teras rumah nenek: bangku, pot bunga, lampu hangat */}
      <group position={[-1.45, 0, -2.5]}>
        <Box p={[0, 0.45, 0]} s={[1.7, 0.16, 0.62]} color="#8a5a33" />
        <Box p={[0, 0.95, -0.3]} s={[1.7, 0.85, 0.12]} color="#a9713f" />
        {[-0.7, 0.7].map((x) => <Box key={x} p={[x, 0.2, 0.18]} s={[0.14, 0.42, 0.14]} color="#6b4a2b" />)}
      </group>
      {[1.5, -1.55].map((x, i) => (
        <group key={x} position={[x, 0, -1.2 + i * 1.6]}>
          <Cyl p={[0, 0.3, 0]} r={0.34} h={0.6} color="#c0392b" />
          <Ball p={[0, 0.85, 0]} r={0.42} color="#3f9e57" />
          {[-0.25, 0.2, 0].map((dx, j) => <Ball key={j} p={[dx, 1.05 + (j % 2) * 0.16, 0.25]} r={0.13} color={['#ff6b9d', '#ffd93b', '#ff8c42'][j]} />)}
        </group>
      ))}
      {/* tongkat + selendang nenek mengikuti mom */}
      {mom && <>
        <Box p={[mom.p[0] + 0.72, 0.62, mom.p[2] + 0.28]} s={[0.09, 1.3, 0.09]} color="#6b4a2b" rz={0.16 + Math.sin(mom.phase * Math.PI) * 0.1} />
        <Box p={[mom.p[0], 1.04, mom.p[2] - 0.14]} s={[0.94, 0.34, 0.56]} color="#c39bd3" />
      </>}
    </>); }
    case 11: return (<>
      <TextSign p={[0, 3.22, -3.55]} lines={['FESTIVAL', 'LAMPION']} w={2.15} bg="#7a3b5e" fg="#ffe66d" />
      <Flag p={[-1.82, 0, -1.9]} color="#ff6b9d" t={t} i={5} />
      <Flag p={[1.82, 0, -1.9]} color="#4ecdc4" t={t} i={6} />
    </>);
    case 12: return (<>
      {/* senter hero: kerucut cahaya + lingkaran terang di jalan */}
      {hero && <group position={[hero.p[0] + 0.68, 0.92, hero.p[2] + 0.42]}>
        <Cyl p={[0, 0, 0]} r={0.11} h={0.34} color="#f7c948" rx={Math.PI / 2.4} />
        <Cone p={[0.1, -0.28, 0.95]} r={0.75} h={1.9} color="#ffe9a8" rx={-Math.PI / 2.25} opacity={0.34} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.18, -0.9, 1.75]}>
          <circleGeometry args={[0.72, 24]} />
          <meshBasicMaterial color="#ffe9a8" transparent opacity={0.5} depthWrite={false} />
        </mesh>
      </group>}
      <TextSign p={[0, 3.22, -3.55]} lines={['FESTIVAL', 'LAMPION']} w={2.15} bg="#3a3f66" fg="#d7ddff" />
    </>);
    case 13: return (<>
      {/* garis gerak panik putih menyilang */}
      {[-1.5, -0.6, 0.5, 1.5].map((x, i) => (
        <Box key={i} p={[x + Math.sin(t * 6 + i * 2) * 0.14, 2.25 + (i % 2) * 0.55, -2.3]} s={[0.85, 0.09, 0.06]} color="#ffffff" opacity={0.75} rz={(i % 2 ? -1 : 1) * 0.5} />
      ))}
      <TextSign p={[0, 3.22, -3.55]} lines={['FESTIVAL', 'LAMPION']} w={2.15} bg="#3a3f66" fg="#d7ddff" />
    </>);
    case 14: { const dad = byWho('dad'); return (<>
      {/* podium wali kota + megafon + tanda tanya warga bingung */}
      <group position={[-0.55, 0, -1.28]}>
        <Box p={[0, 0.55, 0]} s={[0.95, 1.1, 0.65]} color="#5d6d9e" />
        <Box p={[0, 1.16, 0]} s={[1.08, 0.14, 0.8]} color="#46538a" />
        <Ball p={[0, 0.62, 0.37]} r={0.24} color="#f7c948" emissive="#d4a017" />
      </group>
      {dad && <group position={[dad.p[0] + 0.68, 1.66, dad.p[2] + 0.42]} rotation={[0, 0.35, 0]}>
        <Cone p={[0, 0, 0.22]} r={0.34} h={0.62} color="#e74c3c" rx={Math.PI / 2} />
        <Cyl p={[0, 0, -0.16]} r={0.1} h={0.24} color="#96281b" rx={Math.PI / 2} />
      </group>}
      {[-1.08, 1.08].map((x, i) => (
        <TextSign key={x} p={[x, 2.92 + Math.sin(t * 3.4 + i * 2) * 0.08, -1.35]} lines={['?']} w={0.62} bg="#ffffff" fg="#2471a3" post={false} />
      ))}
    </>); }
    case 15: { const nina = byWho('nina'); return (<>
      {/* air mata adik jatuh berulang */}
      {nina && [-0.16, 0.16].map((dx, i) => (
        <Ball key={i} p={[nina.p[0] + dx, 1.35 - ((t * 0.9 + i * 0.5) % 1) * 0.85, nina.p[2] + 0.34]} r={0.075} color="#7fd4ff" emissive="#4db8ff" sy={1.35} />
      ))}
      {/* close-up emosional: papan festival sengaja dilepas (terpotong
          di shot dekat), lokasi terbaca dari kios+lampion padam set.tsx */}
    </>); }
    case 16: return (<>
      <SwitchBox t={t} shot={16} />
      {/* panah cahaya dari bayangan hero ke saklar */}
      <group position={[0.28, 0.16, -0.35]} rotation={[0, -0.72, 0]}>
        <Box p={[0, 0, 0]} s={[0.13, 0.06, 1.3]} color="#ffd93b" emissive="#ffb400" />
        <Cone p={[0, 0, 0.82]} r={0.21} h={0.42} color="#ffd93b" rx={Math.PI / 2} />
      </group>
    </>);
    case 17: return (<>
      <SwitchBox t={t} shot={17} />
      {/* ledakan cahaya saat kota menyala lagi */}
      {t > 1.7 && Array.from({ length: 10 }, (_, i) => {
        const a = i / 10 * Math.PI * 2, r = 0.7 + Math.min(1.6, (t - 1.7) * 1.5);
        return <Ball key={i} p={[0.72 + Math.cos(a) * r, 1.9 + Math.sin(a) * r * 0.75, -0.55]} r={0.11} color="#ffe66d" emissive="#ffcf2e" />;
      })}
      <TextSign p={[-0.5, 3.12, -3.55]} lines={['FESTIVAL', 'LAMPION']} w={1.9} bg="#7a3b5e" fg="#ffe66d" />
    </>);
    case 18: return (<>
      {/* perisai + hati bayangan penjaga di belakang hero */}
      <group position={[1.02, 1.08 + Math.sin(t * 2) * 0.07, -1.15]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.12, 0]} s={[0.78, 0.85, 0.12]} color="#5d6d9e" />
        <Cone p={[0, -0.52, 0]} r={0.42} h={0.55} color="#46538a" rx={Math.PI} />
        <Ball p={[-0.14, 0.22, 0.1]} r={0.16} color="#e5638c" emissive="#d6336c" />
        <Ball p={[0.14, 0.22, 0.1]} r={0.16} color="#e5638c" emissive="#d6336c" />
        <Cone p={[0, -0.08, 0.1]} r={0.2} h={0.42} color="#e5638c" rx={Math.PI} />
      </group>
      {/* bintang hangat */}
      {[-1.25, -0.65, 1.25].map((x, i) => (
        <Ball key={i} p={[x, 3.45 + Math.sin(t * 2.4 + i * 2) * 0.12, -2.7]} r={0.14} color="#ffe66d" emissive="#ffcf2e" />
      ))}
    </>);
    case 19: return (<>
      <TextSign p={[-0.9, 3.05, -2.7]} lines={['TIM', 'DEPAN']} w={1.25} bg="#2471a3" fg="#ffffff" />
      <TextSign p={[0.9, 3.05, -2.7]} lines={['TIM', 'PENJAGA']} w={1.32} bg="#7a3b5e" fg="#ffe66d" />
      <Box p={[0, 1.55, -2.85]} s={[0.1, 3.1, 0.1]} color="#ffffff" opacity={0.65} />
    </>);
    default: return null;
  }
};
