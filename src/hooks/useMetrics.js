import { useState } from 'react';

const INITIAL_METRICS = [
  {
    id: 'metric-5',
    date: '2026-12-06',
    weight: 72.4,
    height: 175,
    bodyFat: 18.1,
    muscleMass: 35.1,
  },
  {
    id: 'metric-4',
    date: '2026-11-26',
    weight: 73.0,
    height: 175,
    bodyFat: 18.6,
    muscleMass: 34.8,
  },
  {
    id: 'metric-3',
    date: '2026-11-12',
    weight: 73.8,
    height: 175,
    bodyFat: 19.2,
    muscleMass: 34.5,
  },
  {
    id: 'metric-2',
    date: '2026-10-29',
    weight: 74.5,
    height: 175,
    bodyFat: 19.8,
    muscleMass: 34.2,
  },
  {
    id: 'metric-1',
    date: '2026-10-15',
    weight: 75.2,
    height: 175,
    bodyFat: 20.4,
    muscleMass: 33.9,
  },
];

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function useMetrics() {
  const [metrics, setMetrics] = useState(INITIAL_METRICS);

  function addMetric(newMetric) {
    const metricRecord = {
      id: `metric-${Date.now()}`,
      date: getTodayDateString(),
      weight: Number(newMetric.weight),
      height: Number(newMetric.height),
      bodyFat: Number(newMetric.bodyFat),
      muscleMass: Number(newMetric.muscleMass),
    };

    setMetrics((prevMetrics) => [metricRecord, ...prevMetrics]);
  }

  return {
    metrics,
    addMetric,
  };
}

export default useMetrics;
