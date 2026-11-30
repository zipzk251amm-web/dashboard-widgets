import { useState } from 'react';

export default function Counter({ label = 'Лічильник', step = 1, initial = 0 }) {
  const [count, setCount] = useState(initial);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);
  const reset     = () => setCount(initial);

  return (
    <div className="counter">
      <p className="counter__label">{label}</p>
      <div className="counter__controls">
        <button onClick={decrement} aria-label="Зменшити">−</button>
        <output className="counter__value">{count}</output>
        <button onClick={increment} aria-label="Збільшити">+</button>
      </div>
      <button className="counter__reset" onClick={reset}>Скинути</button>
    </div>
  );
}