import axios from 'axios';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE = 'https://api.openweathermap.org/data/2.5';

const cache = {};

function cacheKey(key) {
  return JSON.stringify(key);
}

async function getCurrentWeather(city, units = 'metric') {
  const key = cacheKey(['current', city, units]);
  if (cache[key]) return cache[key];
  if (!API_KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY environment variable');
  const url = `${BASE}/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`;
  const res = await axios.get(url);
  cache[key] = res.data;
  return res.data;
}

async function getForecast(city, units = 'metric') {
  const key = cacheKey(['forecast', city, units]);
  if (cache[key]) return cache[key];
  if (!API_KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY environment variable');
  const url = `${BASE}/forecast?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`;
  const res = await axios.get(url);
  // Convert 3-hour entries to daily min/max for 7 days
  const list = res.data.list || [];
  const days = {};
  list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toISOString().slice(0, 10);
    if (!days[day]) days[day] = { temps: [], humidities: [], pressures: [], items: [] };
    days[day].temps.push(item.main.temp);
    days[day].humidities.push(item.main.humidity);
    days[day].pressures.push(item.main.pressure);
    days[day].items.push(item);
  });
  const daily = Object.keys(days).slice(0, 7).map((d) => {
    const info = days[d];
    return {
      date: d,
      temp_min: Math.min(...info.temps),
      temp_max: Math.max(...info.temps),
      humidity: Math.round(info.humidities.reduce((a, b) => a + b, 0) / info.humidities.length),
      pressure: Math.round(info.pressures.reduce((a, b) => a + b, 0) / info.pressures.length),
      items: info.items,
    };
  });
  cache[key] = { raw: res.data, daily };
  return cache[key];
}

async function getHourlyWeather(lat, lon, units = 'metric') {
  const key = cacheKey(['hourly', lat, lon, units]);
  if (cache[key]) return cache[key];
  if (!API_KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY environment variable');
  const url = `${BASE}/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts&units=${units}&appid=${API_KEY}`;
  const res = await axios.get(url);
  cache[key] = res.data;
  return res.data;
}

// Geocode a city name to lat/lon using OpenWeather Geocoding API
async function geocodeCity(city) {
  if (!API_KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY environment variable');
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Geocoding API error (${resp.status})`);
  const data = await resp.json();
  if (!Array.isArray(data) || data.length === 0) throw new Error('City not found');
  const loc = data[0];
  return { lat: loc.lat, lon: loc.lon, name: loc.name, country: loc.country };
}

// Get 24-hour forecast for a city (uses One Call 3.0 hourly; falls back to 3-hour forecast)
async function get24HourForecastByCity(city) {
  if (!API_KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY environment variable');
  const { lat, lon } = await geocodeCity(city);

  // Try One Call 3.0
  const onecallUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,daily,alerts&appid=${API_KEY}`;
  const oneResp = await fetch(onecallUrl);
  if (!oneResp.ok) {
    // fallback to 3-hour forecast by coordinates
    // continue to fallback below
  }
  let oneData = {};
  try {
    oneData = await oneResp.json();
  } catch (e) {
    oneData = {};
  }

  let hourly = (oneData && oneData.hourly) || [];

  // Fallback: use 3-hour forecast and convert first ~8 entries to hourly-like points
  if (!hourly || hourly.length === 0) {
    const fUrl = `${BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    const fResp = await fetch(fUrl);
    if (!fResp.ok) throw new Error(`Forecast API error (${fResp.status})`);
    const fData = await fResp.json();
    const list = fData.list || [];
    // take first 8 entries (~24 hours)
    hourly = list.slice(0, 8).map((item) => ({
      dt: item.dt,
      temp: item.main && item.main.temp,
      humidity: item.main && item.main.humidity,
      weather: item.weather,
      wind_speed: item.wind && item.wind.speed,
    }));
  }

  const slice = (hourly || []).slice(0, 24);
  const dtf = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', hour12: true });
  return slice.map((h) => ({
    time: dtf.format(new Date(h.dt * 1000)),
    temp: Math.round(h.temp),
    humidity: h.humidity,
    weather: (h.weather && h.weather[0] && h.weather[0].description) || '',
    wind_speed: h.wind_speed || (h.wind && h.wind.speed) || 0,
  }));
}

// Get 24-hour forecast by coordinates (lat, lon)
async function get24HourForecastByCoords(lat, lon) {
  if (!API_KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY environment variable');
  // Try One Call 3.0
  const onecallUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,daily,alerts&appid=${API_KEY}`;
  const oneResp = await fetch(onecallUrl);
  let oneData = {};
  try {
    oneData = await oneResp.json();
  } catch (e) {
    oneData = {};
  }
  let hourly = (oneData && oneData.hourly) || [];

  if (!hourly || hourly.length === 0) {
    const fUrl = `${BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    const fResp = await fetch(fUrl);
    if (!fResp.ok) throw new Error(`Forecast API error (${fResp.status})`);
    const fData = await fResp.json();
    const list = fData.list || [];
    hourly = list.slice(0, 8).map((item) => ({
      dt: item.dt,
      temp: item.main && item.main.temp,
      humidity: item.main && item.main.humidity,
      weather: item.weather,
      wind_speed: item.wind && item.wind.speed,
    }));
  }

  const slice = (hourly || []).slice(0, 24);
  const dtf = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', hour12: true });
  return slice.map((h) => ({
    time: dtf.format(new Date(h.dt * 1000)),
    temp: Math.round(h.temp),
    humidity: h.humidity,
    weather: (h.weather && h.weather[0] && h.weather[0].description) || '',
    wind_speed: h.wind_speed || (h.wind && h.wind.speed) || 0,
  }));
}

const WeatherService = {
  getCurrentWeather,
  getForecast,
  getHourlyWeather,
  geocodeCity,
  get24HourForecastByCity,
  get24HourForecastByCoords,
};

export default WeatherService;
