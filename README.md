# HowCast Weather App

A responsive React weather dashboard created for **COMP3123 — Full Stack Development I, Lab Test 2**. Search for a city to see its current weather, weather details, an hourly outlook, and a five-day forecast. The interface supports Celsius and Fahrenheit and can use the browser's location when the user grants permission.

**Project/repository name:** `101172332_comp3123_labtest2`

**Live website:** [Open HowCast Weather App](https://howcloudhub.github.io/101172332_comp3123_labtest2/)

**GitHub repository:** [HowCloudhub/101172332_comp3123_labtest2](https://github.com/HowCloudhub/101172332_comp3123_labtest2)

## API used

The app uses the free [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) to look up city coordinates and the [Open-Meteo Forecast API](https://open-meteo.com/en/docs) to retrieve current, hourly, and daily weather data. Open-Meteo does not require an API key. Weather condition codes are mapped to descriptions and emoji icons in `src/weather.js`.

## Features and React concepts

- Search for a city and update the displayed weather dynamically.
- Display current temperature, feels-like temperature, condition, humidity, wind, precipitation, UV index, and today's high and low.
- Show a six-hour forecast and five-day forecast, including precipitation probabilities and daily minimum and maximum temperatures.
- Switch between Celsius and Fahrenheit.
- Request browser geolocation when the user selects the location button.
- Show loading and error messages, including when a city cannot be found.
- Responsive layout for desktop and mobile screens.
- Uses React function components, props, `useState`, `useEffect`, and `useCallback`.

## Run locally

### Requirements

- Node.js 20.19 or later, or Node.js 22.12 or later.
- npm.
- An internet connection to retrieve weather data and hosted fonts.

### Steps

1. Clone or download this repository and open a terminal in the project folder, `101172332_comp3123_labtest2`.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local address printed in the terminal, usually `http://localhost:5173`.
5. Search for a city such as Windsor, Toronto, or Paris. Select the location button and allow browser permission if you want to try geolocation.

## Production build

To create and preview a production build locally, run:

```bash
npm run build
npm run preview
```

Vite writes the production files to `dist/`.

## Deployment

The app is hosted with GitHub Pages. The GitHub Actions workflow at `.github/workflows/deploy.yml` installs dependencies, builds the Vite app, and publishes the `dist/` folder when changes are pushed to the `main` branch.

Live website: [https://howcloudhub.github.io/101172332_comp3123_labtest2/](https://howcloudhub.github.io/101172332_comp3123_labtest2/)

## Screenshots

These screenshots are stored in the repository's `screenshots/` folder and display inline on GitHub when the files and README are committed and pushed.

### Main dashboard

![HowCast weather app main dashboard](screenshots/LandingPage.jpg)

### Searching for another city

![Weather app showing a searched city](screenshots/ChangeCity.jpg)

### Hourly forecast

![Hourly weather forecast](screenshots/HourlyForecast.jpg)

### Five-day forecast

![Five-day weather forecast](screenshots/FiveDayForcast.jpg)

### Invalid city search

![Message shown when a city cannot be found](screenshots/InvalidCity.jpg)

### GitHub Pages deployment

![Successful GitHub Pages deployment in GitHub Actions](screenshots/GitHubDeploy.jpg)

## Notes and assumptions

- Open-Meteo supplies temperatures in Celsius; the app converts displayed temperature values when Fahrenheit is selected.
- The location button uses the browser's geolocation permission and only requests access after the user selects it.
- Weather and geocoding results depend on internet access and Open-Meteo data availability for the selected location.
- Forecast details can vary by location and API availability.
- The GitHub Pages deployment is public. No API key or other secret configuration is required.

## Project structure

```text
101172332_comp3123_labtest2/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── weather.svg
├── screenshots/
│   ├── ChangeCity.jpg
│   ├── FiveDayForcast.jpg
│   ├── GitHubDeploy.jpg
│   ├── HourlyForecast.jpg
│   ├── InvalidCity.jpg
│   └── LandingPage.jpg
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   └── WeatherPanel.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   └── weather.js
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```
...