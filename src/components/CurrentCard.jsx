import React from 'react';

function InfoItem({ label, value }) {
  return (
    <div className="info-item">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  );
}

export default function CurrentCard({ current = {}, units = 'metric' }) {
  const w = current.weather && current.weather[0];
  const icon = w ? `https://openweathermap.org/img/wn/${w.icon}@4x.png` : null;
  const temp = current.main ? Math.round(current.main.temp) : '--';
  const time = current.dt ? new Date(current.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : '';

  return (
    <div className="current-card glass">
      <div className="current-visual">
        {icon && <img className="weather-img" src={icon} alt="weather" />}
        <div className="time-tag">{time}</div>
      </div>

      <div className="current-main">
        <div className="temp-large">{temp}°</div>
        <div className="condition">{w ? w.description : ''}</div>
      </div>

      <div className="current-grid">
        <InfoItem label="Wind" value={`${current.wind ? current.wind.speed : '--'} m/s`} />
        <InfoItem label="Humidity" value={`${current.main ? current.main.humidity : '--'}%`} />
        <InfoItem label="Visibility" value={`${current.visibility || '--'} m`} />
        <InfoItem label="Pressure" value={`${current.main ? current.main.pressure : '--'} hPa`} />
        <InfoItem label="UV Index" value={`${current.uvi || '--'}`} />
        <InfoItem label="Dew Point" value={`${current.dew_point || (current.main && Math.round(current.main.temp - ((100 - current.main.humidity) / 5))) || '--'}`} />
      </div>
    </div>
  );
}
