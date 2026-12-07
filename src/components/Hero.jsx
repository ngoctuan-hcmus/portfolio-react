export default function Hero() {
  return (
    <section
      id="about"
      className="grid items-center gap-10 pb-14 md:grid-cols-[1fr_220px]"
    >
      <div className="space-y-5">
        <p className="font-mono text-xs tracking-wide text-brand-700 dark:text-brand-400">
          Vật lý tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
        </p>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl dark:text-ink-dark">
          Nguyễn Ngọc Tuấn
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg dark:text-ink-dark-muted">
          Sinh viên ngành <strong className="font-semibold text-ink dark:text-ink-dark">Vật lý tin học</strong>, yêu thích mô phỏng số, thiết kế mạch điều khiển nhúng (Arduino / PLC) và xây dựng giao diện web rõ ràng, dễ kiểm chứng bằng React &amp; Next.js.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a
            href="#projects"
            className="rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 dark:bg-brand-400 dark:text-charcoal dark:hover:bg-brand-100"
          >
            Xem 5 dự án
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-paper-border bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark dark:hover:border-charcoal-border-hover"
          >
            Liên hệ →
          </a>
          <a
            href="https://github.com/ngoctuan-hcmus"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink hover:underline underline-offset-4 dark:text-ink-dark-muted dark:hover:text-ink-dark"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <figure className="mx-auto w-48 space-y-2 md:mx-0 md:w-full">
        <div className="aspect-[4/5] overflow-hidden rounded-xl border border-paper-border bg-white p-1.5 transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface">
          <img
            src="/NgocTuandz.jpg"
            alt="Ảnh chân dung Nguyễn Ngọc Tuấn"
            width={220}
            height={275}
            className="h-full w-full rounded-lg object-cover object-top"
          />
        </div>
        <figcaption className="text-center font-mono text-[11px] text-ink-caption dark:text-ink-dark-caption">
          TP.HCM · PHY10615
        </figcaption>
      </figure>
    </section>
  );
}