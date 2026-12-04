import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import ProjectDialog from './ProjectDialog.jsx';

export default function ProjectList({ projects, onReset }) {
  const [selected, setSelected] = useState(null);

  if (projects.length === 0) {
    return (
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Không có dự án nào khớp với bộ lọc hiện tại.
        </p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_2px_0_0_#cbd5e1] hover:bg-slate-100 active:translate-y-0.5 active:shadow-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            Xoá bộ lọc
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
        ))}
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}