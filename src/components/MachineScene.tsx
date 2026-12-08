import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { machine } from '../data/content';

const MachineCanvas = lazy(() => import('./MachineCanvas'));

export default function MachineScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [exploded, setExploded] = useState(true);
  const [mounted, setMounted] = useState(false);
  const togglePartsRef = useRef<((toExploded: boolean) => void) | null>(null);

  useEffect(() => {
    // Mount the heavy canvas slightly after first paint so hero stays fast.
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

  const handleToggle = useCallback(() => {
    setExploded((prev) => {
      const next = !prev;
      togglePartsRef.current?.(next);
      return next;
    });
  }, []);

  return (
    <section
      id="machine"
      ref={sectionRef}
      className="relative w-full bg-off-white"
      style={{ height: '320vh' }}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5">
        <div className="pointer-events-none absolute top-[64px] z-10 mx-auto flex max-w-text flex-col items-center gap-3 text-center">
          <p className="eyebrow">{machine.eyebrow}</p>
          <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] font-semibold tracking-tight2">{machine.title}</h2>
          <p className="max-w-md text-[15px] text-text-secondary">{machine.subhead}</p>
        </div>

        <div className="relative h-[70%] w-full max-w-[980px]">
          {mounted ? (
            <Suspense
              fallback={<SceneSkeleton label={machine.canvasAriaLabel} />}
            >
              <MachineCanvas
                sectionEl={sectionRef}
                exploded={exploded}
                registerToggle={(fn) => {
                  togglePartsRef.current = fn;
                }}
                calloutRefs={calloutRefs}
              />
            </Suspense>
          ) : (
            <SceneSkeleton label={machine.canvasAriaLabel} />
          )}

          {machine.callouts.map((c, i) => (
            <div
              key={c.text}
              ref={(el) => {
                calloutRefs.current[i] = el;
              }}
              className="pointer-events-none absolute left-1/2 top-[18%] flex -translate-x-1/2 items-center gap-2 opacity-0"
              style={{ transform: `translate(-50%, 0) translateX(${(i - 1) * 140}px)` }}
            >
              <span className="h-px w-8 bg-near-black/60" />
              <span className="whitespace-nowrap rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium text-near-black shadow-sm backdrop-blur">
                {c.text}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className="pill-button absolute bottom-10 z-10 !bg-near-black !text-white text-[13px] !px-5 !py-2.5"
        >
          {exploded ? machine.togglePill.exploded : machine.togglePill.assembled}
          <span className="ml-1.5 text-white/60">/ tap to {exploded ? 'assemble' : 'explode'}</span>
        </button>
      </div>
    </section>
  );
}

function SceneSkeleton({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-full w-full animate-pulse items-center justify-center rounded-card bg-black/5"
    >
      <div className="h-16 w-16 rounded-full border-2 border-near-black/20 border-t-near-black/50" />
    </div>
  );
}
