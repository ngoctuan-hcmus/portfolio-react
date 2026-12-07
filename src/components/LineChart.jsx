const W = 540;
const H = 230;
const PAD = 34;

export default function LineChart({ points, unit, selected, onSelect }) {
  if (!points || points.length === 0) {
    return (
      <p className="text-sm text-ink-muted dark:text-ink-dark-muted">
        Chưa có dữ liệu đo.
      </p>
    );
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const safeSelected = Math.max(0, Math.min(selected ?? 0, points.length - 1));

  const x = (i) => PAD + (i * (W - PAD * 2)) / Math.max(points.length - 1, 1);
  const y = (v) => H - PAD - ((v - min) * (H - PAD * 2)) / (max - min || 1);

  const linePts = points.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const areaPts = `${x(0).toFixed(1)},${H - PAD} ${linePts} ${x(points.length - 1).toFixed(1)},${H - PAD}`;
  const selX = x(safeSelected).toFixed(1);

  return (
    <svg
      className="block h-auto w-full text-brand-500 dark:text-brand-400"
      viewBox={`0 0 ${W} ${H}`}
      role="group"
      aria-label="Biểu đồ đường số liệu cảm biến"
    >
      <defs>
        <linearGradient id="labAreaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {[0, 1, 2, 3].map((step) => {
        const gy = PAD + (step * (H - PAD * 2)) / 3;
        return (
          <line
            key={step}
            x1={PAD}
            y1={gy}
            x2={W - PAD}
            y2={gy}
            className="stroke-paper-border dark:stroke-charcoal-border"
            strokeDasharray="3 3"
          />
        );
      })}

      <line
        x1={PAD}
        y1={PAD}
        x2={PAD}
        y2={H - PAD}
        className="stroke-paper-border-hover dark:stroke-charcoal-border-hover"
      />
      <line
        x1={PAD}
        y1={H - PAD}
        x2={W - PAD}
        y2={H - PAD}
        className="stroke-paper-border-hover dark:stroke-charcoal-border-hover"
      />

      <line
        x1={selX}
        y1={PAD}
        x2={selX}
        y2={H - PAD}
        className="stroke-brand-500/45 dark:stroke-brand-400/45"
        strokeDasharray="4 3"
      />

      <text
        x={PAD + 6}
        y={PAD - 12}
        className="fill-ink-caption font-mono text-[11px] dark:fill-ink-dark-caption"
      >
        Max: {max} {unit}
      </text>
      <text
        x={W - PAD}
        y={H - 10}
        textAnchor="end"
        className="fill-ink-caption font-mono text-[11px] dark:fill-ink-dark-caption"
      >
        Min: {min} {unit}
      </text>

      <polygon points={areaPts} fill="url(#labAreaFill)" />

      <polyline
        fill="none"
        points={linePts}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand-500 dark:stroke-brand-400"
      />

      {points.map((v, i) => {
        const isSelected = safeSelected === i;
        return (
          <circle
            key={i}
            cx={x(i)}
            cy={y(v)}
            r={isSelected ? 6.5 : 4}
            tabIndex={0}
            role="button"
            aria-label={`Mẫu ${i + 1}: ${v} ${unit}`}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(i);
              }
            }}
            strokeWidth="2"
            className={`cursor-pointer transition-all ${
              isSelected
                ? 'fill-brand-500 stroke-brand-500 dark:fill-brand-400 dark:stroke-brand-400'
                : 'fill-white stroke-brand-500 dark:fill-charcoal-surface dark:stroke-brand-400'
            }`}
          />
        );
      })}
    </svg>
  );
}