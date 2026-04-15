import React from 'react';

function tempUnit(units) {
  return units === 'metric' ? '°C' : '°F';
}

export default function WeatherCard({ data, units = 'metric' }) {
  if (!data) return null;
  const w = data.weather && data.weather[0];
  const icon = w ? `https://openweathermap.org/img/wn/${w.icon}@2x.png` : '';
  const night = w && w.icon && w.icon.endsWith('n');

  return (
    <div className={`weather-card ${night ? 'night' : ''}`}>
      <div className="wc-header">
        <img src={icon} alt={w ? w.description : 'weather'} />
        <div>
          <h2>{data.name}</h2>
          <p className="muted">{w ? w.main : ''} — {w ? w.description : ''}</p>
        </div>
      </div>

      <div className="wc-body">
        <div className="temp">
          <span className="big">{Math.round(data.main.temp)}</span>
          <span className="unit">{tempUnit(units)}</span>
        </div>
        <div className="details">
          <div>Feels like: {Math.round(data.main.feels_like)}{tempUnit(units)}</div>
          <div>Humidity: {data.main.humidity}%</div>
          <div>Wind: {data.wind.speed} m/s</div>
          <div>Pressure: {data.main.pressure} hPa</div>
        </div>
      </div>
    </div>
  );
}
