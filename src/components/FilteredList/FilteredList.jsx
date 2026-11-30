import { useState } from 'react';

export default function FilteredList({ items, categories }) {
  const [category, setCategory] = useState('all');

  const visibleItems =
    category === 'all' ? items : items.filter((i) => i.category === category);

  return (
    <div className="filtered-list">
      <label className="filtered-list__label">
        Категорія:
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </label>

      <ul className="filtered-list__items">
        {visibleItems.map((item) => (
          <li key={item.id} className="filtered-list__item">
            <span>{item.name}</span>
            <span className="filtered-list__amount">
              {item.amount !== 0 ? `₴ ${item.amount}` : '—'}
            </span>
          </li>
        ))}
      </ul>

      {visibleItems.length === 0 && (
        <p className="filtered-list__empty">Немає елементів</p>
      )}
    </div>
  );
}