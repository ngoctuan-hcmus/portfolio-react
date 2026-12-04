import { useEffect, useRef } from 'react';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (project && dlg && !dlg.open) {
      dlg.showModal();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="dlg-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-brand-700 dark:text-orange-300">
            {project?.year} · {project?.role}
          </p>
          <h2 id="dlg-title" className="mt-0.5 text-xl font-bold">
            {project?.title}
          </h2>
        </div>

        <form method="dialog">
          <button
            type="submit"
            aria-label="Đóng hộp thoại"
            className="cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            ✕ Esc
          </button>
        </form>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {project?.description}
      </p>

      {project?.highlights?.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-200">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project?.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-brand-100 bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 dark:border-orange-800/50 dark:bg-orange-950/60 dark:text-orange-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <form method="dialog">
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-brand-700 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_2px_0_0_#7c2d12] transition hover:brightness-110 active:translate-y-0.5 active:shadow-none dark:bg-orange-500 dark:text-slate-950"
          >
            Đóng
          </button>
        </form>
      </div>
    </dialog>
  );
}