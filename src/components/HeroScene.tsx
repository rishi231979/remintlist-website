"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MINT = "#3ee09a";

/** A rounded, beveled bar whose base sits at y = 0 so it can grow upward. */
function barGeometry(w: number, h: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  s.moveTo(x + r, 0);
  s.lineTo(x + w - r, 0);
  s.quadraticCurveTo(x + w, 0, x + w, r);
  s.lineTo(x + w, h - r);
  s.quadraticCurveTo(x + w, h, x + w - r, h);
  s.lineTo(x + r, h);
  s.quadraticCurveTo(x, h, x, h - r);
  s.lineTo(x, r);
  s.quadraticCurveTo(x, 0, x + r, 0);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: true,
    bevelSize: 0.06,
    bevelThickness: 0.06,
    bevelSegments: 4,
    curveSegments: 16,
  });
  g.translate(0, 0, -d / 2);
  return g;
}

type Pointer = { x: number; y: number };

function Bars({ pointer, still }: { pointer: React.MutableRefObject<Pointer>; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const bars = useRef<(THREE.Mesh | null)[]>([]);

  const specs = useMemo(
    () => [
      { x: -1.25, h: 1.5, color: "#ffffff", phase: 0 },
      { x: 0, h: 2.5, color: "#e6eef3", phase: 1.6 },
      { x: 1.25, h: 3.7, color: MINT, phase: 3.1 },
    ],
    []
  );
  const geos = useMemo(() => specs.map((s) => barGeometry(0.85, s.h, 0.85, 0.28)), [specs]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const rise = still ? 1 : Math.min(1, t / 1.6);
    const ease = 1 - Math.pow(1 - rise, 3);
    bars.current.forEach((m, i) => {
      if (!m) return;
      const breathe = still ? 0 : Math.sin(t * 0.9 + specs[i].phase) * 0.07;
      m.scale.y = Math.max(0.001, ease * (1 + breathe));
    });
    if (group.current) {
      const ty = -0.55 + pointer.current.x * 0.55;
      const tx = -pointer.current.y * 0.18;
      group.current.rotation.y += (ty - group.current.rotation.y) * Math.min(1, dt * 3);
      group.current.rotation.x += (tx - group.current.rotation.x) * Math.min(1, dt * 3);
    }
  });

  return (
    <group ref={group} position={[0, -1.9, 0]}>
      {specs.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            bars.current[i] = el;
          }}
          geometry={geos[i]}
          position={[s.x, 0, 0]}
        >
          <meshStandardMaterial
            color={s.color}
            metalness={0.15}
            roughness={0.35}
            emissive={s.color}
            emissiveIntensity={i === 2 ? 0.35 : 0.06}
          />
        </mesh>
      ))}
    </group>
  );
}

/** A coin that orbits the bars on its own tilted ellipse while spinning. */
function Coin({
  radius,
  speed,
  phase,
  tilt,
  size,
  color,
  still,
}: {
  radius: number;
  speed: number;
  phase: number;
  tilt: number;
  size: number;
  color: string;
  still: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const m = ref.current;
    if (!m) return;
    const t = still ? phase : state.clock.elapsedTime * speed + phase;
    m.position.x = Math.cos(t) * radius;
    m.position.z = Math.sin(t) * radius * 0.7;
    m.position.y = Math.sin(t * 1.7) * 0.9 + tilt;
    m.rotation.x = t * 1.4;
    m.rotation.y = t * 0.8;
  });
  return (
    <mesh ref={ref}>
      <cylinderGeometry args={[size, size, size * 0.2, 40]} />
      <meshStandardMaterial
        color={color}
        metalness={0.7}
        roughness={0.3}
        emissive={color}
        emissiveIntensity={0.25}
      />
    </mesh>
  );
}

function Nodes({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!still && ref.current) ref.current.rotation.y += dt * 0.12;
  });
  const pts: [number, number, number][] = [
    [-3.4, 1.8, -1], [3.6, 2.6, -0.5], [-2.6, -1.4, 1.5], [3.1, -1.0, 1.2],
    [0.4, 3.2, -1.6], [-0.8, -2.2, 2.0], [2.0, 0.6, 2.4], [-3.6, 0.2, 0.8],
  ];
  return (
    <group ref={ref}>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={i % 3 === 0 ? MINT : "#9fb4c7"} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const still =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.8, 13], fov: 38 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 6]} intensity={2.2} />
      <pointLight position={[-5, -1, 4]} intensity={30} color={MINT} />
      <Bars pointer={pointer} still={still} />
      <Coin radius={2.7} speed={0.5} phase={0} tilt={0.6} size={0.38} color={MINT} still={still} />
      <Coin radius={3.1} speed={0.38} phase={2.2} tilt={-0.4} size={0.3} color="#ffffff" still={still} />
      <Coin radius={2.3} speed={0.62} phase={4.1} tilt={1.4} size={0.26} color={MINT} still={still} />
      <Coin radius={3.3} speed={0.3} phase={5.4} tilt={0.2} size={0.34} color="#ffffff" still={still} />
      <Nodes still={still} />
    </Canvas>
  );
}
