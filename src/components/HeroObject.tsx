import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function SlowGear() {
  const ref = useRef<THREE.Group>(null);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useFrame((_, delta) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.z += delta * 0.12;
  });

  const teeth = 20;
  const radius = 1.55;
  const toothMeshes = Array.from({ length: teeth }).map((_, i) => {
    const angle = (i / teeth) * Math.PI * 2;
    return (
      <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]} rotation={[0, 0, angle]}>
        <boxGeometry args={[0.16, 0.12, 0.3]} />
        <meshStandardMaterial color="#d6d6da" metalness={0.9} roughness={0.25} />
      </mesh>
    );
  });

  return (
    <group ref={ref} rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[1.42, 1.42, 0.3, 64]} />
        <meshStandardMaterial color="#e4e4e8" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.25, 0.25, 0.36, 32]} />
        <meshStandardMaterial color="#8d8d93" metalness={0.95} roughness={0.15} />
      </mesh>
      {toothMeshes}
    </group>
  );
}

export default function HeroObject() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.2, 5.5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <SlowGear />
      {/* Procedural studio lighting via drei Lightformers — no remote HDR
          fetch, so the scene never depends on network access. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.8} color="#ffffff" position={[0, 3, 4]} scale={[7, 7, 1]} />
        <Lightformer intensity={1.5} color="#ffffff" position={[-4, 1, -2]} scale={[5, 5, 1]} />
        <Lightformer intensity={1.8} color="#ffffff" position={[4, 2, -2]} scale={[5, 5, 1]} />
      </Environment>
    </Canvas>
  );
}
