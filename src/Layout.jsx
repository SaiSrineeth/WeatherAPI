import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import WeatherService from './services/WeatherService';

export default function Layout() {
  const [units, setUnits] = useState('metric');
  const [current, setCurrent] = useState(null);
  const [daily, setDaily] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        await fetchByCoords(latitude, longitude);
      }, () => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchByCity(q) {
    setError(null);
    setLoading(true);
    try {
      const cur = await WeatherService.getCurrentWeather(q, units);
      // fetch full onecall data to enrich current + daily
      const one = await WeatherService.getHourlyWeather(cur.coord.lat, cur.coord.lon, units);
      // formatted 24-hour data
      const hourly24 = await WeatherService.get24HourForecastByCoords(cur.coord.lat, cur.coord.lon);

      // merge current with one.current if available
      const enrichedCurrent = {
        ...cur,
        coord: cur.coord,
        current: one.current,
        // map some handy fields to match CurrentCard expectations
        dt: one.current ? one.current.dt : cur.dt,
        main: {
          temp: one.current ? one.current.temp : (cur.main && cur.main.temp),
          feels_like: one.current ? one.current.feels_like : (cur.main && cur.main.feels_like),
          humidity: one.current ? one.current.humidity : (cur.main && cur.main.humidity),
          pressure: one.current ? one.current.pressure : (cur.main && cur.main.pressure),
        },
        wind: { speed: one.current ? one.current.wind_speed : (cur.wind && cur.wind.speed) },
        visibility: one.current ? one.current.visibility : cur.visibility,
        uvi: one.current ? one.current.uvi : undefined,
        dew_point: one.current ? one.current.dew_point : undefined,
      };

      setCurrent(enrichedCurrent);
      setCity(cur.name || q);
      // daily from onecall
      const dailyFromOne = (one.daily || []).slice(0, 7).map((d) => ({ dt: d.dt, temp_min: d.temp.min, temp_max: d.temp.max, humidity: d.humidity, pressure: d.pressure, weather: d.weather }));
      setDaily(dailyFromOne);
      setHourly(hourly24 || []);
      // debug
      // eslint-disable-next-line no-console
      console.debug('fetchByCity:', { city: cur.name, dailyCount: (dailyFromOne || []).length, hourlyCount: (hourly24 || []).length });
    } catch (err) {
      console.error(err);
      setError('City not found or API error');
    } finally {
      setLoading(false);
    }
  }

  async function fetchByCoords(lat, lon) {
    if (lat == null || lon == null) {
      setError('Coordinates not provided');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const one = await WeatherService.getHourlyWeather(lat, lon, units);
      const hourly24 = await WeatherService.get24HourForecastByCoords(lat, lon);
      if (one.current) {
        const enriched = {
          name: 'Current Location',
          weather: one.current.weather,
          main: { temp: one.current.temp, feels_like: one.current.feels_like, humidity: one.current.humidity, pressure: one.current.pressure },
          wind: { speed: one.current.wind_speed },
          coord: { lat, lon },
          dt: one.current.dt,
          visibility: one.current.visibility,
          uvi: one.current.uvi,
          dew_point: one.current.dew_point,
        };
        setCurrent(enriched);
      }
      if (one.daily) setDaily(one.daily.slice(0, 7).map((d) => ({ dt: d.dt, temp_min: d.temp.min, temp_max: d.temp.max, humidity: d.humidity, pressure: d.pressure, weather: d.weather })));
      if (hourly24) setHourly(hourly24);
      // debug
      // eslint-disable-next-line no-console
      console.debug('fetchByCoords:', { lat, lon, dailyCount: (one.daily || []).length, hourlyCount: (hourly24 || []).length });
    } catch (err) {
      console.error(err);
      setError('Unable to fetch location weather');
    } finally {
      setLoading(false);
    }
  }

  function handleToggleUnits() {
    setUnits((u) => {
      const next = u === 'metric' ? 'imperial' : 'metric';
      // refresh with new units
      if (city) fetchByCity(city);
      return next;
    });
  }

  function handleToggleTheme() {
    document.body.classList.toggle('dark');
  }

  // dynamic background based on current weather
  useEffect(() => {
    const prev = ['bg-clear', 'bg-clouds', 'bg-rain', 'bg-night', 'bg-snow', 'bg-misc'];
    prev.forEach((c) => document.body.classList.remove(c));
    if (!current || !current.weather) return;
    const w = (current.weather[0].main || '').toLowerCase();
    const icon = current.weather[0].icon || '';
    const night = icon.endsWith('n');
    if (night) document.body.classList.add('bg-night');
    else if (w.includes('clear')) document.body.classList.add('bg-clear');
    else if (w.includes('cloud')) document.body.classList.add('bg-clouds');
    else if (w.includes('rain') || w.includes('drizzle')) document.body.classList.add('bg-rain');
    else if (w.includes('snow')) document.body.classList.add('bg-snow');
    else document.body.classList.add('bg-misc');
  }, [current]);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <Navbar>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleToggleUnits} className="btn small">Units</button>
            <button onClick={handleToggleTheme} className="btn small">Theme</button>
          </div>
        </Navbar>
        <main className="content">
          <Outlet context={{ current, daily, hourly, units, loading, error, fetchByCity, fetchByCoords, handleToggleUnits, handleToggleTheme }} />
        </main>
      </div>
    </div>
  );
}
