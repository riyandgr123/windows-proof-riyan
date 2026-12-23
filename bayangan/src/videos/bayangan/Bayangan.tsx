// Komposisi pilot: sinematografi per beat dari takes.ts, set+karakter
// kit dari set.tsx, audio VO final. Caption TIDAK di sini: ASS dibakar
// di master 2160x3840.
//
// SINEMATOGRAFI REBUILD (23 Des): dulu semua beat kamera sama (az +-7,
// radius ~5.5, target hero). Sekarang tiap beat shot sendiri: close-up,
// low/high angle, crane naik/turun, orbit lebar, dolly in/out, truck
// menyamping, whip-in, dutch roll panik, wide emosional. Rumus kamera
// di sini WAJIB sama persis dengan validasi-framing.py.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { BayanganSet } from './set';
import { TAKES } from './takes';
import { SHOT_START, TOTAL_FRAMES, FPS } from './timeline';
import { todForShot } from './look';
import { heroAt } from './stage';

export const shotAt = (f: number) => {
  let s = 1;
  SHOT_START.forEach((start, i) => { if (f >= start) s = i + 1; });
  return s;
};

const CameraRig: React.FC<{ cam: [number, number, number]; fov: number; target: [number, number, number]; roll: number }> =
  ({ cam, fov, target, roll }) => {
    const camera = useThree((s) => s.camera) as any;
    camera.position.set(cam[0], cam[1], cam[2]);
    camera.fov = fov;
    camera.near = 0.1;
    camera.far = 120;
    camera.lookAt(target[0], target[1], target[2]);
    if (roll) camera.rotateZ((roll * Math.PI) / 180);
    camera.updateProjectionMatrix();
    return null;
  };

const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const Bayangan: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f);
  const take = TAKES[shot];
  const start = SHOT_START[shot - 1];
  const end = shot < 19 ? SHOT_START[shot] : TOTAL_FRAMES;
  const local = Math.max(0, (f - start) / FPS);
  const dur = Math.max(0.1, (end - start) / FPS);
  const p = smooth(local / dur); // progres shot 0..1 terease
  const hero = heroAt(shot, local);

  // Azimuth: sweep orbit/truck/crane; whip = ayunan cepat mengendap di awal.
  let azDeg = lerp(take.az, take.azEnd, p);
  if (take.move === 'whip') azDeg += -4 * Math.exp(-local * 3.2);
  if (take.move === 'handheld' || take.move === 'push') azDeg += Math.sin(local * 0.55) * 1.6;
  const az = (azDeg * Math.PI) / 180;
  const radius = lerp(take.radius, take.radiusEnd, p);
  const camY = lerp(take.camY, take.camYEnd, p);
  // Dutch roll: whip mengendap, panik (13) bertahan sepanjang beat.
  const roll = take.move === 'whip' ? take.roll * Math.exp(-local * 1.6) : take.roll * (0.35 + 0.65 * p);
  // Handheld hidup, amplitudo per beat (panik paling goyang).
  const bobY = Math.sin(local * 2.1) * 0.04 * take.shake;
  const bobX = Math.sin(local * 1.37 + 1) * 0.045 * take.shake;
  // Truck: kamera bergeser menyamping nyata -> foreground parallax kencang.
  const truckX = take.move === 'truck' ? (p - 0.5) * 1.1 : 0;
  // Karakter kit menghadap +z: kamera WAJIB di sisi +z agar wajah terlihat.
  const baseZ = hero.p[2] * take.follow;
  const cam: [number, number, number] = [
    hero.p[0] * 0.25 + Math.sin(az) * radius + bobX + truckX,
    camY + bobY,
    baseZ + Math.cos(az) * radius,
  ];
  const target: [number, number, number] = [
    hero.p[0] * 0.55 + take.tx,
    take.ty,
    hero.p[2] * take.follow + take.tz + (1 - take.follow) * hero.p[2] * 0.4,
  ];
  const tod = todForShot(shot);
  const bg = tod === 'rbxsoft' ? '#7ec8f7' : tod === 'golden' ? '#f2a65a' : '#18224a';
  return (
    <AbsoluteFill style={{ background: bg }}>
      <ThreeCanvas
        width={720}
        height={1280}
        camera={{ position: cam, fov: take.fov, near: 0.1, far: 120 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={[bg]} />
        <CameraRig cam={cam} fov={take.fov} target={target} roll={roll} />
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
