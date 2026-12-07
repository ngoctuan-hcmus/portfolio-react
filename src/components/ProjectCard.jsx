export default function ProjectCard({ project, onOpen }) {
  const num = String(project.id).padStart(2, '0');

  return (
    <article className="group flex flex-col justify-between gap-5 rounded-xl border border-paper-border bg-white p-6 transition-colors hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-surface dark:hover:border-charcoal-border-hover">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between font-mono text-xs text-ink-caption dark:text-ink-dark-caption">
          <span>
            {num} · {project.role}
          </span>
          <span>{project.year}</span>
        </div>
        <h3 className="text-lg font-bold tracking-tight text-ink dark:text-ink-dark">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink-muted dark:text-ink-dark-muted">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper-border pt-4 dark:border-charcoal-border">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-paper-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted dark:bg-charcoal-subtle dark:text-ink-dark-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpen}
          className="cursor-pointer text-xs font-semibold text-brand-700 hover:underline underline-offset-4 dark:text-brand-400"
        >
          Xem chi tiết{' '}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
          >
            →
          </span>
        </button>
      </div>
    </article>
  );
}