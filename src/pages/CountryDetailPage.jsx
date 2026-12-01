import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDashboardStore } from '../store/useDashboardStore';
import { Button } from '../ui/atoms/Button';

export default function CountryDetailPage() {
  const { code } = useParams();
  const { theme } = useDashboardStore();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  // Синхронізуємо тему
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Завантаження даних про країну
  useEffect(() => {
    const fetchCountry = async () => {
      try {
        setLoading(true);
        // Запит до World Bank API для отримання деталей про країну
        const res = await fetch(`https://api.worldbank.org/v2/country/${code}?format=json`);
        const data = await res.json();
        if (data && data[1] && data[1].length > 0) {
          setCountry(data[1][0]);
        }
      } catch (err) {
        console.error("Помилка завантаження", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCountry();
  }, [code]);

  if (loading) return <div style={{ padding: 'var(--space-5)', color: 'var(--color-text-main)' }}>Завантаження...</div>;
  if (!country) return <div style={{ padding: 'var(--space-5)', color: 'var(--color-text-main)' }}>Країну не знайдено</div>;

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: 'var(--space-4)',
      backgroundColor: 'var(--color-bg-main)', // Темний фон
      color: 'var(--color-text-main)'           // Світлий текст
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Верхня панель з кнопками */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Button variant="secondary">← Назад до списку</Button>
          </Link>
          
          <Button variant="secondary" style={{ color: '#f5b041', borderColor: '#f5b041' }}>
            ☆ Додати до обраного
          </Button>
        </div>

        {/* Заголовок */}
        <h1 style={{ fontSize: 'var(--font-size-xxl)', marginBottom: 'var(--space-4)' }}>
          Деталі країни: {country.name}
        </h1>

        {/* Блок з даними */}
        <div style={{ 
          backgroundColor: 'var(--color-surface)', // Колір картки
          padding: 'var(--space-5)', 
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
            <div>
              <strong style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: 'var(--font-size-sm)' }}>Регіон:</strong>
              <span style={{ fontSize: 'var(--font-size-lg)' }}>{country.region?.value || 'Невідомо'}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: 'var(--font-size-sm)' }}>Дохід:</strong>
              <span style={{ fontSize: 'var(--font-size-lg)' }}>{country.incomeLevel?.value || 'Невідомо'}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: 'var(--font-size-sm)' }}>Столиця:</strong>
              <span style={{ fontSize: 'var(--font-size-lg)' }}>{country.capitalCity || 'Невідомо'}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: 'var(--font-size-sm)' }}>Координати:</strong>
              <span style={{ fontSize: 'var(--font-size-lg)' }}>{country.longitude}, {country.latitude}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}