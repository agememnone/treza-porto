import { Suspense, lazy, useEffect, useState } from 'react';
import { machine } from '../data/content';

const MachineCanvas = lazy(() => import('./MachineCanvas'));

export default function MachineScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Mount the heavy canvas slightly after first paint so earlier sections
    // stay fast; this section itself is static (no scroll choreography).
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
    let timeoutId: number | undefined;
    let idleId: number | undefined;
    if (ric) {
      idleId = ric(() => setMounted(true));
    } else {
      timeoutId = window.setTimeout(() => setMounted(true), 200);
    }
    return () => {
      if (idleId !== undefined && cic) cic(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section
      id="machine"
      className="w-full bg-off-white px-5 py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]"
    >
      <div className="mx-auto flex max-w-grid flex-col items-center gap-10">
        <div className="flex max-w-text flex-col items-center gap-3 text-center">
          <p className="eyebrow">{machine.eyebrow}</p>
          <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] font-semibold tracking-tight2">{machine.title}</h2>
          <p className="max-w-md text-[15px] text-text-secondary">{machine.subhead}</p>
        </div>

        <div className="relative aspect-[4/3] w-full max-w-[760px] overflow-hidden rounded-card bg-white/40">
          {mounted ? (
            <Suspense fallback={<SceneSkeleton label={machine.canvasAriaLabel} />}>
              {/* Static container: drop your own .glb model in by passing a
                  modelUrl here once it's ready, e.g. modelUrl="/models/your-model.glb"
                  (place the file in /public/models). Until then this shows a
                  neutral, drag-to-rotate placeholder. */}
              <MachineCanvas modelUrl="/models/MOTOMAN-GP8 ( YASKAWA ).glb"/>
            </Suspense>
          ) : (
            <SceneSkeleton label={machine.canvasAriaLabel} />
          )}
        </div>
      </div>
    </section>
  );
}

function SceneSkeleton({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-full w-full animate-pulse items-center justify-center bg-black/5"
    >
      <div className="h-16 w-16 rounded-full border-2 border-near-black/20 border-t-near-black/50" />
    </div>
  );
}
