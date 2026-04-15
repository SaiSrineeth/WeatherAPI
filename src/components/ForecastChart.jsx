import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function formatLabels(daily) {
  return daily.map((d) => new Date(d.date).toLocaleDateString());
}

export default function ForecastChart({ daily = [], units = 'metric', metric = 'temp' }) {
  // metric: 'temp' | 'humidity' | 'pressure'
  const labels = formatLabels(daily);
  const data = {
    labels,
    datasets: [],
  };

  if (metric === 'temp') {
    data.datasets.push(
      {
        label: 'Min Temp',
        data: daily.map((d) => d.temp_min),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.2)',
      },
      {
        label: 'Max Temp',
        data: daily.map((d) => d.temp_max),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239,68,68,0.2)',
      }
    );
  } else if (metric === 'humidity') {
    data.datasets.push({ label: 'Humidity', data: daily.map((d) => d.humidity), borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.2)' });
  } else if (metric === 'pressure') {
    data.datasets.push({ label: 'Pressure', data: daily.map((d) => d.pressure), borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.2)' });
  }

  const options = {
    responsive: true,
    plugins: { legend: { position: 'top' } },
    scales: { y: { beginAtZero: false } },
  };

  return (
    <div className="chart-card">
      <Line options={options} data={data} />
    </div>
  );
}
