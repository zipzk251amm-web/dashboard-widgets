import { useMemo } from 'react';
import DataTable from './DataTable';
import FilterPanel from '../FilterPanel/FilterPanel';
import ChartWidget from '../ChartWidget/ChartWidget';
import { useFetch } from '../../hooks/useFetch';
import { useDebounce } from '../../hooks/useDebounce';
import { useDashboardStore } from '../../store/useDashboardStore';

// Імпортуємо наші нові компоненти з дизайн-системи
import { KpiCard } from '../../ui/molecules/KpiCard';
import { Button } from '../../ui/atoms/Button';

const API_URLS = [
  'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&per_page=300&MRV=1',
  'https://api.worldbank.org/v2/country/all/indicator/SL.UEM.TOTL.ZS?format=json&per_page=300&MRV=1',
  'https://api.worldbank.org/v2/country/all/indicator/SP.DYN.LE00.IN?format=json&per_page=300&MRV=1',
];

const EXCLUDED_CODES = ['RUS'];

export default function DashboardContainer() {
  const { search, minGdp, sortBy, setSearch, setMinGdp, setSortBy, resetFilters } = useDashboardStore();
  
  const debouncedSearch = useDebounce(search, 400);
  const { data: allData, loading, error } = useFetch(API_URLS);

  const gdpData = allData?.[0];
  const unData = allData?.[1];
  const lifeData = allData?.[2];

  const mergedData = useMemo(() => {
    if (!gdpData?.[1] || !unData?.[1] || !lifeData?.[1]) return [];

    const gdpArr = gdpData[1];
    const unArr = unData[1];
    const lifeArr = lifeData[1];

    const unMap = new Map(unArr.map(i => [i.countryiso3code, i.value]));
    const lifeMap = new Map(lifeArr.map(i => [i.countryiso3code, i.value]));

    const excludeWords = /total|income|dividend|members|area|world|only|north america|european union|euro area|south asia|east asia|latin america|sub-saharan|middle east|central asia|pacific|caribbean|africa/i;

    return gdpArr
      .filter(item => {
        if (item.value === null || !item.countryiso3code) return false;
        if (EXCLUDED_CODES.includes(item.countryiso3code)) return false;

        const name = item.country.value;
        const hasBadSymbols = name.includes('&') || name.includes('(') || name.includes(')');
        const hasBadWords = excludeWords.test(name);
        
        return !hasBadSymbols && !hasBadWords;
      })
      .map(item => ({
        id: item.countryiso3code,
        name: item.country.value,
        gdp: item.value,
        unemployment: unMap.get(item.countryiso3code) ?? null,
        lifeExpectancy: lifeMap.get(item.countryiso3code) ?? null,
        year: item.date,
      }));
  }, [gdpData, unData, lifeData]);

  const filteredAndSortedData = useMemo(() => {
    let result = [...mergedData];

    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(item => item.name.toLowerCase().includes(lowerSearch));
    }

    const gdpLimit = Number(minGdp);
    if (gdpLimit > 0) {
      result = result.filter(item => item.gdp >= gdpLimit);
    }

    const [field, direction] = sortBy.split('_');
    result.sort((a, b) => {
      let valA = a[field];
      let valB = b[field];

      if (valA === null) return 1;
      if (valB === null) return -1;

      if (typeof valA === 'string') {
        return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return direction === 'asc' ? valA - valB : valB - valA;
    });

    return result;
  }, [mergedData, debouncedSearch, minGdp, sortBy]);

  const totalCountries = filteredAndSortedData.length;
  const totalGdp = filteredAndSortedData.reduce((sum, item) => sum + (Number(item.gdp) || 0), 0);
  const totalGdpTrillions = (totalGdp / 1e12).toFixed(2); 
  const avgLifeExp = filteredAndSortedData.length > 0 
    ? (filteredAndSortedData.reduce((sum, item) => sum + (Number(item.lifeExpectancy) || 0), 0) / filteredAndSortedData.length).toFixed(1)
    : 0;

  return (
    <div className="dashboard-container">
      <FilterPanel 
        search={search} setSearch={setSearch}
        minGdp={minGdp} setMinGdp={setMinGdp}
        sortBy={sortBy} setSortBy={setSortBy}
        onReset={resetFilters}
      />

      {/* Оновлена сітка KPI-карток */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: 'var(--space-4)', 
        marginTop: 'var(--space-4)' 
      }}>
        <KpiCard title="Країн знайдено" value={totalCountries} change="За фільтрами" isPositive={true} />
        <KpiCard title="Сумарний ВВП" value={`$${totalGdpTrillions} T`} change="Реальні дані" isPositive={true} />
        <KpiCard title="Сер. тривалість життя" value={`${avgLifeExp} років`} change="Реальні дані" isPositive={true} />
      </div>

      <div style={{ marginTop: 'var(--space-4)' }}>
        <ChartWidget data={filteredAndSortedData} />
      </div>

      <div style={{ 
        marginTop: 'var(--space-4)',
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-4)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--color-border)'
      }}>
        <h2 style={{ 
          fontSize: 'var(--font-size-xl)', 
          marginBottom: 'var(--space-3)',
          color: 'var(--color-text-main)' 
        }}>
          Країни світу (Світовий Банк)
        </h2>
        <DataTable 
          data={filteredAndSortedData} 
          loading={loading} 
          error={error}
          sortField={sortBy.split('_')[0]}
          sortDirection={sortBy.split('_')[1]}
          onSort={() => {}}
        />
      </div>
    </div>
  );
}