import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ContactForm from './ContactForm';
import { site } from '@/data/site';

const channels = [
  {
    icon: 'mail',
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: 'chat',
    label: 'WhatsApp',
    value: site.phone,
    href: site.whatsapp,
    external: true,
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    value: '/in/enrique-farreras',
    href: site.socials.linkedin,
    external: true,
  },
  {
    icon: 'github',
    label: 'GitHub',
    value: '@kikenriq',
    href: site.socials.github,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something great"
          description="I'm open to front-end roles, freelance projects and WordPress collaborations. Drop me a line and I'll reply within a day or two."
        />

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <Reveal delay={90} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <ul className="tile tile-pad grid flex-1 content-start gap-5">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-3.5"
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-tile
                                   bg-accent/10 text-accent transition-transform duration-200
                                   group-hover:scale-105"
                      >
                        <Icon name={channel.icon} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-ink-faint">
                          {channel.label}
                        </span>
                        <span className="block truncate text-sm font-medium transition-colors group-hover:text-accent">
                          {channel.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="tile tile-pad">
                <p className="flex items-center gap-2.5 text-sm font-semibold">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-positive opacity-70 motion-safe:animate-pulse-ring" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-positive" />
                  </span>
                  {site.availability}
                </p>
                <p className="mt-2 text-sm text-ink-faint">
                  Based in {site.location} ({site.timezone}) · {site.availabilityNote}
                </p>
                <a
                  href={site.resumePath}
                  download
                  className="btn-ghost mt-5 w-full"
                >
                  <Icon name="download" className="h-4 w-4" />
                  Download resume
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
