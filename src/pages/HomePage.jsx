import DashboardContainer from '../components/DataTable/DashboardContainer';
import { useDashboardStore } from '../store/useDashboardStore';

export default function HomePage() {
  const { theme, toggleTheme } = useDashboardStore();

  return (
    <div className={`page ${theme}`}>
      <header className="page-header">
        <h1 className="app__title">Аналітичний дашборд — Світова економіка</h1>
        <button onClick={toggleTheme} className="toggle-btn">
          {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
        </button>
      </header>
      <DashboardContainer />
    </div>
  );
}