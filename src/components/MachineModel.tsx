import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

type Props = {
  /**
   * Optional URL to a .glb/.gltf model (e.g. "/models/machine.glb" placed in
   * /public/models). When provided, it replaces the placeholder entirely.
   * This is the one line to change when you're ready to drop in your own
   * model — everything else (lighting, camera, drag-to-rotate) stays as is.
   */
  modelUrl?: string;
};

const material = (color: string) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness: 0.3 });

function GltfOverride({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  useEffect(() => {
    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if ((mesh as THREE.Mesh).isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [scene]);
  return <primitive object={scene} />;
}

/**
 * Static placeholder shown until a real model is supplied via `modelUrl`.
 * A simple, slowly-turning neutral form plus a dashed bounding frame so it
 * reads clearly as "your 3D model goes here" rather than a finished design.
 */
function Placeholder() {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ref.current) return;
    ref.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={ref}>
      <mesh castShadow receiveShadow material={material('#c7c7cc')}>
        <icosahedronGeometry args={[1.3, 0]} />
      </mesh>
      <mesh castShadow receiveShadow material={material('#8d8d93')}>
        <cylinderGeometry args={[0.18, 0.18, 2.2, 24]} />
      </mesh>
      {/* Faint bounding frame hinting at the model's footprint */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2.8, 2.8, 2.8)]} />
        <lineBasicMaterial color="#b8b8bd" transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

export default function MachineModel({ modelUrl }: Props) {
  if (modelUrl) {
    return (
      <group>
        <GltfOverride url={modelUrl} />
      </group>
    );
  }

  return <Placeholder />;
}
