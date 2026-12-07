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
      aria-label="Chuyển giao diện sáng hoặc tối"
      onClick={() => setDark(!dark)}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-paper-border bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-300 hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark dark:hover:border-charcoal-border-hover"
    >
      <span
        aria-hidden="true"
        className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out ${
            dark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
          }`}
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out ${
            dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
          }`}
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>
      <span>{dark ? 'Tối' : 'Sáng'}</span>
    </button>
  );
}