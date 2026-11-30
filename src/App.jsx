import WidgetShell from './components/WidgetShell/WidgetShell';
import KpiCard from './components/KpiCard/KpiCard';
import Counter from './components/Counter/Counter';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import FilteredList from './components/FilteredList/FilteredList';
import { kpiData, listItems, categories } from './data/mockData';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <h1 className="app__title">Аналітичний дашборд</h1>

      <WidgetShell title="Ключові показники" subtitle="Останні 30 днів">
        <div className="kpi-grid">
          {kpiData.map((kpi) => (
            <KpiCard key={kpi.id} {...kpi} />
          ))}
        </div>
      </WidgetShell>

      <div className="app__row">
        <WidgetShell title="Лічильник">
          <Counter label="Переглядів" step={1} initial={0} />
        </WidgetShell>

        <WidgetShell title="Тема секції">
          <ThemeToggle>
            <p>Цей текст змінює колір залежно від теми.</p>
          </ThemeToggle>
        </WidgetShell>
      </div>

      <WidgetShell title="Останні події">
        <FilteredList items={listItems} categories={categories} />
      </WidgetShell>
    </div>
  );
}