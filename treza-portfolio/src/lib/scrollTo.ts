/**
 * Scrolls to an in-page anchor (e.g. "#dashboard") through Lenis when it's
 * running, so Lenis's internal scroll target and GSAP ScrollTrigger stay in
 * sync. Falls back to native smooth scrolling when Lenis isn't active
 * (prefers-reduced-motion, or before it mounts).
 */
export function scrollToId(hash: string, offset = -48) {
  const id = hash.startsWith('#') ? hash.slice(1) : hash;
  const target = document.getElementById(id);
  if (!target) return;

  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
