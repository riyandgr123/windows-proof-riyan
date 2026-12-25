// Komposisi sampel tukang sayur v3: DUNIA 3D (kit roblox
// riyenz30, Three.js) + karakter berdimensi overlay lembut.
// Kamera perspektif per takes.ts, cahaya siang: ambient +
// hemisphere langit/tanah + directional matahari + point wajah.
// Caption TIDAK di sini: ASS dibakar saat stills/full di workflow
// (sama persis v2). Audio VO sama (Ardi terolah, 11,70 dtk).
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { TukangSayurSet } from './set';
import { TAKES } from './takes';
import { SHOT_START, TOTAL_FRAMES, FPS } from './timeline';

export const shotAt = (f: number) => {
  let s = 1;
  SHOT_START.forEach((start, i) => { if (f >= start) s = i + 1; });
  return s;
};

const CameraRig: React.FC<{ cam: [number, number, number]; fov: number; target: [number, number, number] }> =
  ({ cam, fov, target }) => {
    const camera = useThree((s) => s.camera) as any;
    camera.position.set(cam[0], cam[1], cam[2]);
    camera.fov = fov;
    camera.near = 0.1;
    camera.far = 140;
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateProjectionMatrix();
    return null;
  };

const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const TukangSayur: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f);
  const take = TAKES[shot];
  const start = SHOT_START[shot - 1];
  const end = shot < SHOT_START.length ? SHOT_START[shot] : TOTAL_FRAMES;
  const local = Math.max(0, (f - start) / FPS);
  const dur = Math.max(0.1, (end - start) / FPS);
  const p = smooth(local / dur);
  const azDeg = lerp(take.az, take.azEnd, p)
    + (take.move === 'truck' || take.move === 'push' ? Math.sin(local * 0.55) * 1.2 : 0);
  const az = (azDeg * Math.PI) / 180;
  const radius = lerp(take.radius, take.radiusEnd, p);
  const camY = lerp(take.camY, take.camYEnd, p) + Math.sin(local * 2.1) * 0.03 * take.shake;
  const truckX = take.move === 'truck' ? (p - 0.5) * 0.55 : 0;
  // Karakter menghadap +z: kamera sisi +z agar wajah terlihat.
  const cam: [number, number, number] = [
    take.tx + Math.sin(az) * radius + truckX,
    camY,
    take.tz + Math.cos(az) * radius,
  ];
  const target: [number, number, number] = [take.tx, take.ty, take.tz];
  const bg = '#7ec8f7';
  return (
    <AbsoluteFill style={{ background: bg }}>
      <ThreeCanvas
        width={720}
        height={1280}
        camera={{ position: cam, fov: take.fov, near: 0.1, far: 140 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={[bg]} />
        <CameraRig cam={cam} fov={take.fov} target={target} />
        <ambientLight intensity={0.72} />
        <hemisphereLight args={['#bfe3ff', '#7a8a5a', 0.65]} />
        <directionalLight position={[5, 9, 3]} intensity={1.65} color="#fff2d9" />
        <pointLight position={[cam[0] + 1.6, 3.2, cam[2] - 1.4]} intensity={11} distance={22} decay={1.6} />
        <TukangSayurSet shot={shot} f={f} />
      </ThreeCanvas>
      <Audio src={staticFile('tukangsayur/audio-final.mp3')} />
    </AbsoluteFill>
  );
};
