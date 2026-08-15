'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import Counter from './Counter';
import { site } from '@/data/site';

/** Types / deletes through `words`, looping forever. */
function useTypewriter(words) {
  const [text, setText] = useState(words[0]);
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const word = words[index];
    const done = !deleting && text === word;
    const cleared = deleting && text === '';

    const delay = done ? 1800 : cleared ? 200 : deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (done) return setDeleting(true);
      if (cleared) {
        setDeleting(false);
        return setIndex((i) => (i + 1) % words.length);
      }
      setText(
        deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [text, index, deleting, words]);

  return text;
}

/** Local time in Enrique's timezone — the small "live" touch of the dashboard. */
function LocalTime() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'America/Caracas',
      }).format(new Date());

    setTime(format());
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono tabular-nums">
      {/* Reserve the slot so the tile doesn't shift when the clock appears. */}
      {time ?? '--:--'} {site.timezone}
    </span>
  );
}

function TileLabel({ children }) {
  return <p className="tile-label mb-4">{children}</p>;
}

export default function BentoHero() {
  const typed = useTypewriter(site.roles);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Ambient background: drifting blueprint grid + accent bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-blueprint motion-safe:animate-grid-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[32rem] w-[32rem]
                   rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="mx-auto grid w-[92%] max-w-6xl gap-4 lg:grid-cols-3">
        {/* ── Identity ─────────────────────────────────────────────── */}
        <div className="tile tile-pad flex flex-col justify-between gap-8 sm:p-9 lg:col-span-2 lg:row-span-2">
          <div>
            <TileLabel>Profile</TileLabel>

            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {site.name}
            </h1>

            <p
              className="mt-4 flex min-h-[2rem] items-center font-display text-lg text-ink-muted sm:text-xl"
              aria-label={site.role}
            >
              <span aria-hidden="true">{typed}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[1.1em] w-[2px] bg-accent motion-safe:animate-pulse"
              />
            </p>

            <p className="mt-6 max-w-[52ch] text-ink-muted">{site.tagline}</p>

            <div className="mt-7 border-t pt-6">
              <p className="tile-label mb-3">Working with</p>
              <ul className="flex flex-wrap gap-2">
                {site.heroStack.map((tech) => (
                  <li key={tech} className="chip chip-interactive">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                View projects
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <a
                href={site.resumePath}
                download
                className="btn-ghost"
              >
                <Icon name="download" className="h-4 w-4" />
                Resume
              </a>
            </div>

            <div className="flex gap-2">
              {[
                { name: 'github', href: site.socials.github, label: 'GitHub' },
                { name: 'linkedin', href: site.socials.linkedin, label: 'LinkedIn' },
                { name: 'behance', href: site.socials.behance, label: 'Behance' },
                { name: 'mail', href: `mailto:${site.email}`, label: 'Email' },
              ].map(({ name, href, label }) => (
                <a
                  key={name}
                  href={href}
                  target={name === 'mail' ? undefined : '_blank'}
                  rel={name === 'mail' ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border bg-elevated
                             text-ink-muted transition-all duration-200 hover:-translate-y-0.5
                             hover:border-accent hover:text-accent"
                >
                  <Icon name={name} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Metrics ──────────────────────────────────────────────── */}
        <div className="tile tile-pad flex flex-col">
          <TileLabel>Metrics</TileLabel>
          {/* flex-1 + centring keeps the content optically balanced when the
              tile stretches to match the identity card's height. */}
          <dl className="flex flex-1 flex-col justify-center gap-y-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-6">
              {site.stats.map(({ value, suffix, label }) => (
                <div key={label}>
                  <dd className="font-display text-3xl font-bold leading-none">
                    <Counter value={value} suffix={suffix} />
                  </dd>
                  <dt className="mt-1.5 text-xs text-ink-faint">{label}</dt>
                </div>
              ))}
            </div>
          </dl>
        </div>

        {/* ── Status ───────────────────────────────────────────────── */}
        <div className="tile tile-pad flex flex-col">
          <TileLabel>Status</TileLabel>
          <div className="flex flex-1 flex-col justify-center">
            <p className="flex items-center gap-2.5 font-display text-lg font-semibold">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-positive opacity-70 motion-safe:animate-pulse-ring" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-positive" />
              </span>
              {site.availability}
            </p>
            <p className="mt-2 text-sm text-ink-faint">{site.availabilityNote}</p>
            <p className="mt-4 border-t pt-4 text-sm text-ink-muted">
              Usually replies within 24 hours.
            </p>
          </div>
        </div>

        {/* ── Location ─────────────────────────────────────────────── */}
        <div className="tile tile-pad">
          <TileLabel>Based in</TileLabel>
          <p className="flex items-center gap-2 font-display text-lg font-semibold">
            <Icon name="pin" className="h-[18px] w-[18px] shrink-0 text-accent" />
            {site.location}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-ink-faint">
            <Icon name="clock" className="h-4 w-4 shrink-0" />
            <LocalTime />
          </p>
        </div>

        {/* ── Current role ─────────────────────────────────────────── */}
        <div className="tile tile-pad lg:col-span-2">
          <TileLabel>Currently</TileLabel>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tile bg-accent/10 text-accent">
                <Icon name="briefcase" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold leading-tight">
                  {site.currentRole.title}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  {site.currentRole.company}
                </p>
              </div>
            </div>
            <span className="chip font-mono">{site.currentRole.period}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
