export default function KpiCard({ title, value, change, trend }) {
  return (
    <article className={`kpi-card kpi-card--${trend}`}>
      <h3 className="kpi-card__title">{title}</h3>
      <p className="kpi-card__value">{value}</p>
      <span className="kpi-card__change">
        {trend === 'up' ? '▲' : '▼'} {change}
      </span>
    </article>
  );
}