import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ForecastChart from '../components/ForecastChart';
import SearchBar from '../components/SearchBar';

export default function Forecast() {
  const { daily, fetchByCity, loading } = useOutletContext();

  return (
    <div className="page">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>7-Day Forecast</h2>
        <div style={{maxWidth:360}}>
          <SearchBar onSearch={fetchByCity} onDetectLocation={() => {}} />
        </div>
      </div>

      {loading && <div className="muted">Loading...</div>}

      <div className="card">
        <ForecastChart daily={daily} metric="temp" />
      </div>
    </div>
  );
}
