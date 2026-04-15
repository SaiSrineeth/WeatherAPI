import React, { useState } from 'react';

export default function TopSection({ location = '', units = 'metric', onToggleUnits, onSearch }) {
  const [q, setQ] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!q) return;
    onSearch(q.trim());
    setQ('');
  }

  return (
    <header className="top-section glass">
      <div className="top-left">
        <h1>Weather forecast</h1>
        <div className="meta">
          <div className="location">{location || '—'}</div>
        </div>
      </div>

      <div className="top-right">
        <div className="unit-toggle" onClick={onToggleUnits} role="button" tabIndex={0}>
          <span className={units === 'metric' ? 'active' : ''}>°C</span>
          <span className={units === 'imperial' ? 'active' : ''}>°F</span>
        </div>

        <form className="top-search" onSubmit={submit}>
          <input placeholder="Search city" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit">Search</button>
        </form>
      </div>
    </header>
  );
}
