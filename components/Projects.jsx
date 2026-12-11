import Image from 'next/image';
import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { projects } from '@/data/projects';

function ProjectCard({ project, priority, wide }) {
  return (
    <article className="tile group flex h-full flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-xl hover:shadow-black/20">
      <div
        className={`relative overflow-hidden border-b ${
          wide ? 'aspect-[16/10] md:aspect-[21/8]' : 'aspect-[16/10]'
        }`}
      >
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes={
            wide
              ? '(max-width: 1200px) 92vw, 1152px'
              : '(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 560px'
          }
          priority={priority}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {/* Only flag cards that link nowhere — a repo-but-no-demo project is
            covered by its "Code" link below. */}
        {!project.demo && !project.repo && (
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[0.7rem] text-white backdrop-blur-sm">
            Preview only
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="tile-label !tracking-[0.14em] text-accent">{project.tag}</p>
        <h3 className="mt-2 font-display text-lg font-semibold">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-ink-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-elevated px-2 py-1 text-[0.7rem] text-ink-faint"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(project.demo || project.repo) && (
          <div className="mt-5 flex flex-wrap gap-4 border-t pt-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent
                           transition-opacity hover:opacity-80"
              >
                Live demo
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted
                           transition-colors hover:text-ink"
              >
                <Icon name="github" className="h-4 w-4" />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Featured projects"
          description="A few builds I keep growing into real applications — typed, tested and documented."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => {
            // With an odd count, the lead project spans the full row so the
            // grid never ends on a lone card.
            const wide = i === 0 && projects.length % 2 === 1;
            return (
              <Reveal
                key={project.id}
                delay={(i % 2) * 90}
                className={`h-full ${wide ? 'md:col-span-2' : ''}`}
              >
                <ProjectCard project={project} priority={i < 2} wide={wide} />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href="https://github.com/kikenriq"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Icon name="github" className="h-4 w-4" />
            More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
