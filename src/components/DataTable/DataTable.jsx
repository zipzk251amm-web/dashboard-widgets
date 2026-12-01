import { useNavigate } from 'react-router-dom';
import { useDashboardStore } from '../../store/useDashboardStore';

export default function DataTable({ 
  data, loading, error, sortField, sortDirection, onSort 
}) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useDashboardStore();

  if (loading) return <p className="state-msg">⏳ Завантаження даних...</p>;
  if (error) return <p className="state-msg state-msg--error">❌ Помилка: {error}</p>;
  if (!data || data.length === 0) return <p className="state-msg">📭 Даних немає</p>;

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '⬆️' : '⬇️';
  };

  const formatGdp = (val) => {
    if (val === null || val === undefined) return '—';
    if (val > 1e12) return `$${(val / 1e12).toFixed(2)} T`;
    if (val > 1e9) return `$${(val / 1e9).toFixed(2)} B`;
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th></th>
            <th onClick={() => onSort('name')} className="sortable">Країна {getSortIcon('name')}</th>
            <th onClick={() => onSort('gdp')} className="sortable">ВВП {getSortIcon('gdp')}</th>
            <th onClick={() => onSort('unemployment')} className="sortable">Безробіття {getSortIcon('unemployment')}</th>
            <th onClick={() => onSort('lifeExpectancy')} className="sortable">Тривалість життя {getSortIcon('lifeExpectancy')}</th>
            <th>Рік</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            const isFavorite = favorites.includes(item.id);
            return (
              <tr key={item.id}>
                <td onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }} style={{ cursor: 'pointer' }}>
                  <span className={`star ${isFavorite ? 'active' : ''}`}>
                    {isFavorite ? '★' : '☆'}
                  </span>
                </td>
                <td onClick={() => navigate(`/country/${item.id}`)} style={{ cursor: 'pointer', color: '#4a90e2' }}>
                  {item.name}
                </td>
                <td>{formatGdp(item.gdp)}</td>
                <td>{item.unemployment !== null ? `${item.unemployment.toFixed(1)}%` : '—'}</td>
                <td>{item.lifeExpectancy !== null ? item.lifeExpectancy.toFixed(1) : '—'}</td>
                <td>{item.year}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}