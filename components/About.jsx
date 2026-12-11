import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { site } from '@/data/site';
import { education } from '@/data/experience';

const facts = [
  {
    icon: 'pin',
    label: 'Location',
    value: `${site.location} · Remote / open to relocation`,
  },
  {
    icon: 'briefcase',
    label: 'Current role',
    value: `${site.currentRole.title} @ ${site.currentRole.company}`,
  },
  {
    icon: 'graduation',
    label: 'Education',
    value: `${education.degree}, ${education.school} (${education.period})`,
  },
  {
    icon: 'star',
    label: 'Focus areas',
    value: 'React & Next.js apps, WordPress theming, AI-assisted development',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeading eyebrow="About me" title="From geology to front-end" />

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal className="tile tile-pad space-y-5 text-ink-muted sm:p-9 lg:col-span-3">
            <p>
              I&apos;m a <strong className="text-ink">Front-End Developer</strong>{' '}
              with 3+ years of experience building responsive web applications and
              custom WordPress sites — combining code-based theme development,
              plugin customization and admin panel management with strong
              proficiency in{' '}
              <strong className="text-ink">
                React, Next.js, TypeScript and modern JavaScript
              </strong>
              .
            </p>
            <p>
              My background is in{' '}
              <strong className="text-ink">Geological Engineering</strong>, which
              gave me a rigorous, analytical way of breaking down complex systems —
              a mindset I now apply to debugging, architecture and turning ambiguous
              requirements into clean, working code.
            </p>
            <p>
              I currently build dealer-specific WordPress sites at{' '}
              <strong className="text-ink">Leadbox Inc.</strong>, working across
              Figma-to-production workflows, Git branching strategies and CRM
              integrations — and I enjoy collaborating closely with designers and
              cross-functional teams to ship on tight deadlines.
            </p>
            <p>
              I use AI tools like{' '}
              <strong className="text-ink">Claude Code</strong> as a pair
              programmer for planning, refactors and code review — but I own the
              decisions: every change is typed, tested and reviewed by me before
              it ships.
            </p>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-2">
            <ul className="tile tile-pad grid h-full gap-6 sm:p-9">
              {facts.map(({ icon, label, value }) => (
                <li key={label} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-tile bg-accent/10 text-accent">
                    <Icon name={icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
