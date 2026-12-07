import { useRepos } from '../hooks/useRepos.js';
import RepoSkeleton from './RepoSkeleton.jsx';

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  'C++': '#f34b7d',
};

export default function GitHubRepos({ username }) {
  const { repos, loading, error } = useRepos(username);

  if (loading) {
    return <RepoSkeleton />;
  }

  if (error) {
    return (
      <p
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
      >
        Lỗi tải repo GitHub ({error.message}). Vui lòng thử lại sau.
      </p>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <p className="rounded-xl border border-paper-border bg-white px-4 py-3 text-sm text-ink-muted dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark-muted">
        Chưa có repository công khai nào.
      </p>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {repos.slice(0, 6).map((repo) => (
        <li
          key={repo.id}
          className="flex flex-col justify-between gap-2.5 rounded-xl border border-paper-border bg-white p-4 transition-colors hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-surface dark:hover:border-charcoal-border-hover"
        >
          <div className="flex items-center justify-between gap-2">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm font-semibold text-brand-700 hover:underline underline-offset-4 dark:text-brand-400"
            >
              {repo.name} <span aria-hidden="true">↗</span>
            </a>
            {repo.language && (
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted dark:text-ink-dark-muted">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: LANG_COLORS[repo.language] ?? '#8E8C86' }}
                />
                {repo.language}
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-ink-muted dark:text-ink-dark-muted">
            {repo.description || 'Repository trên GitHub cá nhân.'}
          </p>
        </li>
      ))}
    </ul>
  );
}