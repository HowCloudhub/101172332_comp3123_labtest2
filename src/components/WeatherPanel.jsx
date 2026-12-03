import { describeWeather, formatDay, formatHour, windDirection } from '../weather.js';

function Stat({ icon, label, value, detail }) {
  return (
    <div className="stat-card">
      <div className="stat-top"><span className="stat-icon" aria-hidden="true">{icon}</span><span>{label}</span></div>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}

function displayTemperature(value, unit) {
  const converted = unit === 'fahrenheit' ? value * 9 / 5 + 32 : value;
  return Math.round(converted);
}

export default function WeatherPanel({ weather, place, unit = 'celsius' }) {
  const current = weather.current;
  const today = weather.daily;
  const [condition, icon] = describeWeather(current.weather_code);
  const dayIndex = today.time.indexOf(current.time.slice(0, 10));
  const todayHigh = today.temperature_2m_max[dayIndex >= 0 ? dayIndex : 0];
  const todayLow = today.temperature_2m_min[dayIndex >= 0 ? dayIndex : 0];
  const hourly = weather.hourly.time
    .map((time, index) => ({
      time,
      temperature: weather.hourly.temperature_2m[index],
      code: weather.hourly.weather_code[index],
      rain: weather.hourly.precipitation_probability[index],
    }))
    .filter((hour) => hour.time >= current.time)
    .slice(0, 6);
  const daily = today.time.slice(0, 5).map((date, index) => ({
    date,
    code: today.weather_code[index],
    max: today.temperature_2m_max[index],
    min: today.temperature_2m_min[index],
    rain: today.precipitation_probability_max[index],
  }));

  return (
    <>
      <section className="top-grid" aria-label="Current weather">
        <article className="current-card">
          <div className="current-heading">
            <div>
              <p className="eyebrow">CURRENT WEATHER</p>
              <h2>{place.name}<span className="country">{place.admin1 ? `${place.admin1}, ` : ''}{place.country}</span></h2>
              <p className="local-time">Local time · {new Intl.DateTimeFormat(undefined, { weekday: 'long', hour: 'numeric', minute: '2-digit', timeZone: weather.timezone }).format(new Date())}</p>
            </div>
            <span className="weather-emoji" aria-label={condition}>{icon}</span>
          </div>
          <div className="temperature-row">
            <div className="temperature">{displayTemperature(current.temperature_2m, unit)}<span>°</span></div>
            <div className="condition-copy">
              <strong>{condition}</strong>
              <span>Feels like {displayTemperature(current.apparent_temperature, unit)}°</span>
            </div>
          </div>
          <div className="high-low"><span>H: {displayTemperature(todayHigh, unit)}°</span><span>L: {displayTemperature(todayLow, unit)}°</span></div>
          <div className="current-divider" />
          <p className="updated">Updated at {new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZone: weather.timezone }).format(new Date())}</p>
        </article>
        <div className="stats-grid" aria-label="Weather details">
          <Stat icon="💧" label="Humidity" value={`${current.relative_humidity_2m}%`} detail="Relative humidity" />
          <Stat icon="💨" label="Wind" value={`${Math.round(current.wind_speed_10m)} km/h`} detail={`${windDirection(current.wind_direction_10m)} direction`} />
          <Stat icon="🌧️" label="Precipitation" value={`${current.precipitation} mm`} detail="Currently" />
          <Stat icon="☀️" label="UV index" value={today.uv_index_max[dayIndex >= 0 ? dayIndex : 0]?.toFixed(1) ?? '—'} detail="Today's maximum" />
        </div>
      </section>

      <section className="forecast-card hourly-card">
        <div className="section-heading"><div><p className="eyebrow">PLAN YOUR DAY</p><h3>Hourly forecast</h3></div><span className="section-note">Next 6 hours</span></div>
        <div className="hourly-list">
          {hourly.map((hour) => {
            const [label, emoji] = describeWeather(hour.code);
            return <div className="hour-item" key={hour.time}>
              <span className="hour-label">{formatHour(hour.time)}</span><span className="hour-icon" aria-label={label}>{emoji}</span>
              <strong>{displayTemperature(hour.temperature, unit)}°</strong><small>💧 {hour.rain ?? 0}%</small>
            </div>;
          })}
        </div>
      </section>

      <section className="forecast-card daily-card">
        <div className="section-heading"><div><p className="eyebrow">THE WEEK AHEAD</p><h3>5-day forecast</h3></div><span className="section-note">Daily outlook</span></div>
        <div className="daily-list">
          {daily.map((day, index) => {
            const [label, emoji] = describeWeather(day.code);
            return <div className="day-row" key={day.date}>
              <strong>{index === 0 ? 'Today' : formatDay(day.date)}</strong><span className="day-icon" aria-label={label}>{emoji}</span>
              <span className="day-condition">{label}</span><span className="rain-prob">💧 {day.rain ?? 0}%</span>
              <div className="temp-range"><span>{displayTemperature(day.min, unit)}°</span><div className="range-track"><i style={{ left: `${Math.max(0, Math.min(80, (day.min + 10) * 1.5))}%`, width: `${Math.max(18, Math.min(90, (day.max - day.min) * 2.5))}%` }} /></div><b>{displayTemperature(day.max, unit)}°</b></div>
            </div>;
          })}
        </div>
      </section>
    </>
  );
}
