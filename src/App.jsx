import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CountryDetailPage from './pages/CountryDetailPage';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/country/:code" element={<CountryDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}