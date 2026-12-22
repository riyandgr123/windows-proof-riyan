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

export const shotAt = (f: number) => {
  let s = 1;
  SHOT_START.forEach((start, i) => { if (f >= start) s = i + 1; });
  return s;
};

const CameraRig: React.FC<{ cam: [number, number, number]; fov: number }> = ({ cam, fov }) => {
  const camera = useThree((s) => s.camera) as any;
  camera.position.set(cam[0], cam[1], cam[2]);
  camera.fov = fov;
  camera.near = 0.1;
  camera.far = 100;
  camera.lookAt(0, 0.85, 0);
  camera.updateProjectionMatrix();
  return null;
};

export const Bayangan: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f);
  const take = TAKES[shot];
  const local = (f - SHOT_START[shot - 1]) / FPS;
  const az = ((take.az + (take.move === 'arc' ? local * 6 : 0)) * Math.PI) / 180;
  const r = take.radius * (1 - take.push * Math.min(local / 3, 1));
  // Karakter kit menghadap +z: kamera WAJIB di sisi +z agar wajah terlihat
  // (stills v2 kamera -z = hero tampak belakang, QC gagal).
  const cam: [number, number, number] = [Math.sin(az) * r, 1.6 + take.el / 12, Math.cos(az) * r];
  const tod = todForShot(shot);
  const bg = tod === 'rbxsoft' ? '#7ec8f7' : tod === 'golden' ? '#f2a65a' : '#101736';
  return (
    <AbsoluteFill style={{ background: bg }}>
      <ThreeCanvas
        width={720}
        height={1280}
        camera={{ position: cam, fov: take.fov, near: 0.1, far: 100 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={[bg]} />
        <CameraRig cam={cam} fov={take.fov} />
        <ambientLight intensity={tod === 'rbxnight' ? 0.35 : 0.75} />
        <directionalLight position={[4, 7, -4]} intensity={tod === 'rbxnight' ? 0.4 : 1.5} />
        {/* key light wajah 45 derajat dari kamera */}
        <pointLight position={[cam[0] + 2, 3, cam[2] * 0.65]} intensity={tod === 'rbxnight' ? 14 : 6} />
        <BayanganSet shot={shot} f={f} />
      </ThreeCanvas>
      <Audio src={staticFile('bayangan/audio-final.mp3')} />
    </AbsoluteFill>
  );
};
