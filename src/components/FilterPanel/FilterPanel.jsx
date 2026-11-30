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
        placeholder="Пошук країни..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
        className="filter-input"
      />
      
      <select 
        value={minGdp} 
        onChange={(e) => setMinGdp(e.target.value)}
        className="filter-select"
      >
        <option value="0">ВВП: Будь-який</option>
        <option value="100000000000">ВВП: більше $100B</option>
        <option value="1000000000000">ВВП: більше $1T</option>
      </select>

      <select 
        value={sortBy} 
        onChange={(e) => setSortBy(e.target.value)}
        className="filter-select"
      >
        <option value="name_asc">Назва (А-Я)</option>
        <option value="name_desc">Назва (Я-А)</option>
        <option value="gdp_desc">ВВП (від більшого)</option>
        <option value="gdp_asc">ВВП (від меншого)</option>
      </select>

      <button onClick={onReset} className="filter-reset-btn">Скинути</button>
    </div>
  );
}