import React from 'react';

function dayName(dt) {
  const d = new Date(dt * 1000);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return 'Today';
  return d.toLocaleDateString(undefined, { weekday: 'short' });
}

export default function DailyBar({ daily = [], selectedIndex = 0, onSelect }) {
  return (
    <div className="daily-bar glass">
      <div className="daily-scroll">
        {daily.map((d, i) => (
          <button
            key={d.date || i}
            className={`day-card ${i === selectedIndex ? 'selected' : ''}`}
            onClick={() => onSelect && onSelect(i)}
          >
            <div className="day-name">{dayName(d.dt || (new Date(d.date).getTime() / 1000))}</div>
            {d.weather && d.weather[0] && (
              <img src={`https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`} alt="icon" />
            )}
            <div className="day-temp">{Math.round(d.temp_max || d.temp_max || (d.main && d.main.temp_max) || 0)}°</div>
          </button>
        ))}
      </div>
    </div>
  );
}
