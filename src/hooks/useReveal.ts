import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches a fade + translateY + blur reveal to the returned ref, replaying
 * every time the element re-enters the viewport — scrolling down into it,
 * or scrolling back up into it from below — rather than firing only once.
 * The 'revealed' class is removed when the element exits either edge so the
 * CSS transition (see index.css) has something to animate from next time.
 * With prefers-reduced-motion, the element is simply always shown, with no
 * animation and no re-triggering.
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

    let delayedCall: gsap.core.Tween | undefined;
    const reveal = () => {
      delayedCall?.kill();
      delayedCall = gsap.delayedCall(stagger / 1000, () => el.classList.add('revealed'));
    };
    const hide = () => {
      delayedCall?.kill();
      el.classList.remove('revealed');
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'bottom 15%',
      onEnter: reveal,
      onEnterBack: reveal,
      onLeave: hide,
      onLeaveBack: hide,
    });

    return () => {
      delayedCall?.kill();
      trigger.kill();
    };
  }, [stagger]);

  return ref;
}

/**
 * Reveal a list of children with a stagger, used for grids and stacked
 * lists (Capabilities, Dashboard). Replays the same way as useReveal: every
 * re-entry (down into it, or back up into it) re-plays the staggered
 * reveal; leaving either edge resets the children so it can replay.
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

    let delayedCalls: gsap.core.Tween[] = [];
    const reveal = () => {
      delayedCalls.forEach((c) => c.kill());
      delayedCalls = children.map((child, i) =>
        gsap.delayedCall((i * staggerMs) / 1000, () => child.classList.add('revealed'))
      );
    };
    const hide = () => {
      delayedCalls.forEach((c) => c.kill());
      children.forEach((child) => child.classList.remove('revealed'));
    };

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      end: 'bottom 15%',
      onEnter: reveal,
      onEnterBack: reveal,
      onLeave: hide,
      onLeaveBack: hide,
    });

    return () => {
      delayedCalls.forEach((c) => c.kill());
      trigger.kill();
    };
  }, [staggerMs]);

  return containerRef;
}

/**
 * A single shared "is this section in view" boolean, driven by the same
 * ScrollTrigger mechanism as useReveal/useStaggerReveal above (not a raw
 * IntersectionObserver). Used to gate animations that depend on more than
 * just a CSS class — count-up numbers, chart draw-in, radial rings — so
 * they replay on every re-entry (down into view, or back up into view)
 * rather than once.
 *
 * One of these per section is enough; pass the resulting `active` boolean
 * down to each dependent child rather than giving every child its own
 * IntersectionObserver. Watching the same nearby elements with several
 * independent observers at once turned out to be unreliable in practice —
 * some would stop firing on later re-entries — whereas a single
 * ScrollTrigger-driven source of truth replays correctly every time.
 */
export function useActiveInView<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setActive(true);
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'bottom 15%',
      onEnter: () => setActive(true),
      onEnterBack: () => setActive(true),
      onLeave: () => setActive(false),
      onLeaveBack: () => setActive(false),
    });

    return () => trigger.kill();
  }, []);

  return { ref, active };
}
