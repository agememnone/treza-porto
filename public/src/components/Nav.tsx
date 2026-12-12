import { useEffect, useState } from 'react';
import { nav } from '../data/content';
import { scrollToId } from '../lib/scrollTo';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-12 border-b transition-colors duration-500 ${
        scrolled
          ? 'bg-white/80 border-black/10 backdrop-blur-xl'
          : 'bg-white/40 border-transparent backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-full max-w-grid items-center justify-between px-5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-[17px] font-semibold tracking-tight2 text-near-black"
        >
          {nav.wordmark}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(link.href);
              }}
              className="text-[12px] font-medium text-near-black/80 transition-colors hover:text-near-black"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('#contact');
            }}
            className="pill-button hidden text-[12px] !px-4 !py-2 md:inline-flex"
          >
            {nav.cta}
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`block h-[1.5px] w-5 bg-near-black transition-transform duration-300 ${
                open ? 'translate-y-[3.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-near-black transition-transform duration-300 ${
                open ? '-translate-y-[3.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-12 flex flex-col gap-1 border-b border-black/10 bg-white/95 px-5 py-4 backdrop-blur-xl md:hidden">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                scrollToId(link.href);
              }}
              className="py-2 text-[15px] font-medium text-near-black"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              scrollToId('#contact');
            }}
            className="pill-button mt-2 justify-center"
          >
            {nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}
