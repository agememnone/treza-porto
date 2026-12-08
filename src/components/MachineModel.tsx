import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export type MachineParts = {
  gearA: THREE.Group | null;
  gearB: THREE.Group | null;
  gearC: THREE.Group | null;
  crankGroup: THREE.Group | null;
  pistonGroup: THREE.Group | null;
  rodGroup: THREE.Group | null;
  housing: THREE.Group | null;
  bolts: THREE.Group | null;
  clipPlane: THREE.Plane;
};

type Props = {
  /** Optional URL to a .glb model. When provided, it replaces the procedural
   * geometry entirely; the exploded/assembled/clip-plane choreography still
   * targets the same named groups if the GLB exposes them, otherwise it is
   * simply displayed static. */
  modelUrl?: string;
  /** Called once the part refs exist so the parent can drive their
   * position/rotation with GSAP, outside of React's render cycle. */
  onReady: (parts: MachineParts) => void;
};

const material = (color: string) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.9, roughness: 0.25 });

function Gear({ radius, teeth, thickness, color }: { radius: number; teeth: number; thickness: number; color: string }) {
  const mat = useMemo(() => material(color), [color]);
  const toothMeshes = useMemo(
    () =>
      Array.from({ length: teeth }).map((_, i) => {
        const angle = (i / teeth) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
            rotation={[0, 0, angle]}
            material={mat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[radius * 0.22, radius * 0.16, thickness]} />
          </mesh>
        );
      }),
    [teeth, radius, thickness, mat]
  );

  return (
    <group>
      <mesh material={mat} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.88, radius * 0.88, thickness, 48]} />
      </mesh>
      <mesh material={mat} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.18, radius * 0.18, thickness + 0.05, 24]} />
      </mesh>
      <group rotation={[Math.PI / 2, 0, 0]}>{toothMeshes}</group>
    </group>
  );
}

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

/** Exploded-view offsets; assembled state tweens every value back to 0. */
export const EXPLODED = {
  gearA: new THREE.Vector3(-2.6, 0, 1.6),
  gearB: new THREE.Vector3(2.6, 0, 1.2),
  gearC: new THREE.Vector3(0, 2.4, -1.4),
  crankGroup: new THREE.Vector3(0, -2.6, 1.0),
  pistonGroup: new THREE.Vector3(0, -3.6, 2.4),
  rodGroup: new THREE.Vector3(0, -3.1, 1.8),
  housing: new THREE.Vector3(0, 0, -2.4),
  bolts: new THREE.Vector3(0, 0, -3.4),
};

export default function MachineModel({ modelUrl, onReady }: Props) {
  const gearARef = useRef<THREE.Group>(null);
  const gearBRef = useRef<THREE.Group>(null);
  const gearCRef = useRef<THREE.Group>(null);
  const crankRef = useRef<THREE.Group>(null);
  const pistonRef = useRef<THREE.Group>(null);
  const rodRef = useRef<THREE.Group>(null);
  const housingRef = useRef<THREE.Group>(null);
  const boltsRef = useRef<THREE.Group>(null);
  const clipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 10), []);

  const crankAngle = useRef(0);
  const teethA = 24;
  const teethB = 42;
  const teethC = 16;
  const crankThrow = 0.55;
  const rodLength = 1.9;

  useEffect(() => {
    onReady({
      gearA: gearARef.current,
      gearB: gearBRef.current,
      gearC: gearCRef.current,
      crankGroup: crankRef.current,
      pistonGroup: pistonRef.current,
      rodGroup: rodRef.current,
      housing: housingRef.current,
      bolts: boltsRef.current,
      clipPlane,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((_, delta) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speed = reduced ? 0 : 0.6;
    crankAngle.current += delta * speed;
    const theta = crankAngle.current;

    // Counter-rotating meshed gears: ratio is inverse of teeth count.
    if (gearARef.current) gearARef.current.rotation.z = theta * (teethB / teethA) * -1;
    if (gearBRef.current) gearBRef.current.rotation.z = theta;
    if (gearCRef.current) gearCRef.current.rotation.z = theta * (teethB / teethC) * -1;

    // Slider-crank: piston travels along x as the crank rotates.
    const x = Math.cos(theta) * crankThrow + Math.sqrt(Math.max(rodLength * rodLength - Math.pow(Math.sin(theta) * crankThrow, 2), 0));
    if (crankRef.current) crankRef.current.rotation.y = theta;
    if (pistonRef.current) pistonRef.current.position.x = x - rodLength - crankThrow;
    if (rodRef.current) {
      rodRef.current.rotation.z = Math.asin((Math.sin(theta) * crankThrow) / rodLength);
    }
  });

  if (modelUrl) {
    return (
      <group>
        <GltfOverride url={modelUrl} />
      </group>
    );
  }

  return (
    <group>
      <group ref={gearARef} position={[-2.1, 0, 0]}>
        <Gear radius={0.9} teeth={teethA} thickness={0.22} color="#c7c7cc" />
      </group>
      <group ref={gearBRef} position={[0, 0, 0]}>
        <Gear radius={1.3} teeth={teethB} thickness={0.26} color="#aeaeb4" />
      </group>
      <group ref={gearCRef} position={[0, 1.8, 0]}>
        <Gear radius={0.65} teeth={teethC} thickness={0.2} color="#d6d6da" />
      </group>

      <group ref={crankRef} position={[0, -1.9, 0]}>
        <mesh material={material('#8d8d93')} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.9, 24]} />
        </mesh>
        <mesh position={[0.55, 0, 0]} material={material('#8d8d93')} castShadow receiveShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.4, 20]} />
        </mesh>
      </group>

      <group ref={rodRef} position={[0.55, -1.9, 0]}>
        <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={material('#b8b8bd')} castShadow receiveShadow>
          <cylinderGeometry args={[0.1, 0.1, 1.9, 16]} />
        </mesh>
      </group>

      <group ref={pistonRef} position={[2.1, -1.9, 0]}>
        <mesh material={material('#e4e4e8')} castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.5, 24]} />
        </mesh>
      </group>

      <group ref={housingRef} position={[0, 0, -0.6]}>
        <mesh material={material('#3a3a3e')} receiveShadow>
          <boxGeometry args={[6.2, 5.2, 0.3]} />
        </mesh>
      </group>

      <group ref={boltsRef}>
        {[
          [-2.9, 2.3, -0.4],
          [2.9, 2.3, -0.4],
          [-2.9, -2.3, -0.4],
          [2.9, -2.3, -0.4],
        ].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]} material={material('#6e6e73')} castShadow receiveShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.4, 12]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
