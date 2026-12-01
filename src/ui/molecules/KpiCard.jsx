// src/ui/molecules/KpiCard.jsx
import './KpiCard.css';

export const KpiCard = ({ title, value, change, isPositive = true }) => {
  return (
    <div className="kpi-card">
      <h3 className="kpi-card__title">{title}</h3>
      <div className="kpi-card__value">{value}</div>
      {change && (
        <div className={`kpi-card__change ${isPositive ? 'kpi-card__change--positive' : 'kpi-card__change--negative'}`}>
          {isPositive ? '▲' : '▼'} {change}
        </div>
      )}
    </div>
  );
};