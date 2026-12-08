import { contact } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="w-full bg-white px-5 py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]">
      <div ref={ref} className="reveal mx-auto flex max-w-text flex-col items-center gap-8 text-center">
        <h2 className="text-[clamp(2rem,5.5vw,4rem)] font-semibold tracking-tight2">{contact.heading}</h2>
        <a href={`mailto:${contact.email}`} className="pill-button text-[17px]">
          {contact.email}
        </a>
      </div>
    </section>
  );
}
