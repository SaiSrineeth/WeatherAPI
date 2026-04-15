import React from 'react';
import { useOutletContext } from 'react-router-dom';

export default function Settings() {
  const { units, handleToggleUnits, handleToggleTheme } = useOutletContext();
  return (
    <div className="page">
      <h2>Settings</h2>
      <div className="card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <label>
            <input type="checkbox" checked={units === 'metric'} onChange={handleToggleUnits} /> Use Celsius
          </label>
          <label>
            <input type="checkbox" onChange={handleToggleTheme} /> Dark theme
          </label>
        </div>
      </div>
    </div>
  );
}
