import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import TopSection from '../components/TopSection';
import DailyBar from '../components/DailyBar';
import CurrentCard from '../components/CurrentCard';
import HourlyPanel from '../components/HourlyPanel';

export default function Dashboard() {
  const { current, daily = [], hourly = [], units = 'metric', fetchByCity, fetchByCoords, handleToggleUnits } = useOutletContext();
  const [selectedDay, setSelectedDay] = useState(0);

  const location = current && current.name && current.sys ? `${current.name}, ${current.sys.country}` : (current && current.name) || '';

  return (
    <div className="dashboard-root">
      <TopSection location={location} units={units} onToggleUnits={handleToggleUnits} onSearch={fetchByCity} />

      <DailyBar daily={daily} selectedIndex={selectedDay} onSelect={setSelectedDay} />

      <div className="dashboard-main">
        <div className="left-col">
          <CurrentCard current={current || {}} units={units} />
        </div>
        <div className="right-col">
          <HourlyPanel hourly={hourly.slice(0, 24).map((h) => ({ time: h.time || (h.dt ? new Date(h.dt * 1000).toLocaleTimeString([], { hour: 'numeric' }) : ''), temp: Math.round(h.temp || (h.main && h.main.temp) || 0), pop: h.pop || 0, weather: h.weather, icon: h.icon }))} units={units} />
        </div>
      </div>
    </div>
  );
}
