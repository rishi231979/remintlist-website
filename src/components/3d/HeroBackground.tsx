"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import type { Mesh } from "three";

type BlobSpec = {
  position: [number, number, number];
  scale: number;
  color: string;
  distort: number;
  speed: number;
  driftSpeed: number;
  driftPhase: number;
};

/*
 * driftSpeed is radians/second for the position sine wave (2π / driftSpeed
 * = one full cycle). Tuned to a ~24-28s cycle to match Footer's blob drift
 * (same duration family) so the two "soft blurred shapes drifting slowly"
 * background systems read as one cohesive ambient motion language.
 */
const DESKTOP_BLOBS: BlobSpec[] = [
  { position: [-2.4, 0.6, -2], scale: 2.6, color: "#8fbf7f", distort: 0.4, speed: 1.1, driftSpeed: 0.24, driftPhase: 0 },
  { position: [2.6, -0.8, -3], scale: 3.2, color: "#e3a038", distort: 0.35, speed: 0.8, driftSpeed: 0.22, driftPhase: 2 },
  { position: [0.4, 1.4, -4], scale: 2.2, color: "#4c7a4a", distort: 0.45, speed: 1.3, driftSpeed: 0.26, driftPhase: 4 },
  { position: [-1.2, -1.6, -3.5], scale: 1.8, color: "#f3d9a4", distort: 0.3, speed: 0.9, driftSpeed: 0.23, driftPhase: 1 },
];

const MOBILE_BLOBS: BlobSpec[] = [
  { position: [-1.2, 0.6, -2], scale: 2.2, color: "#8fbf7f", distort: 0.4, speed: 1.0, driftSpeed: 0.24, driftPhase: 0 },
  { position: [1.4, -0.8, -3], scale: 2.6, color: "#e3a038", distort: 0.32, speed: 0.8, driftSpeed: 0.22, driftPhase: 2 },
];

function Blob({ spec }: { spec: BlobSpec }) {
  const ref = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * spec.driftSpeed + spec.driftPhase;
    if (!ref.current) return;
    ref.current.position.x = spec.position[0] + Math.sin(t) * 0.4;
    ref.current.position.y = spec.position[1] + Math.cos(t * 0.8) * 0.35;
    ref.current.rotation.x = t * 0.15;
    ref.current.rotation.y = t * 0.1;
  });

  return (
    <Sphere ref={ref} args={[1, 48, 48]} position={spec.position} scale={spec.scale}>
      <MeshDistortMaterial
        color={spec.color}
        distort={spec.distort}
        speed={spec.speed}
        roughness={0.9}
        metalness={0}
        transparent
        opacity={0.55}
      />
    </Sphere>
  );
}

export default function HeroBackground({ isMobile }: { isMobile: boolean }) {
  const blobs = isMobile ? MOBILE_BLOBS : DESKTOP_BLOBS;

  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: false, alpha: true }}
      frameloop="always"
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 3, 3]} intensity={0.6} />
      {blobs.map((spec, i) => (
        <Blob key={i} spec={spec} />
      ))}
    </Canvas>
  );
}
