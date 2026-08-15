import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { experience, certifications } from '@/data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeading
          eyebrow="Career path"
          title="Work experience"
          description="Three years across technical support, WordPress and modern front-end engineering."
        />

        <ol className="relative space-y-4 border-l pl-6 sm:pl-8">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.id} delay={i * 90} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[calc(1.5rem+7px)] top-7 h-3.5 w-3.5 rounded-full border-[3px]
                            border-accent bg-canvas sm:-left-[calc(2rem+7px)] ${
                              job.current ? '' : 'border-hairline/30'
                            }`}
              />
              <article className="tile tile-pad transition-transform duration-300 hover:translate-x-1">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-accent">
                      {job.company}
                      {job.context && (
                        <span className="font-normal text-ink-faint">
                          {' '}
                          — {job.context}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="chip whitespace-nowrap font-mono">
                    {job.period}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {job.highlights.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-sm text-ink-muted before:absolute before:left-0
                                 before:top-[0.6em] before:h-1 before:w-1.5 before:rounded-full
                                 before:bg-ink-faint"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>

        {/* Certifications */}
        <Reveal className="mt-14">
          <p className="tile-label mb-5">Certifications</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {certifications.map((cert) => (
              <li key={cert.id} className="tile flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tile bg-accent/10 text-accent">
                  <Icon name={cert.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">
                    {cert.name}
                  </p>
                  <p className="mt-1 text-xs text-ink-faint">{cert.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
