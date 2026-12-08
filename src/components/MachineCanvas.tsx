import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useRef, type MutableRefObject, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import MachineModel, { EXPLODED, type MachineParts } from './MachineModel';
import { machine } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  sectionEl: RefObject<HTMLDivElement>;
  exploded: boolean;
  registerToggle: (fn: (toExploded: boolean) => void) => void;
  calloutRefs: MutableRefObject<(HTMLDivElement | null)[]>;
};

function Choreography({ sectionEl, registerToggle, calloutRefs }: Omit<Props, 'exploded'>) {
  const { camera, gl } = useThree();
  const partsRef = useRef<MachineParts | null>(null);
  const controlsEnabledRef = useRef(false);
  const orbitRef = useRef<any>(null);

  const handleReady = (parts: MachineParts) => {
    partsRef.current = parts;
    gl.localClippingEnabled = true;

    // Start exploded.
    (Object.keys(EXPLODED) as (keyof typeof EXPLODED)[]).forEach((key) => {
      const group = (parts as any)[key] as THREE.Group | null;
      if (group) group.position.copy(EXPLODED[key]);
    });

    registerToggle((toExploded: boolean) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      (Object.keys(EXPLODED) as (keyof typeof EXPLODED)[]).forEach((key) => {
        const group = (parts as any)[key] as THREE.Group | null;
        if (!group) return;
        const target = toExploded ? EXPLODED[key] : new THREE.Vector3(0, 0, 0);
        if (reduced) {
          group.position.copy(target);
        } else {
          gsap.to(group.position, { x: target.x, y: target.y, z: target.z, duration: 0.9, ease: 'power3.inOut' });
        }
      });
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionEl.current;
    if (!section) return;

    const callouts = calloutRefs.current;
    const setCallout = (progress: number) => {
      machine.callouts.forEach((c, i) => {
        const el = callouts[i];
        if (!el) return;
        const dist = Math.abs(progress - c.threshold);
        const visible = dist < 0.07;
        el.style.opacity = visible ? '1' : '0';
        el.style.transition = 'opacity 400ms ease';
      });
    };

    if (reduced) {
      // Final assembled, fully orbited-away state with no scrub.
      (Object.keys(EXPLODED) as (keyof typeof EXPLODED)[]).forEach((key) => {
        const group = (parts as any)[key] as THREE.Group | null;
        if (group) group.position.set(0, 0, 0);
      });
      camera.position.set(0, 0.6, 6.5);
      camera.lookAt(0, 0, 0);
      controlsEnabledRef.current = true;
      return;
    }

    const clip = partsRef.current?.clipPlane;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        pin: false, // the sticky wrapper in MachineScene already pins visually
        onUpdate: (self) => setCallout(self.progress),
      },
    });

    // The three scripted phases below are compressed into the first ~55%
    // of the trigger's scroll range on purpose: CSS position: sticky (which
    // visually pins this section — see MachineScene) releases at exactly
    // the same scroll position where this ScrollTrigger reaches progress
    // 1 (both are driven by the same "section bottom meets viewport
    // bottom" math). If the cutaway finished at progress 1 it would
    // complete right as the pin let go, so the user could easily scroll
    // past it without ever seeing the finished cutaway or getting a chance
    // to drag-rotate. Finishing earlier leaves a dwell zone (~0.55 - 1)
    // where the view holds still, fully assembled and cut away, while
    // still pinned, with drag-to-rotate already enabled.

    // Phase 1 (0 - 0.22): assemble.
    (Object.keys(EXPLODED) as (keyof typeof EXPLODED)[]).forEach((key) => {
      const group = (parts as any)[key] as THREE.Group | null;
      if (!group) return;
      tl.to(
        group.position,
        { x: 0, y: 0, z: 0, ease: 'none', duration: 0.22 },
        0
      );
    });

    // Phase 2 (0.22 - 0.42): 360 degree camera orbit.
    const orbitState = { angle: 0 };
    tl.to(
      orbitState,
      {
        angle: Math.PI * 2,
        ease: 'none',
        duration: 0.2,
        onUpdate: () => {
          const r = 6.5;
          camera.position.x = Math.sin(orbitState.angle) * r;
          camera.position.z = Math.cos(orbitState.angle) * r;
          camera.position.y = 0.6;
          camera.lookAt(0, 0, 0);
        },
      },
      0.22
    );

    // Phase 3 (0.42 - 0.55): clipping-plane cutaway.
    const clipState = { constant: 10 };
    tl.to(
      clipState,
      {
        constant: -0.1,
        ease: 'none',
        duration: 0.13,
        onUpdate: () => {
          if (clip) clip.constant = clipState.constant;
          const housing = partsRef.current?.housing;
          if (housing && clip) {
            housing.traverse((child) => {
              const mesh = child as THREE.Mesh;
              const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
              if (mat) mat.clippingPlanes = [clip];
            });
          }
        },
      },
      0.42
    );

    // From here (0.55) to the end of the pinned range, the view holds: no
    // further scripted animation, and drag-to-rotate is live. A single call
    // at this position fires whichever way the playhead crosses it, so
    // scrolling back up past 0.55 correctly hands control back to the
    // scroll-driven camera.
    tl.call(
      () => {
        const scrollingForward = (tl.scrollTrigger?.direction ?? 1) === 1;
        controlsEnabledRef.current = scrollingForward;
        if (orbitRef.current) orbitRef.current.enabled = scrollingForward;
      },
      undefined,
      0.55
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  };

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} castShadow />
      <MachineModel onReady={handleReady} />
      {/* Procedural studio lighting via drei Lightformers — no remote HDR
          fetch, so the scene never depends on network access. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3.2} color="#ffffff" position={[0, 4, 5]} scale={[9, 9, 1]} />
        <Lightformer intensity={1.8} color="#ffffff" position={[-6, 2, -3]} scale={[6, 6, 1]} />
        <Lightformer intensity={2} color="#ffffff" position={[6, 3, -3]} scale={[6, 6, 1]} />
        <Lightformer intensity={1.4} color="#ffffff" position={[0, -4, -4]} scale={[7, 7, 1]} />
      </Environment>
      <ContactShadows position={[0, -2.4, 0]} opacity={0.5} blur={2.4} far={4} />
      <OrbitControls
        ref={orbitRef}
        enabled={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        makeDefault
      />
    </>
  );
}

export default function MachineCanvas({ sectionEl, registerToggle, calloutRefs }: Props) {
  return (
    <Canvas
      dpr={[1, window.innerWidth < 768 ? 1.5 : 2]}
      shadows
      gl={{ antialias: true }}
      role="img"
      aria-label={machine.canvasAriaLabel}
    >
      <PerspectiveCamera makeDefault position={[0, 1.2, 8]} fov={42} />
      <Choreography sectionEl={sectionEl} registerToggle={registerToggle} calloutRefs={calloutRefs} />
    </Canvas>
  );
}
