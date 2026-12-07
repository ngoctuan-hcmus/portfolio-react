export default function Skills({ skills }) {
  return (
    <section
      id="skills"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Kỹ năng chuyên môn
      </h2>
      <ul className="flex flex-wrap gap-2 text-xs font-semibold">
        {skills.map((skill, index) => (
          <li
            key={skill}
            className={`rounded-lg border px-3 py-1.5 ${
              index === 0
                ? 'border-brand-100 bg-brand-50 text-brand-700 dark:border-orange-800/50 dark:bg-orange-950/60 dark:text-orange-300'
                : 'border-slate-200 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}