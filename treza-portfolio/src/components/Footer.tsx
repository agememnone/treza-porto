import { contact, nav } from '../data/content';
import { scrollToId } from '../lib/scrollTo';

export default function Footer() {
  return (
    <footer className="w-full border-t border-black/10 bg-white px-5 py-8">
      <div className="mx-auto flex max-w-grid flex-col items-center gap-4 text-center">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">
          {contact.footerLinks.map((label) => {
            const link = nav.links.find((l) => l.label === label);
            return (
              <a
                key={label}
                href={link?.href ?? '#'}
                onClick={(e) => {
                  if (link?.href) {
                    e.preventDefault();
                    scrollToId(link.href);
                  }
                }}
                className="text-[12px] text-text-secondary hover:text-near-black"
              >
                {label}
              </a>
            );
          })}
        </nav>
        <p className="text-[12px] text-text-secondary">{contact.footerNote}</p>
      </div>
    </footer>
  );
}
