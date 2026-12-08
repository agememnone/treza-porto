import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches a one-time fade + translateY + blur reveal to the returned ref,
 * firing once the element crosses 85% of the viewport. With
 * prefers-reduced-motion, the element is simply shown via the `.revealed`
 * CSS class with no animation (see index.css).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(stagger = 0) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.classList.add('revealed');
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.delayedCall(stagger / 1000, () => el.classList.add('revealed'));
      },
    });

    return () => trigger.kill();
  }, [stagger]);

  return ref;
}

/**
 * Reveal a list of children with a stagger, used for grids like the
 * Capabilities bento and the Dashboard cards.
 */
export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  staggerMs = 80
) {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const children = Array.from(container.children) as HTMLElement[];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      children.forEach((c) => c.classList.add('revealed'));
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        children.forEach((child, i) => {
          gsap.delayedCall((i * staggerMs) / 1000, () => child.classList.add('revealed'));
        });
      },
    });

    return () => trigger.kill();
  }, [staggerMs]);

  return containerRef;
}
