import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-paper-border bg-paper/90 backdrop-blur-md transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#top" className="flex items-center gap-3 rounded-lg p-0.5">
          <svg
            className="h-8 w-10 shrink-0"
            viewBox="0 0 88 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              className="fill-ink dark:fill-ink-dark"
              d="M8 48V12H18.5L32.5 33V12H42V48H31.8L17.5 26.5V48H8Z"
            />
            <path
              className="fill-ink dark:fill-ink-dark"
              d="M48 12H80V21H69V48H59V21H48V12Z"
            />
            <path
              d="M6 39H23L29 24L38 45L47 17L55 34H82"
              className="stroke-brand-500 dark:stroke-brand-400"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-ink dark:text-ink-dark">
              Nguyễn Ngọc Tuấn
            </span>
            <span className="block font-mono text-[11px] text-ink-caption dark:text-ink-dark-caption">
              Physics · Embedded · Web
            </span>
          </div>
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-6 text-sm text-ink-muted sm:flex dark:text-ink-dark-muted"
        >
          <a
            href="#projects"
            className="transition-colors hover:text-ink hover:underline underline-offset-4 dark:hover:text-ink-dark"
          >
            Dự án
          </a>
          <a
            href="#lab"
            className="transition-colors hover:text-ink hover:underline underline-offset-4 dark:hover:text-ink-dark"
          >
            Số liệu
          </a>
          <a
            href="#repos"
            className="transition-colors hover:text-ink hover:underline underline-offset-4 dark:hover:text-ink-dark"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-ink hover:underline underline-offset-4 dark:hover:text-ink-dark"
          >
            Liên hệ
          </a>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}