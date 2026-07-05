const severityColors = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#f97316',
  critical: '#ef4444',
};

export default function MapPin({ x, y, severity = 'low', isActive = false, onClick }) {
  const color = severityColors[severity] || severityColors.low;

  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      <circle
        cx={x}
        cy={y}
        r={isActive ? 10 : 7}
        fill={color}
        opacity={isActive ? 1 : 0.85}
        stroke="white"
        strokeWidth={isActive ? 3 : 2}
        className="transition-all duration-200"
      />
      <circle
        cx={x}
        cy={y}
        r={isActive ? 16 : 12}
        fill={color}
        opacity={0.15}
        className={isActive ? 'animate-ping' : ''}
      />
    </g>
  );
}
