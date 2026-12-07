import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import ProjectDialog from './ProjectDialog.jsx';

export default function ProjectList({ projects, onReset }) {
  const [selected, setSelected] = useState(null);

  if (projects.length === 0) {
    return (
      <div className="space-y-3 rounded-xl border border-paper-border bg-white p-8 text-center transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface">
        <p className="text-sm text-ink-muted dark:text-ink-dark-muted">
          Không tìm thấy dự án nào phù hợp với từ khoá hoặc bộ lọc hiện tại.
        </p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-lg border border-paper-border bg-paper-subtle px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-subtle dark:text-ink-dark dark:hover:border-charcoal-border-hover"
          >
            Xoá bộ lọc
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
        ))}
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}