// Komposisi pilot: kamera dari takes.ts, set+karakter kit dari set.tsx,
// audio VO final. Caption TIDAK di sini: ASS dibakar di master 2160x3840.
//
// PERBAIKAN stills blank biru (run 22 Des): versi pertama memakai Canvas
// @react-three/fiber polos dengan camera={{position}} tanpa lookAt.
// Kamera di z negatif menatap default -z = menjauhi set di origin, dan
// Canvas R3F polos tidak disinkronkan Remotion -> yang ter-render hanya
// background AbsoluteFill (#7ec8f7 siang / #101736 malam, persis warna
// still kosong). Sekarang: ThreeCanvas @remotion/three (jalur engine kit)
// + CameraRig yang memaksa position+lookAt(0,1,0) tiap frame.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { BayanganSet } from './set';
import { TAKES } from './takes';
import { SHOT_START, FPS } from './timeline';
import { todForShot } from './look';
import { heroAt } from './stage';

export const shotAt = (f: number) => {
  let s = 1;
  SHOT_START.forEach((start, i) => { if (f >= start) s = i + 1; });
  return s;
};

const CameraRig: React.FC<{ cam: [number, number, number]; fov: number; target: [number, number, number] }> = ({ cam, fov, target }) => {
  const camera = useThree((s) => s.camera) as any;
  camera.position.set(cam[0], cam[1], cam[2]);
  camera.fov = fov;
  camera.near = 0.1;
  camera.far = 100;
  camera.lookAt(target[0], target[1], target[2]);
  camera.updateProjectionMatrix();
  return null;
};

export const Bayangan: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f);
  const take = TAKES[shot];
  const local = (f - SHOT_START[shot - 1]) / FPS;
  // REVISI GERAK: kamera HIDUP tiap frame — azimuth drift terus (arc lebih
  // besar), push tidak berhenti di detik 3, bob handheld halus, dan kamera
  // MUNDUR mengikuti hero yang jalan ke +z (target = posisi hero hidup)
  // sehingga latar bergeser parallax, bukan slideshow.
  const hero = heroAt(shot, Math.max(0, local));
  const drift = take.move === 'arc' ? Math.sin(local * 0.8) * 3 : Math.sin(local * 0.55) * 1.8;
  const az = ((take.az + drift) * Math.PI) / 180;
  const r = take.radius * (1 - take.push * (1 - Math.exp(-local / 2.2)));
  const bobY = Math.sin(local * 2.1) * 0.045;
  const bobX = Math.sin(local * 1.37 + 1) * 0.05;
  // Karakter kit menghadap +z: kamera WAJIB di sisi +z agar wajah terlihat.
  const cam: [number, number, number] = [
    hero.p[0] * 0.25 + Math.sin(az) * r + bobX,
    1.6 + take.el / 12 + bobY,
    hero.p[2] + Math.cos(az) * r,
  ];
  const target: [number, number, number] = [hero.p[0] * 0.38, 1.02, hero.p[2] - 0.3];
  const tod = todForShot(shot);
  const bg = tod === 'rbxsoft' ? '#7ec8f7' : tod === 'golden' ? '#f2a65a' : '#18224a';
  return (
    <AbsoluteFill style={{ background: bg }}>
      <ThreeCanvas
        width={720}
        height={1280}
        camera={{ position: cam, fov: take.fov, near: 0.1, far: 100 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={[bg]} />
        <CameraRig cam={cam} fov={take.fov} target={target} />
        <ambientLight intensity={tod === 'rbxnight' ? 0.95 : 0.8} />
        {tod === 'rbxnight' && <hemisphereLight args={['#8fa8ff', '#3a2f55', 0.6]} />}
        <directionalLight position={[4, 7, -4]} intensity={tod === 'rbxnight' ? 1.05 : 1.5} />
        {/* key light wajah 45 derajat dari kamera */}
        <pointLight position={[cam[0] + 1.6, 3, cam[2] - 1.2]} intensity={tod === 'rbxnight' ? 46 : 10} distance={20} decay={1.6} />
        <BayanganSet shot={shot} f={f} />
      </ThreeCanvas>
      <Audio src={staticFile('bayangan/audio-final.mp3')} />
    </AbsoluteFill>
  );
};
