const W = 520;
const H = 220;
const PAD = 34;

export default function LineChart({ points, unit, selected, onSelect }) {
  if (!points || points.length === 0) {
    return <p className="text-sm text-slate-500">Chưa có dữ liệu đo.</p>;
  }

  const min = Math.min(...points);
  const max = Math.max(...points);

  const x = (i) => PAD + (i * (W - PAD * 2)) / Math.max(points.length - 1, 1);
  const y = (v) => H - PAD - ((v - min) * (H - PAD * 2)) / (max - min || 1);

  const path = points.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');

  return (
    <svg
      className="block h-auto w-full"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Biểu đồ đường số liệu cảm biến"
    >
      {[0, 1, 2, 3].map((step) => {
        const gy = PAD + (step * (H - PAD * 2)) / 3;
        return (
          <line
            key={step}
            x1={PAD}
            y1={gy}
            x2={W - PAD}
            y2={gy}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeDasharray="3 3"
          />
        );
      })}

      <line
        x1={PAD}
        y1={PAD}
        x2={PAD}
        y2={H - PAD}
        className="stroke-slate-400/70 dark:stroke-slate-600"
      />
      <line
        x1={PAD}
        y1={H - PAD}
        x2={W - PAD}
        y2={H - PAD}
        className="stroke-slate-400/70 dark:stroke-slate-600"
      />

      <text
        x={PAD + 6}
        y={PAD - 10}
        className="fill-slate-600 text-[11px] font-semibold dark:fill-slate-400"
      >
        Max: {max} {unit}
      </text>
      <text
        x={W - PAD}
        y={H - 10}
        textAnchor="end"
        className="fill-slate-600 text-[11px] font-semibold dark:fill-slate-400"
      >
        Min: {min} {unit}
      </text>

      <polyline
        fill="none"
        points={path}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand-700 dark:stroke-orange-400"
      />

      {points.map((v, i) => {
        const isSelected = selected === i;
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
            className={`cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-brand-500 ${
              isSelected
                ? 'fill-brand-700 stroke-brand-700 dark:fill-orange-400 dark:stroke-orange-400'
                : 'fill-white stroke-brand-700 dark:fill-slate-900 dark:stroke-orange-400'
            }`}
          />
        );
      })}
    </svg>
  );
}