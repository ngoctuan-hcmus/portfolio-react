export default function Footer() {
  return (
    <footer className="border-t border-paper-border py-6 transition-colors duration-300 dark:border-charcoal-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 text-xs text-ink-caption sm:flex-row dark:text-ink-dark-caption">
        <span>
          © 2026 Nguyễn Ngọc Tuấn · Khoa Vật lý – Vật lý kỹ thuật, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
        </span>
        <span className="font-mono">PHY10615 · Portfolio v2</span>
      </div>
    </footer>
  );
}