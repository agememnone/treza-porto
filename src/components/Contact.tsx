import type { ReactNode } from 'react';
import { contact } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import CollaborationForm from './CollaborationForm';

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.2-.4.1-.1.1-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1 0 1.2.9 2.4 1 2.6.1.2 1.8 2.8 4.5 3.8.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.1.2-1.3 0-.1-.2-.2-.5-.3z" />
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-near-black/15 text-near-black transition-colors hover:bg-near-black hover:text-white"
    >
      {children}
    </a>
  );
}

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="w-full bg-white px-5 py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]">
      <div ref={ref} className="reveal mx-auto flex max-w-text flex-col items-center gap-8 text-center">
        <h2 className="text-[clamp(2rem,5.5vw,4rem)] font-semibold tracking-tight2">{contact.heading}</h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${contact.email}`} className="pill-button text-[17px]">
            {contact.email}
          </a>
          <div className="flex items-center gap-3">
            <IconLink href={contact.linkedinUrl} label="LinkedIn profile">
              <LinkedInIcon />
            </IconLink>
            <IconLink href={contact.whatsappUrl} label="WhatsApp">
              <WhatsAppIcon />
            </IconLink>
          </div>
        </div>
      </div>

      <CollaborationForm />
    </section>
  );
}
