import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '../../ui/atoms/Button';

// Кастомний компонент для вигляду Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        padding: 'var(--space-2) var(--space-3)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-md)',
        color: 'var(--color-text-main)'
      }}>
        <p style={{ margin: 0, fontWeight: 'bold', marginBottom: '4px' }}>{label}</p>
        <p style={{ margin: 0, color: 'var(--color-primary)' }}>
          ВВП: {payload[0].value} трлн $
        </p>
      </div>
    );
  }
  return null;
};

export default function ChartWidget({ data }) {
  const [chartType, setChartType] = useState('bar');

  const chartData = [...data]
    .sort((a, b) => b.gdp - a.gdp)
    .slice(0, 10)
    .map(item => ({
      name: item.name,
      gdp: Number((item.gdp / 1e12).toFixed(2))
    }));

  return (
    <div style={{ 
      backgroundColor: 'var(--color-surface)', 
      padding: 'var(--space-4)', 
      borderRadius: 'var(--radius-lg)', 
      border: '1px solid var(--color-border)',
      boxShadow: 'var(--shadow-sm)',
      marginBottom: 'var(--space-4)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
        <h2 style={{ margin: 0, fontSize: 'var(--font-size-xl)', color: 'var(--color-text-main)' }}>
          Топ-10 країн за ВВП (трлн $)
        </h2>
        
        <div className="chart-controls">
          <Button 
            variant={chartType === 'bar' ? 'primary' : 'secondary'} 
            onClick={() => setChartType('bar')}
          >
            Стовпчики
          </Button>
          <Button 
            variant={chartType === 'line' ? 'primary' : 'secondary'} 
            onClick={() => setChartType('line')}
          >
            Лінія
          </Button>
        </div>
      </div>

      <div style={{ height: '300px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                height={80} 
                tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} 
                axisLine={{ stroke: 'var(--color-border)' }}
                tickLine={{ stroke: 'var(--color-border)' }}
              />
              <YAxis 
                tick={{ fill: 'var(--color-text-muted)' }} 
                axisLine={{ stroke: 'var(--color-border)' }}
                tickLine={{ stroke: 'var(--color-border)' }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
              {/* Використовуємо var(--color-primary) для кольору стовпчика */}
              <Bar dataKey="gdp" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                height={80} 
                tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} 
                axisLine={{ stroke: 'var(--color-border)' }}
                tickLine={{ stroke: 'var(--color-border)' }}
              />
              <YAxis 
                tick={{ fill: 'var(--color-text-muted)' }} 
                axisLine={{ stroke: 'var(--color-border)' }}
                tickLine={{ stroke: 'var(--color-border)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="gdp" stroke="var(--color-primary)" strokeWidth={2} dot={{ fill: 'var(--color-primary)', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}