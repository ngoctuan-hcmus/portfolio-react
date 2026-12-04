export default function Hero() {
  return (
    <section
      id="about"
      className="flex flex-col-reverse items-center justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 md:flex-row dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="max-w-xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-orange-800/50 dark:bg-orange-950/60 dark:text-orange-300">
          <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
          ĐH Khoa học Tự nhiên · ĐHQG-HCM
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Xin chào, mình là Nguyễn Ngọc Tuấn
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Sinh viên ngành <strong>Vật lý – Tin học</strong>, yêu thích mô phỏng vật lý, thiết kế mạch điều khiển nhúng (Arduino / PLC) và xây dựng giao diện web trực quan bằng React &amp; Next.js.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="#projects"
            className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-[0_2px_0_0_#7c2d12] transition hover:brightness-110 active:translate-y-0.5 active:shadow-none dark:bg-orange-500 dark:text-slate-950 dark:shadow-[0_2px_0_0_#9a3412]"
          >
            Xem dự án
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_2px_0_0_#cbd5e1] transition hover:bg-slate-50 active:translate-y-0.5 active:shadow-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:shadow-[0_2px_0_0_#020617] dark:hover:bg-slate-700"
          >
            Liên hệ
          </a>
        </div>
      </div>

      <div className="shrink-0">
        <img
          src="/NgocTuandz.jpg"
          alt="Ảnh chân dung Nguyễn Ngọc Tuấn"
          width={160}
          height={160}
          className="h-40 w-40 rounded-2xl border-2 border-brand-500 object-cover object-top shadow-md"
        />
      </div>
    </section>
  );
}