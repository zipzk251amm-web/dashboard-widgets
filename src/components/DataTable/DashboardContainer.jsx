import { useState, useEffect } from 'react';
import DataTable from './DataTable';
import KpiCard from '../KpiCard/KpiCard';

export default function DashboardContainer() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const urls = [
          'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&per_page=300&MRV=1',
          'https://api.worldbank.org/v2/country/all/indicator/SL.UEM.TOTL.ZS?format=json&per_page=300&MRV=1',
          'https://api.worldbank.org/v2/country/all/indicator/SP.DYN.LE00.IN?format=json&per_page=300&MRV=1',
        ];

        const responses = await Promise.all(urls.map(url => fetch(url)));
        
        responses.forEach(res => {
          if (!res.ok) throw new Error('Помилка мережі при запиті до Світового банку');
        });

        const jsonData = await Promise.all(responses.map(res => res.json()));

        const gdpData = jsonData[0][1] || [];
        const unemploymentData = jsonData[1][1] || [];
        const lifeExpData = jsonData[2][1] || [];

        const unemploymentMap = new Map(unemploymentData.map(item => [item.countryiso3code, item.value]));
        const lifeExpMap = new Map(lifeExpData.map(item => [item.countryiso3code, item.value]));

        const combinedData = gdpData
          .filter(item => item.value !== null && item.countryiso3code)
          .map(item => ({
            id: item.countryiso3code,
            name: item.country.value,
            gdp: item.value,
            unemployment: unemploymentMap.get(item.countryiso3code) ?? null,
            lifeExpectancy: lifeExpMap.get(item.countryiso3code) ?? null,
            year: item.date,
          }));

        if (isMounted) setData(combinedData);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();
    return () => { isMounted = false; };
  }, []);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (valA === null) return 1;
    if (valB === null) return -1;

    if (typeof valA === 'string') {
      return sortDirection === 'asc' 
        ? valA.localeCompare(valB) 
        : valB.localeCompare(valA);
    }
    return sortDirection === 'asc' ? valA - valB : valB - valA;
  });

  const totalCountries = data.length;
  const totalGdp = data.reduce((sum, item) => sum + (Number(item.gdp) || 0), 0);
  const totalGdpTrillions = (totalGdp / 1e12).toFixed(2); 
  
  const avgLifeExp = data.length > 0 
    ? (data.reduce((sum, item) => sum + (Number(item.lifeExpectancy) || 0), 0) / data.length).toFixed(1)
    : 0;

  return (
    <div className="dashboard-container">
      <div className="kpi-grid">
        <KpiCard title="Країн у базі" value={totalCountries} change="World Bank" trend="up" />
        <KpiCard title="Сумарний ВВП" value={`$${totalGdpTrillions} T`} change="Реальні дані" trend="up" />
        <KpiCard title="Сер. тривалість життя" value={`${avgLifeExp} років`} change="Реальні дані" trend="up" />
      </div>

      <div className="widget">
        <h2 className="widget__title">Країни світу (Світовий Банк)</h2>
        <DataTable 
          data={sortedData} 
          loading={loading} 
          error={error}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      </div>
    </div>
  );
}