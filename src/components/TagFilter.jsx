export default function TagFilter({ tags, activeTag, onChange }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc dự án theo tag">
      {['all', ...tags].map((tag) => {
        const isActive = tag === activeTag;
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tag)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition active:translate-y-0.5 ${
              isActive
                ? 'border-transparent bg-brand-700 text-white shadow-[0_2px_0_0_#7c2d12] dark:bg-orange-500 dark:text-slate-950 dark:shadow-[0_2px_0_0_#9a3412]'
                : 'border-slate-300 bg-white text-slate-800 shadow-[0_2px_0_0_#cbd5e1] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:shadow-[0_2px_0_0_#020617] dark:hover:bg-slate-800'
            }`}
          >
            {tag === 'all' ? 'Tất cả' : tag}
          </button>
        );
      })}
    </div>
  );
}