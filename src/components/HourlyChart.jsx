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

export default function HourlyChart({ hourly = [], units = 'metric', hours = 24 }) {
  const slice = hourly.slice(0, hours);
  const labels = slice.map((h) => (h.time ? h.time : new Date((h.dt || 0) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })));
  const temps = slice.map((h) => (typeof h.temp === 'number' ? h.temp : (h.main && h.main.temp) || 0));

  const data = {
    labels,
    datasets: [
      {
        label: 'Temp',
        data: temps,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.2)',
        tension: 0.3,
      },
    ],
  };

  const options = { responsive: true, plugins: { legend: { position: 'top' } } };

  return (
    <div className="chart-card">
      <Line options={options} data={data} />
    </div>
  );
}
