// Komposisi pilot: kamera dari takes.ts, set+karakter kit dari set.tsx,
// audio VO final. Caption TIDAK di sini: ASS dibakar di master 2160x3840.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { Canvas } from '@react-three/fiber';
import { BayanganSet } from './set';
import { TAKES } from './takes';
import { SHOT_START, FPS } from './timeline';
import { todForShot } from './look';

export const shotAt = (f: number) => {
  let s = 1;
  SHOT_START.forEach((start, i) => { if (f >= start) s = i + 1; });
  return s;
};

export const Bayangan: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f);
  const take = TAKES[shot];
  const local = (f - SHOT_START[shot - 1]) / FPS;
  const az = ((take.az + (take.move === 'arc' ? local * 6 : 0)) * Math.PI) / 180;
  const r = take.radius * (1 - take.push * Math.min(local / 3, 1));
  const cam: [number, number, number] = [Math.sin(az) * r, 1.6 + take.el / 12, -Math.cos(az) * r];
  const tod = todForShot(shot);
  const bg = tod === 'rbxsoft' ? '#7ec8f7' : tod === 'golden' ? '#f2a65a' : '#101736';
  return (
    <AbsoluteFill style={{ background: bg }}>
      <Canvas camera={{ position: cam, fov: take.fov }} gl={{ antialias: true }}>
        <ambientLight intensity={tod === 'rbxnight' ? 0.35 : 0.75} />
        <directionalLight position={[4, 7, -4]} intensity={tod === 'rbxnight' ? 0.4 : 1.5} />
        {/* key light wajah 45 derajat dari kamera */}
        <pointLight position={[cam[0] + 2, 3, cam[2] + 1]} intensity={tod === 'rbxnight' ? 14 : 6} />
        <BayanganSet shot={shot} f={f} />
      </Canvas>
      <Audio src={staticFile('bayangan/audio-final.mp3')} />
    </AbsoluteFill>
  );
};
