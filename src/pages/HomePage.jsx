import { useEffect } from 'react';
import DashboardContainer from '../components/DataTable/DashboardContainer';
import { useDashboardStore } from '../store/useDashboardStore';
import { Button } from '../ui/atoms/Button';

export default function HomePage() {
  const { theme, toggleTheme } = useDashboardStore();

  // Синхронізуємо тему з CSS-токенами
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: 'var(--space-4)',
      backgroundColor: 'var(--color-bg-main)',
      color: 'var(--color-text-main)',
      transition: 'background-color 0.3s ease'
    }}>
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 'var(--space-5)',
        maxWidth: '1100px', 
        margin: '0 auto var(--space-5) auto' 
      }}>
        <h1 style={{ 
          fontSize: 'var(--font-size-xxl)', 
          fontWeight: '700',
          margin: 0
        }}>
          Аналітичний дашборд — Світова економіка
        </h1>
        
        <Button variant="secondary" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
        </Button>
      </header>

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <DashboardContainer />
      </div>
    </div>
  );
}