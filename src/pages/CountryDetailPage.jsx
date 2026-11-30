import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useTheme } from '../context/ThemeContext';

export default function CountryDetailPage() {
  const { code } = useParams();
  const { theme, toggleTheme } = useTheme();

  const url = `https://api.worldbank.org/v2/country/${code}?format=json`;
  const { data, loading, error } = useFetch(url);

  return (
    <div className={`page ${theme}`}>
      <header className="page-header">
        <Link to="/" className="back-btn">← Назад до списку</Link>
        <button onClick={toggleTheme} className="toggle-btn">
          {theme === 'light' ? '🌙 Темна' : '☀️ Світла'}
        </button>
      </header>

      {loading && <p className="state-msg">⏳ Завантаження деталей...</p>}
      {error && <p className="state-msg state-msg--error">❌ Помилка: {error}</p>}
      
      {data && data[1] && data[1].length > 0 ? (
        <div className="widget">
          <h2 className="widget__title">Деталі країни: {data[1][0].name}</h2>
          <div className="details-grid">
            <div className="detail-item">
              <strong>Регіон:</strong> <span>{data[1][0].region.value}</span>
            </div>
            <div className="detail-item">
              <strong>Дохід:</strong> <span>{data[1][0].incomeLevel.value}</span>
            </div>
            <div className="detail-item">
              <strong>Столиця:</strong> <span>{data[1][0].capitalCity}</span>
            </div>
            <div className="detail-item">
              <strong>Координати:</strong> <span>{data[1][0].latitude}, {data[1][0].longitude}</span>
            </div>
          </div>
        </div>
      ) : (
        !loading && !error && <p className="state-msg">📭 Країну з кодом {code} не знайдено</p>
      )}
    </div>
  );
}