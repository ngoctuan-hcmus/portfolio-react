export default function TagFilter({ tags, activeTag, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc dự án theo nhóm">
      {['all', ...tags].map((tag) => {
        const isActive = tag === activeTag;
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tag)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? 'border-transparent bg-brand-700 text-white dark:bg-brand-400 dark:text-charcoal'
                : 'border-paper-border bg-white text-ink hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark dark:hover:border-charcoal-border-hover'
            }`}
          >
            {tag === 'all' ? 'Tất cả' : tag}
          </button>
        );
      })}
    </div>
  );
}