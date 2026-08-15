import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeading eyebrow="Toolbox" title="Skills & technologies" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.id}
              delay={i * 70}
              className="tile tile-pad transition-all duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <h3 className="mb-4 flex items-center gap-3 font-display text-base font-semibold">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-tile bg-accent/10 text-accent">
                  <Icon name={group.icon} className="h-4 w-4" />
                </span>
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip chip-interactive">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
