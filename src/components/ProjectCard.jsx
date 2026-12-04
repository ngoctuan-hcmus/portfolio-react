export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
          <span>{project.role}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-brand-100 bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 dark:border-orange-800/50 dark:bg-orange-950/60 dark:text-orange-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpen}
          className="cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-900 shadow-[0_2px_0_0_#cbd5e1] transition hover:bg-slate-100 active:translate-y-0.5 active:shadow-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:shadow-[0_2px_0_0_#020617] dark:hover:bg-slate-700"
        >
          Xem chi tiết →
        </button>
      </div>
    </article>
  );
}