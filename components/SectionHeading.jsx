import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="tile-label flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-accent" />
        {eyebrow}
      </p>
      <h2 className="section-heading mt-3">{title}</h2>
      {description && <p className="mt-4 text-ink-muted">{description}</p>}
    </Reveal>
  );
}
