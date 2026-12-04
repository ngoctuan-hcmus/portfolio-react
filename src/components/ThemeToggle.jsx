import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function ThemeToggle() {
  const [dark, setDark] = useLocalStorage('dark', false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-[0_2px_0_0_#cbd5e1] transition active:translate-y-0.5 active:shadow-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-[0_2px_0_0_#020617]"
    >
      <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
      <span>{dark ? 'Chế độ sáng' : 'Chế độ tối'}</span>
    </button>
  );
}