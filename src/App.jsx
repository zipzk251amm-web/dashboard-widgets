import DashboardContainer from './components/DataTable/DashboardContainer';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <h1 className="app__title">Аналітичний дашборд — Світова економіка</h1>
      <DashboardContainer />
    </div>
  );
}