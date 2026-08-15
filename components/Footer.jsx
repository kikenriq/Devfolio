import Icon from './Icon';
import { site } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-wrap items-center justify-between gap-4 py-8">
        <p className="text-sm text-ink-faint">
          © {year} {site.name}. Built with Next.js &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-2">
          {[
            { name: 'github', href: site.socials.github, label: 'GitHub' },
            { name: 'linkedin', href: site.socials.linkedin, label: 'LinkedIn' },
            { name: 'behance', href: site.socials.behance, label: 'Behance' },
          ].map(({ name, href, label }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border bg-surface
                         text-ink-muted transition-all duration-200 hover:-translate-y-0.5
                         hover:border-accent hover:text-accent"
            >
              <Icon name={name} className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border bg-surface
                       text-ink-muted transition-all duration-200 hover:-translate-y-0.5
                       hover:border-accent hover:text-accent"
          >
            <Icon name="arrowUp" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
