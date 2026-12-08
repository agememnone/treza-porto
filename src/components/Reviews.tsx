import { useRef } from 'react';
import { reviewCompanies, reviews } from '../data/content';
import { useReveal } from '../hooks/useReveal';

function Stars() {
  return (
    <div className="flex gap-0.5 text-accent" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const headingRef = useReveal<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]') as HTMLElement | null;
    const amount = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    isDown.current = true;
    startX.current = e.clientX;
    scrollStart.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDown.current || !trackRef.current) return;
    const dx = e.clientX - startX.current;
    trackRef.current.scrollLeft = scrollStart.current - dx;
  };
  const onPointerUp = () => {
    isDown.current = false;
  };

  return (
    <section id="reviews" className="w-full bg-off-white py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]">
      <div ref={headingRef} className="reveal mx-auto mb-12 max-w-text px-5 text-center">
        <p className="eyebrow">Reviews</p>
        <h2 className="mt-3 text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight2">
          Trusted by teams that build.
        </h2>
      </div>

      <div className="marquee-row relative mb-14 w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-off-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-off-white to-transparent" />
        <div className="marquee-track gap-16 py-2">
          {[...reviewCompanies, ...reviewCompanies].map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="shrink-0 whitespace-nowrap text-[20px] font-semibold tracking-tight2 text-near-black/30 grayscale"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-grid px-5">
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {reviews.map((r) => (
            <article
              key={r.name}
              data-card
              className="group w-[85%] shrink-0 snap-start rounded-card bg-white p-7 shadow-sm transition-transform duration-400 ease-apple hover:scale-[1.02] sm:w-[60%] lg:w-[32%]"
            >
              <Stars />
              <p className="mt-4 text-[16px] leading-relaxed text-near-black">“{r.quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-near-black text-[13px] font-semibold text-white">
                  {r.initials}
                </div>
                <div>
                  <p className="text-[14px] font-medium">{r.name}</p>
                  <p className="text-[12px] text-text-secondary">
                    {r.role}, {r.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => scrollByCard(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-near-black/15 transition-colors hover:bg-near-black hover:text-white"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => scrollByCard(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-near-black/15 transition-colors hover:bg-near-black hover:text-white"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
