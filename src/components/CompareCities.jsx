import React, { useState } from 'react';
import WeatherService from '../services/WeatherService';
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

export default function CompareCities({ units = 'metric' }) {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [dataSet, setDataSet] = useState(null);
  const [loading, setLoading] = useState(false);

  async function compare() {
    if (!a || !b) return;
    setLoading(true);
    try {
      const [fa, fb] = await Promise.all([WeatherService.getForecast(a, units), WeatherService.getForecast(b, units)]);
      // use daily temp_max for comparison
      const labels = fa.daily.map((d) => d.date);
      const data = {
        labels: labels.map((l) => new Date(l).toLocaleDateString()),
        datasets: [
          { label: a, data: fa.daily.map((d) => d.temp_max), borderColor: '#2563eb' },
          { label: b, data: fb.daily.map((d) => d.temp_max), borderColor: '#ef4444' },
        ],
      };
      setDataSet(data);
    } catch (err) {
      setDataSet(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="compare-card card">
      <h3>Compare Cities</h3>
      <div className="compare-inputs">
        <input placeholder="City A" value={a} onChange={(e) => setA(e.target.value)} />
        <input placeholder="City B" value={b} onChange={(e) => setB(e.target.value)} />
        <button onClick={compare} disabled={loading}>Compare</button>
      </div>
      {loading && <div className="muted">Loading...</div>}
      {dataSet && (
        <div className="chart-card">
          <Line data={dataSet} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
      )}
    </div>
  );
}
