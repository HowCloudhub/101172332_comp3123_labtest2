# HowCast Weather App

A responsive React weather dashboard created for COMP3123.  Search for a city to view current conditions, a six-hour outlook, and a five-day forecast. Temperature can be displayed in Celsius or Fahrenheit, and the location button can use the browser's location permission.

## API used

This project uses the free [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) to find city coordinates and the [Open-Meteo Forecast API](https://open-meteo.com/en/docs) to retrieve current, hourly, and daily weather data. Open-Meteo does not require an API key, so no secret configuration is needed. Weather codes are mapped to descriptions and emoji icons in `src/weather.js`.



## Run locally
   ```bash
   npm install
   npm run dev
   ```

Open the local URL printed in the terminal (usually `http://localhost:5173`).


## Build for production

```bash
npm run build
npm run preview
```

Vite writes the production files to `dist/`.



## Project structure


101172332_comp3123_labtest2/
├── public/weather.svg
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   └── WeatherPanel.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   └── weather.js
├── index.html
├── package.json
└── vite.config.js


