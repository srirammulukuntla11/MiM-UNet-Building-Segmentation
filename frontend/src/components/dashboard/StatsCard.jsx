export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  badge,
  badgeType = "primary",
}) {
  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <div className="metric-icon-box">
          {icon}
        </div>
        {badge && (
          <span className={`metric-badge ${badgeType}`}>
            {badge}
          </span>
        )}
      </div>

      <div className="metric-card-body">
        <div className="metric-value">{value}</div>
        <div className="metric-title">{title}</div>
        {subtitle && <div className="metric-subtitle">{subtitle}</div>}
      </div>
    </div>
  );
}