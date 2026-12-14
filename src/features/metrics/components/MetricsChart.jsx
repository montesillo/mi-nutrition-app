import { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import './MetricsChart.css';

const METRIC_OPTIONS = [
  { key: 'weight', label: 'Peso', unit: 'kg' },
  { key: 'bodyFat', label: 'Grasa corporal', unit: '%' },
  { key: 'muscleMass', label: 'Masa muscular', unit: 'kg' },
];

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatShortDate(dateString) {
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
  }).format(parseLocalDate(dateString));
}

function formatFullDate(dateString) {
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parseLocalDate(dateString));
}

function CustomTooltip(props) {
  const { active, payload, metricLabel, unit } = props;

  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0].payload;
  const value = payload[0].value;

  return (
    <div className="metrics-chart__tooltip">
      <div className="metrics-chart__tooltip-date">
        {formatFullDate(point.date)}
      </div>
      <div className="metrics-chart__tooltip-row">
        <span className="metrics-chart__tooltip-label">{metricLabel}</span>
        <strong className="metrics-chart__tooltip-value">
          {value} <span>{unit}</span>
        </strong>
      </div>
    </div>
  );
}

function MetricsChart(props) {
  const { metrics } = props;

  const [selectedMetricKey, setSelectedMetricKey] = useState('weight');

  const selectedMetric =
    METRIC_OPTIONS.find((option) => option.key === selectedMetricKey) ||
    METRIC_OPTIONS[0];

  const chartData = [...metrics]
    .reverse()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item) => ({
      ...item,
      shortDate: formatShortDate(item.date),
    }));

  return (
    <section className="metrics-chart">
      <header className="metrics-chart__header">
        <div>
          <h2 className="metrics-chart__title">Evolución corporal</h2>
          <p className="metrics-chart__subtitle">
            Tendencia de {selectedMetric.label.toLowerCase()} ({selectedMetric.unit}) a lo largo del tiempo.
          </p>
        </div>

        <div
          className="metrics-chart__tabs"
          role="tablist"
          aria-label="Métrica a visualizar"
        >
          {METRIC_OPTIONS.map((option) => {
            const isActive = option.key === selectedMetric.key;

            return (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`metrics-chart__tab ${
                  isActive ? 'metrics-chart__tab--active' : ''
                }`}
                onClick={() => setSelectedMetricKey(option.key)}
              >
                {option.label}
                <span className="metrics-chart__tab-unit">({option.unit})</span>
              </button>
            );
          })}
        </div>
      </header>

      {chartData.length === 0 ? (
        <p className="metrics-chart__empty">
          Agrega al menos un registro para visualizar tu gráfica de evolución.
        </p>
      ) : (
        <div className="metrics-chart__canvas">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart
              data={chartData}
              margin={{ top: 12, right: 16, left: 0, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--mc-grid)"
                vertical={false}
              />
              <XAxis
                dataKey="shortDate"
                stroke="var(--mc-axis)"
                tick={{ fill: 'var(--mc-axis)', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: 'var(--mc-grid)' }}
                dy={8}
              />
              <YAxis
                stroke="var(--mc-axis)"
                tick={{ fill: 'var(--mc-axis)', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={48}
                domain={[
                  (dataMin) => Math.floor(dataMin - 1),
                  (dataMax) => Math.ceil(dataMax + 1),
                ]}
                tickFormatter={(value) => `${Number(value.toFixed(1))}`}
              />
              <Tooltip
                cursor={{
                  stroke: 'var(--mc-cursor)',
                  strokeWidth: 1,
                  strokeDasharray: '4 4',
                }}
                content={
                  <CustomTooltip
                    metricLabel={selectedMetric.label}
                    unit={selectedMetric.unit}
                  />
                }
              />
              <Line
                type="monotone"
                dataKey={selectedMetric.key}
                stroke="var(--mc-accent)"
                strokeWidth={2.5}
                dot={{
                  r: 4,
                  fill: 'var(--mc-accent)',
                  stroke: 'var(--mc-dot-stroke)',
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 6,
                  fill: 'var(--mc-accent-hover)',
                  stroke: 'var(--mc-dot-stroke)',
                  strokeWidth: 2,
                }}
                isAnimationActive={true}
                animationDuration={300}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default MetricsChart;
