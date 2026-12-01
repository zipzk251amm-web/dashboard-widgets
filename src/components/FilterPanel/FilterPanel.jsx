import { Button } from '../../ui/atoms/Button';

export default function FilterPanel({ 
  search, setSearch, 
  minGdp, setMinGdp, 
  sortBy, setSortBy, 
  onReset 
}) {
  return (
    <div className="filter-panel">
      <input
        type="text"
        className="filter-input"
        placeholder="Пошук країни..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <select 
        className="filter-select" 
        value={minGdp} 
        onChange={(e) => setMinGdp(e.target.value)}
      >
        <option value="0">ВВП: Будь-який</option>
        <option value="100000000000">ВВП: &gt; $100 млрд</option>
        <option value="1000000000000">ВВП: &gt; $1 трлн</option>
      </select>

      <select 
        className="filter-select" 
        value={sortBy} 
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="name_asc">Назва (А-Я)</option>
        <option value="name_desc">Назва (Я-А)</option>
        <option value="gdp_desc">ВВП (від більшого)</option>
        <option value="gdp_asc">ВВП (від меншого)</option>
      </select>

      <Button variant="secondary" onClick={onReset}>
        Скинути
      </Button>
    </div>
  );
}