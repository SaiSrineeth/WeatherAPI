import React from 'react';
import { Line } from 'react-chartjs-2';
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

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function HourlyPanel({ hourly = [], units = 'metric' }) {
  const labels = hourly.map((h) => h.time || (h.dt ? new Date(h.dt * 1000).toLocaleTimeString([], { hour: 'numeric' }) : ''));
  const temps = hourly.map((h) => h.temp || (h.main && h.main.temp) || 0);
  const rains = hourly.map((h) => (h.pop ? Math.round(h.pop * 100) : (h.rain && h.rain['1h'] ? Math.round(h.rain['1h'] * 100) : 0)));

  const data = {
    labels,
    datasets: [
      {
        label: 'Temperature',
        data: temps,
        fill: true,
        borderColor: 'rgba(255,140,0,0.9)',
        backgroundColor: 'linear-gradient(180deg, rgba(255,140,0,0.12), rgba(255,140,0,0.02))',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { ticks: { callback: (v) => `${v}°` } } },
  };

  return (
    <div className="hourly-panel glass">
      <div className="hp-header">
        <h3>Hourly forecast</h3>
      </div>

      <div className="hp-chart">
        <Line data={data} options={options} />
      </div>

      <div className="hp-hours">
        {hourly.map((h, i) => {
          const iconUrl = h.icon ? `https://openweathermap.org/img/wn/${h.icon}@2x.png` : (h.weather && h.weather[0] ? `https://openweathermap.org/img/wn/${h.weather[0].icon}@2x.png` : null);
          return (
            <div className="hp-hour" key={i}>
              <div className="hp-time">{h.time}</div>
              {iconUrl && <img src={iconUrl} alt="" />}
              <div className="hp-pop">{h.pop ? `${Math.round(h.pop * 100)}%` : h.rain ? `${Math.round((h.rain['1h']||0)*100)}%` : '0%'}</div>
              <div className="hp-temp">{h.temp}°</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
