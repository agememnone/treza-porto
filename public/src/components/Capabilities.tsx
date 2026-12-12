import { capabilities, type Capability } from '../data/content';
import { useReveal, useStaggerReveal } from '../hooks/useReveal';

function PhotoSlot({ cap }: { cap: Capability }) {
  // No border/frame around the photo by design — it sits directly on the
  // tile's own background. object-contain (rather than cover) means a
  // transparent-background PNG you drop in later is never cropped and
  // shows the tile's tone behind it correctly, instead of being stretched
  // or sliced to fill the box.
  if (cap.image) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-card md:aspect-auto md:h-full">
        <img
          src={cap.image}
          alt={`${cap.title} project photo`}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  // Empty state: shown only if `image` is cleared in src/data/content.ts.
  return (
    <div
      className={`flex aspect-[4/3] w-full items-center justify-center rounded-card md:aspect-auto md:h-full ${
        cap.tone === 'dark' ? 'bg-white/5' : 'bg-black/5'
      }`}
    >
      <span className={`text-[11px] font-medium uppercase tracking-wide ${cap.tone === 'dark' ? 'text-white/30' : 'text-near-black/25'}`}>
        No photo yet
      </span>
    </div>
  );
}

export default function Capabilities() {
  const headingRef = useReveal<HTMLDivElement>();
  const listRef = useStaggerReveal<HTMLDivElement>(100);

  return (
    <section id="capabilities" className="w-full bg-white px-5 py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]">
      <div className="mx-auto max-w-grid">
        <div ref={headingRef} className="reveal mb-14 flex flex-col items-center gap-3 text-center">
          <p className="eyebrow">Capabilities</p>
          <h2 className="max-w-text text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight2">
            Built for the full lifecycle.
          </h2>
        </div>

        {/* Vertical, stacked list — image and description alternate sides
            (zig-zag) on wider screens, and stack image-above-text on mobile. */}
        <div ref={listRef} className="flex flex-col gap-5">
          {capabilities.map((cap, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={cap.title}
                className={`reveal flex flex-col gap-6 rounded-card p-8 md:min-h-[320px] md:gap-10 md:p-10 ${
                  reversed ? 'md:flex-row-reverse' : 'md:flex-row'
                } ${cap.tone === 'dark' ? 'bg-near-black text-white' : 'bg-off-white text-near-black'}`}
              >
                <div className="md:w-[42%] md:shrink-0">
                  <PhotoSlot cap={cap} />
                </div>

                <div className="flex flex-1 flex-col justify-center gap-3">
                  <span className={`text-[13px] font-semibold ${cap.tone === 'dark' ? 'text-white/50' : 'text-text-secondary'}`}>
                    {cap.number}
                  </span>
                  <h3 className="text-[26px] font-semibold tracking-tight2 md:text-[30px]">{cap.title}</h3>
                  <p
                    className={`max-w-md text-[16px] leading-relaxed ${
                      cap.tone === 'dark' ? 'text-white/70' : 'text-text-secondary'
                    }`}
                  >
                    {cap.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
