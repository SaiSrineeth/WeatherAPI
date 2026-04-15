import React, { useState } from 'react';

export default function SearchBar({ onSearch, onDetectLocation }) {
  const [query, setQuery] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!query) return;
    onSearch(query.trim());
  }

  return (
    <form className="search-bar" onSubmit={submit}>
      <input
        aria-label="city"
        placeholder="Search city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="search-actions">
        <button type="submit">Search</button>
        <button
          type="button"
          onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition((pos) => {
                const { latitude, longitude } = pos.coords;
                if (typeof onDetectLocation === 'function') onDetectLocation(latitude, longitude);
              }, () => {
                // fallback: call without args
                if (typeof onDetectLocation === 'function') onDetectLocation();
              });
            } else if (typeof onDetectLocation === 'function') {
              onDetectLocation();
            }
          }}
          className="muted"
        >
          Detect
        </button>
      </div>
    </form>
  );
}
