"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PINK = "#ec4899";
const CYAN = "#22d3ee";

/** Wireframe globe with glowing hiring "nodes" that orbit it. */
function Globe({ still }: { still: boolean }) {
  const globe = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const nodes = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (still) return;
    if (globe.current) globe.current.rotation.y += dt * 0.15;
    if (ring1.current) ring1.current.rotation.z += dt * 0.25;
    if (ring2.current) ring2.current.rotation.x += dt * 0.2;
    if (nodes.current) nodes.current.rotation.y -= dt * 0.35;
  });

  const nodePositions: [number, number, number][] = [
    [1.9, 0.4, 0.3],
    [-1.7, 0.9, 0.8],
    [0.6, -1.8, 0.9],
    [-0.9, -0.6, -1.9],
    [0.3, 1.9, -0.7],
    [1.3, -0.9, -1.5],
  ];

  return (
    <group rotation={[0.35, 0, 0.2]}>
      <group ref={globe}>
        <mesh>
          <icosahedronGeometry args={[1.45, 3]} />
          <meshBasicMaterial color={PINK} wireframe transparent opacity={0.55} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.38, 48, 48]} />
          <meshBasicMaterial color="#14101e" transparent opacity={0.85} />
        </mesh>
      </group>

      <mesh ref={ring1} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[2.05, 0.012, 8, 160]} />
        <meshBasicMaterial color={CYAN} />
      </mesh>
      <mesh ref={ring2} rotation={[0.3, 0.8, 0]}>
        <torusGeometry args={[2.4, 0.01, 8, 160]} />
        <meshBasicMaterial color={PINK} transparent opacity={0.8} />
      </mesh>

      <group ref={nodes}>
        {nodePositions.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color={i % 2 ? CYAN : PINK} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

type FloaterProps = {
  position: [number, number, number];
  color: string;
  speed: number;
  phase: number;
  amp?: number;
  still: boolean;
  children: React.ReactNode;
};

/** Spins on two axes and bobs up and down forever. */
function Floater({ position, color, speed, phase, amp = 0.25, still, children }: FloaterProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    if (!still) {
      m.rotation.x += dt * speed;
      m.rotation.y += dt * speed * 1.3;
    }
    const t = still ? 0 : state.clock.elapsedTime;
    m.position.y = position[1] + Math.sin(t * speed + phase) * amp;
    m.position.x = position[0] + Math.cos(t * speed * 0.7 + phase) * amp * 0.6;
  });
  return (
    <mesh ref={ref} position={position}>
      {children}
      <meshStandardMaterial
        color={color}
        metalness={0.85}
        roughness={0.25}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function Floaters({ still }: { still: boolean }) {
  return (
    <>
      <Floater position={[-2.6, 1.7, 0.6]} color={CYAN} speed={1.1} phase={0} still={still}>
        <cylinderGeometry args={[0.42, 0.42, 0.08, 48]} />
      </Floater>
      <Floater position={[2.7, -1.7, 0.8]} color={PINK} speed={0.9} phase={2} still={still}>
        <torusKnotGeometry args={[0.28, 0.09, 96, 12]} />
      </Floater>
      <Floater position={[2.9, 1.9, -0.3]} color={CYAN} speed={1.3} phase={4} still={still}>
        <octahedronGeometry args={[0.32]} />
      </Floater>
      <Floater position={[-2.8, -1.2, 0.2]} color={PINK} speed={0.8} phase={1} amp={0.3} still={still}>
        <icosahedronGeometry args={[0.34]} />
      </Floater>
      <Floater position={[0.2, -2.1, 1.0]} color={CYAN} speed={1.0} phase={3} still={still}>
        <torusGeometry args={[0.3, 0.08, 16, 48]} />
      </Floater>
      <Floater position={[-0.6, 2.6, -0.4]} color={PINK} speed={1.2} phase={5} still={still}>
        <boxGeometry args={[0.38, 0.38, 0.38]} />
      </Floater>
    </>
  );
}

export default function HeroScene() {
  const still =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 4]} intensity={40} color={CYAN} />
        <pointLight position={[-4, -2, 3]} intensity={30} color={PINK} />
        <Globe still={still} />
        <Floaters still={still} />
      </Canvas>
    </div>
  );
}
