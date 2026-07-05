export function BarChart({ data, bars = ['value1', 'value2'], colors = ['bg-civic-500', 'bg-civic-300'], height = 'h-48', showLegend = true }) {
  if (!data || data.length === 0) return null;

  const maxVal = Math.max(...data.flatMap((d) => bars.map((b) => d[b] || 0)));

  return (
    <div>
      {showLegend && bars.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
          {bars.map((bar, i) => (
            <span key={bar} className="flex items-center gap-1.5">
              <span className={`inline-block h-2.5 w-2.5 rounded ${colors[i] || colors[0]}`} />
              {bar}
            </span>
          ))}
        </div>
      )}
      <div className={`flex items-end gap-1 sm:gap-2 ${height}`}>
        {data.map((item, i) => (
          <div key={i} className="flex flex-1 flex-col items-center justify-end h-full">
            <div className="flex w-full flex-col items-center justify-end gap-0.5 h-full">
              {bars.map((bar, j) => {
                const val = item[bar] || 0;
                const pct = maxVal > 0 ? (val / maxVal) * 100 : 0;
                return (
                  <div
                    key={bar}
                    className={`w-full rounded-t transition-all duration-500 ${colors[j] || colors[0]}`}
                    style={{ height: `${pct}%`, minHeight: val > 0 ? '4px' : '0' }}
                    title={`${bar}: ${val}`}
                    role="img"
                    aria-label={`${bar}: ${val}`}
                  />
                );
              })}
            </div>
            <span className="mt-1.5 text-[10px] text-gray-400 dark:text-gray-500">{item.month || item.label || ''}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LineChart({ data, lines = [{ key: 'value', color: 'stroke-civic-500' }], height = 'h-48' }) {
  if (!data || data.length === 0) return null;

  const allValues = data.flatMap((d) => lines.map((l) => d[l.key] || 0));
  const maxVal = Math.max(...allValues);
  const minVal = Math.min(...allValues);
  const range = maxVal - minVal || 1;

  const w = 100;
  const h = 40;
  const points = lines.map((line) =>
    data.map((d, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((d[line.key] - minVal) / range) * h;
      return `${x},${y}`;
    })
  );

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`w-full ${height}`} preserveAspectRatio="none">
      {points.map((pts, i) => (
        <polyline key={i} fill="none" className={lines[i].color || 'stroke-civic-500'} strokeWidth="1.5" vectorEffect="non-scaling-stroke" points={pts.join(' ')} />
      ))}
      {data[0] && lines.map((line, li) =>
        data.map((d, i) => {
          const x = (i / (data.length - 1)) * w;
          const y = h - ((d[line.key] - minVal) / range) * h;
          return <circle key={`${li}-${i}`} cx={x} cy={y} r="1" className={line.color?.replace('stroke', 'fill') || 'fill-civic-500'} />;
        })
      )}
    </svg>
  );
}

export function DonutChart({ percentage = 0, size = 120, strokeWidth = 8, color = 'stroke-civic-500', label = '' }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percentage / 100) * circ;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="stroke-gray-200 dark:stroke-gray-700" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" className={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <span className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{percentage}%</span>
      {label && <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>}
    </div>
  );
}
