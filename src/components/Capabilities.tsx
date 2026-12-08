import { capabilities, type Capability } from '../data/content';
import { useReveal, useStaggerReveal } from '../hooks/useReveal';

function PhotoSlot({ cap }: { cap: Capability }) {
  if (cap.image) {
    return (
      <div className="relative -mx-8 -mt-8 mb-6 aspect-[16/10] overflow-hidden rounded-t-card">
        <img src={cap.image} alt={`${cap.title} project photo`} className="h-full w-full object-cover" />
      </div>
    );
  }

  // Placeholder: a clearly-marked slot ready for a real project photo.
  // Add one by setting `image` on this capability in src/data/content.ts,
  // and dropping the file into /public/images/capabilities/.
  return (
    <div
      className={`relative -mx-8 -mt-8 mb-6 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-card border-b ${
        cap.tone === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'
      }`}
    >
      <div
        className={`flex flex-col items-center gap-2 ${
          cap.tone === 'dark' ? 'text-white/35' : 'text-near-black/30'
        }`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="6" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 6l1.5-2h5L16 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-[11px] font-medium uppercase tracking-wide">Add project photo</span>
      </div>
    </div>
  );
}

export default function Capabilities() {
  const headingRef = useReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>(80);

  return (
    <section id="capabilities" className="w-full bg-white px-5 py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]">
      <div className="mx-auto max-w-grid">
        <div ref={headingRef} className="reveal mb-14 flex flex-col items-center gap-3 text-center">
          <p className="eyebrow">Capabilities</p>
          <h2 className="max-w-text text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight2">
            Built for the full lifecycle.
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className={`reveal flex flex-col justify-between rounded-card p-8 transition-transform duration-500 hover:-translate-y-1 ${
                cap.tone === 'dark' ? 'bg-near-black text-white' : 'bg-off-white text-near-black'
              }`}
            >
              <PhotoSlot cap={cap} />

              <span
                className={`text-[13px] font-semibold ${
                  cap.tone === 'dark' ? 'text-white/50' : 'text-text-secondary'
                }`}
              >
                {cap.number}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-[22px] font-semibold tracking-tight2">{cap.title}</h3>
                <p
                  className={`text-[15px] leading-snug ${
                    cap.tone === 'dark' ? 'text-white/70' : 'text-text-secondary'
                  }`}
                >
                  {cap.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
