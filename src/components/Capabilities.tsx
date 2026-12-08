import { capabilities } from '../data/content';
import { useReveal, useStaggerReveal } from '../hooks/useReveal';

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
              className={`reveal flex min-h-[220px] flex-col justify-between rounded-card p-8 transition-transform duration-500 hover:-translate-y-1 ${
                cap.tone === 'dark' ? 'bg-near-black text-white' : 'bg-off-white text-near-black'
              }`}
            >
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
