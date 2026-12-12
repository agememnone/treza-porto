import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import MachineModel from './MachineModel';
import { machine } from '../data/content';

type Props = {
  /** Optional .glb path, forwarded straight to MachineModel. */
  modelUrl?: string;
};

export default function MachineCanvas({ modelUrl }: Props) {
  return (
    <Canvas
      dpr={[1, window.innerWidth < 768 ? 1.5 : 2]}
      shadows
      gl={{ antialias: true }}
      role="img"
      aria-label={machine.canvasAriaLabel}
    >
      <PerspectiveCamera makeDefault position={[0, 1.2, 7]} fov={42} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} castShadow />
      <MachineModel modelUrl={modelUrl} />
      {/* Procedural studio lighting via drei Lightformers — no remote HDR
          fetch, so the scene never depends on network access. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} color="#ffffff" position={[0, 4, 5]} scale={[9, 9, 1]} />
        <Lightformer intensity={1.6} color="#ffffff" position={[-6, 2, -3]} scale={[6, 6, 1]} />
        <Lightformer intensity={1.8} color="#ffffff" position={[6, 3, -3]} scale={[6, 6, 1]} />
        <Lightformer intensity={1.2} color="#ffffff" position={[0, -4, -4]} scale={[7, 7, 1]} />
      </Environment>
      <ContactShadows position={[0, -1.6, 0]} opacity={0.45} blur={2.4} far={4} />
      {/* Always-on drag-to-rotate — no scroll choreography. Swap in your own
          model via the modelUrl prop; everything else here still applies. */}
      <OrbitControls enableZoom={false} enableDamping dampingFactor={0.08} makeDefault />
    </Canvas>
  );
}
