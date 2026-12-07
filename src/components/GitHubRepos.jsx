import { useRepos } from '../hooks/useRepos.js';
import RepoSkeleton from './RepoSkeleton.jsx';

export default function GitHubRepos({ username }) {
  const { repos, loading, error } = useRepos(username);

  if (loading) {
    return <RepoSkeleton />;
  }

  if (error) {
    return (
      <p
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
      >
        Lỗi tải repo GitHub ({error.message}). Vui lòng thử lại sau.
      </p>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        Chưa có repository công khai nào.
      </p>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {repos.slice(0, 6).map((repo) => (
        <li
          key={repo.id}
          className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between gap-2">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-bold text-brand-700 hover:underline dark:text-orange-300"
            >
              {repo.name}
            </a>
            {repo.language && (
              <span className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {repo.language}
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {repo.description || 'Repository trên GitHub cá nhân.'}
          </p>
        </li>
      ))}
    </ul>
  );
}