import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          <svg
            className="h-9 w-11 shrink-0"
            viewBox="0 0 88 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="ntSignalGrad"
                x1="16"
                y1="50"
                x2="78"
                y2="10"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C8430B" />
                <stop offset="55%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#FB923C" />
              </linearGradient>
            </defs>
            <path
              className="fill-slate-900 dark:fill-slate-100"
              d="M8 48V12H18.5L32.5 33V12H42V48H31.8L17.5 26.5V48H8Z"
            />
            <path
              className="fill-slate-900 dark:fill-slate-100"
              d="M48 12H80V21H69V48H59V21H48V12Z"
            />
            <path
              d="M6 39H23L29 24L38 45L47 17L55 34H82"
              stroke="url(#ntSignalGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Ngọc Tuấn
            </span>
            <span className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
              Physics · Embedded · Web
            </span>
          </div>
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-5 text-sm font-medium text-slate-600 sm:flex dark:text-slate-300"
        >
          <a href="#projects" className="hover:text-brand-700 hover:underline underline-offset-4 dark:hover:text-orange-300">
            Dự án
          </a>
          <a href="#lab" className="hover:text-brand-700 hover:underline underline-offset-4 dark:hover:text-orange-300">
            Số liệu đo
          </a>
          <a href="#repos" className="hover:text-brand-700 hover:underline underline-offset-4 dark:hover:text-orange-300">
            GitHub
          </a>
          <a href="#contact" className="hover:text-brand-700 hover:underline underline-offset-4 dark:hover:text-orange-300">
            Liên hệ
          </a>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}