export default function Skills({ skills }) {
  return (
    <section id="skills" className="space-y-5">
      <div className="space-y-1">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-caption dark:text-ink-dark-caption">
          04 / Năng lực
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-ink dark:text-ink-dark">
          Kỹ năng chuyên môn
        </h2>
      </div>

      <div className="divide-y divide-paper-border dark:divide-charcoal-border">
        {skills.map((item) => (
          <div key={item.group} className="py-3.5 first:pt-0 last:pb-0">
            <h3 className="font-mono text-xs uppercase tracking-wider text-brand-700 dark:text-brand-400">
              {item.group}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink dark:text-ink-dark">
              {item.items}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}