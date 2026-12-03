import { useCallback, useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import WeatherPanel from './components/WeatherPanel.jsx';

const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_PARAMS = new URLSearchParams({
  current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m',
  hourly: 'temperature_2m,precipitation_probability,weather_code',
  daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max',
  forecast_days: '5',
  timezone: 'auto',
});

async function geocodeCity(city, signal) {
  const url = new URL(GEO_URL);
  url.search = new URLSearchParams({ name: city, count: '1', language: 'en', format: 'json' });
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Could not search for that city. Please try again.');
  const data = await response.json();
  if (!data.results?.length) throw new Error(`We couldn't find “${city}”. Check the spelling and try again.`);
  return data.results[0];
}

async function getWeather(latitude, longitude, signal) {
  const url = new URL(WEATHER_URL);
  url.search = `${WEATHER_PARAMS}&${new URLSearchParams({ latitude, longitude })}`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Weather data is temporarily unavailable. Please try again.');
  return response.json();
}

export default function App() {
  const [place, setPlace] = useState({ name: 'Toronto', country: 'Canada', admin1: 'Ontario', latitude: 43.7001, longitude: -79.4163 });
  const [weather, setWeather] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('celsius');
  const [refreshId, setRefreshId] = useState(0);

  const searchCity = useCallback(async (city) => {
    setBusy(true);
    setError('');
    try {
      const result = await geocodeCity(city);
      setPlace(result);
      setRefreshId((id) => id + 1);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message || 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }, []);

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Location is not available in this browser. Search for a city instead.');
      return;
    }
    setBusy(true);
    setError('');
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const match = { name: 'My location', country: '', latitude: coords.latitude, longitude: coords.longitude };
      setPlace(match);
      setRefreshId((id) => id + 1);
      } catch (err) {
        setError(err.message || 'Could not load your location weather.');
        setBusy(false);
      }
    }, (err) => {
      setBusy(false);
      setError(err.code === 1 ? 'Location permission was declined. You can search for a city instead.' : 'Could not get your location. Please search for a city.');
    }, { timeout: 10000 });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setBusy(true);
    getWeather(place.latitude, place.longitude, controller.signal)
      .then((data) => {
        setWeather(data);
        setError('');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message || 'Could not load weather data.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setBusy(false);
      });
    return () => controller.abort();
  }, [place, refreshId]);

  const displayPlace = place.name ? place : { name: 'Weather', country: '' };
  const dateLabel = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' :
    hour < 18 ? 'Good afternoon' :
    'Good evening';
  const message =
    hour < 12 ? "Let's get your day started" :
    hour < 18 ? 'You are about halfway done!' :
    "Don't let the bed bugs bite!";




  return (
    <main className="app-shell">
      <header className="header">
        <a className="brand" href="#top" aria-label="HowCast home"><span className="brand-icon">☀</span><span>HowCast<span className="brand-dot">.</span></span></a>
        <nav className="header-right" aria-label="Settings">
          <span className="date-label">{dateLabel}</span>
          <div className="unit-switch" aria-label="Temperature unit">
            <button type="button" className={unit === 'celsius' ? 'selected' : ''} onClick={() => setUnit('celsius')} aria-pressed={unit === 'celsius'}>°C</button>
            <button type="button" className={unit === 'fahrenheit' ? 'selected' : ''} onClick={() => setUnit('fahrenheit')} aria-pressed={unit === 'fahrenheit'}>°F</button>
          </div>
        </nav>
      </header>

      <section className="welcome-row" id="top">
        <div><p className="eyebrow">YOUR WEATHER, YOUR WAY</p><h1>{greeting}<span className="wave"></span></h1><p className="welcome-subtitle">{message}</p></div>
        <SearchBar onSearch={searchCity} onLocate={useMyLocation} busy={busy} />
      </section>

      {error && <div className="error-banner" role="alert"><span>ⓘ {error}</span><button type="button" onClick={() => setError('')} aria-label="Dismiss error">×</button></div>}
      {busy && !weather ? <section className="loading-card" aria-live="polite"><span className="spinner" /> Loading weather for {displayPlace.name}…</section> : weather ? <WeatherPanel weather={weather} place={displayPlace} unit={unit} /> : <section className="empty-card">Search for a city to see its weather.</section>}

      <footer className="footer"><span>Munir Howlader <span aria-hidden="true"> &copy; All rights reserved.</span></span><span>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></span></footer>
    </main>
  );
}
