import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { hero } from '../data/content';
import { scrollToId } from '../lib/scrollTo';

const HeroObject = lazy(() => import('./HeroObject'));

export default function Hero() {
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const textWrapRef = useRef<HTMLDivElement | null>(null);
  const objectWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lines = lineRefs.current.filter(Boolean);

    if (reduced) {
      lines.forEach((l) => l && gsap.set(l, { opacity: 1, y: 0 }));
      return;
    }

    gsap.fromTo(
      lines,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.2,
      }
    );

    const onScroll = () => {
      const y = window.scrollY;
      if (textWrapRef.current) textWrapRef.current.style.transform = `translateY(${y * 0.1}px)`;
      if (objectWrapRef.current) objectWrapRef.current.style.transform = `translateY(${y * -0.1}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[640px] w-full flex-col items-center justify-center overflow-hidden bg-off-white px-5 text-center"
    >
      <div ref={textWrapRef} className="relative z-10 flex flex-col items-center gap-6">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="max-w-4xl text-[clamp(2.5rem,8vw,6rem)] font-semibold leading-[1.02] tracking-tight2 text-near-black">
          {hero.headlineLines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <span
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="inline-block"
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p className="max-w-xl text-[19px] text-text-secondary">{hero.subhead}</p>
        <div className="mt-2 flex items-center gap-8">
          {hero.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(l.href);
              }}
              className="chevron-link"
            >
              {l.label} <span className="chev" aria-hidden="true">›</span>
            </a>
          ))}
        </div>
      </div>

      <div
        ref={objectWrapRef}
        className="pointer-events-none absolute bottom-[-34%] left-1/2 z-0 h-[42%] w-[70%] max-w-[520px] -translate-x-1/2 md:bottom-[-30%] md:h-[48%]"
        aria-hidden="true"
      >
        <Suspense fallback={<div className="h-full w-full" />}>
          <HeroObject />
        </Suspense>
      </div>
    </section>
  );
}
