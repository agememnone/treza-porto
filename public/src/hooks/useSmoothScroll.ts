import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lenis owns the real scroll position once it's running (it smooths and
// occasionally diverges from the native scrollTop between frames). Any code
// that jumps the page — nav links, footer links, anchor hashes — must ask
// Lenis to scroll rather than calling the native scrollIntoView/location
// hash jump: a native jump desyncs Lenis's internal target from the real
// scrollTop, and Lenis then fights it back on the next animation frame,
// which in turn leaves GSAP ScrollTrigger (synced to Lenis) stuck looking
// at a stale scroll position — sections past that point never fire their
// reveal animations. Exposing the instance here lets scrollToId() in
// lib/scrollTo.ts route every in-page link through Lenis instead.
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Wires Lenis smooth scrolling to GSAP's ticker so there is a single RAF
 * loop driving both, and keeps ScrollTrigger in sync with Lenis's scroll
 * position. Respects prefers-reduced-motion by skipping Lenis entirely and
 * leaving native scroll in place.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);
}
