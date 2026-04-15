import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import HourlyChart from '../components/HourlyChart';
import SearchBar from '../components/SearchBar';
import WeatherService from '../services/WeatherService';

export default function Hourly() {
  const { current, hourly, fetchByCity, loading, units = 'metric', fetchByCoords } = useOutletContext();
  const [hourly24, setHourly24] = useState([]);
  const [loading24, setLoading24] = useState(false);
  const [error24, setError24] = useState(null);

  async function loadByCity(q) {
    setError24(null);
    setLoading24(true);
    try {
      // call global fetch to update context
      if (typeof fetchByCity === 'function') fetchByCity(q);
      const data = await WeatherService.get24HourForecastByCity(q);
      setHourly24(data);
    } catch (err) {
      console.error(err);
      setError24(err.message || 'Unable to load 24-hour data');
    } finally {
      setLoading24(false);
    }
  }

  async function loadByCoords(lat, lon) {
    setError24(null);
    setLoading24(true);
    try {
      if (typeof fetchByCoords === 'function') fetchByCoords(lat, lon);
      const data = await WeatherService.get24HourForecastByCoords(lat, lon);
      setHourly24(data);
    } catch (err) {
      console.error(err);
      setError24(err.message || 'Unable to load 24-hour data');
    } finally {
      setLoading24(false);
    }
  }

  useEffect(() => {
    // on mount, if there is a current city, try to load 24-hour for it
    if (current && current.name) {
      loadByCity(current.name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="page">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>24-Hour Forecast</h2>
        <div style={{maxWidth:360}}>
          <SearchBar onSearch={loadByCity} onDetectLocation={loadByCoords} />
        </div>
      </div>

      {(loading || loading24) && <div className="muted">Loading...</div>}

      <div className="card">
        {error24 && <div className="muted">{error24}</div>}
        {(!hourly24 || hourly24.length === 0) ? <div className="muted">No hourly data available.</div> : <HourlyChart hourly={hourly24} units={units} />}
      </div>
    </div>
  );
}
