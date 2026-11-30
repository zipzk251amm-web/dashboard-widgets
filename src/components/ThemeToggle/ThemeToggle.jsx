import { useState } from 'react';

export default function ThemeToggle({ children }) {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`theme-box ${isDark ? 'theme-box--dark' : 'theme-box--light'}`}>
      <div className="theme-box__header">
        <span>{isDark ? '🌙 Темна тема' : '☀️ Світла тема'}</span>
        <button
          onClick={() => setIsDark((v) => !v)}
          className="toggle-btn"
        >
          Перемкнути
        </button>
      </div>
      <div className="theme-box__content">{children}</div>
    </div>
  );
}