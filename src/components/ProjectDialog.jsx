import { useEffect, useRef } from 'react';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (project && dlg && !dlg.open) {
      dlg.showModal();
    }
  }, [project]);

  const num = project ? String(project.id).padStart(2, '0') : '';

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="dlg-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-paper-border bg-white p-6 text-ink shadow-2xl backdrop:bg-charcoal/60 backdrop:backdrop-blur-xs dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-medium text-brand-700 dark:text-brand-400">
            {num} · {project?.year} · {project?.role}
          </p>
          <h2 id="dlg-title" className="mt-1 text-xl font-bold tracking-tight">
            {project?.title}
          </h2>
        </div>

        <form method="dialog">
          <button
            type="submit"
            aria-label="Đóng hộp thoại"
            className="cursor-pointer rounded-md border border-paper-border bg-paper-subtle px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-subtle dark:text-ink-dark dark:hover:border-charcoal-border-hover"
          >
            Esc ×
          </button>
        </form>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-ink-dark-muted">
        {project?.description}
      </p>

      {project?.highlights?.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink dark:text-ink-dark">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project?.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-paper-border bg-paper-subtle px-2.5 py-0.5 font-mono text-xs text-ink-muted dark:border-charcoal-border dark:bg-charcoal-subtle dark:text-ink-dark-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex justify-end border-t border-paper-border pt-4 dark:border-charcoal-border">
        <form method="dialog">
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-brand-700 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800 dark:bg-brand-400 dark:text-charcoal dark:hover:bg-brand-100"
          >
            Đóng
          </button>
        </form>
      </div>
    </dialog>
  );
}