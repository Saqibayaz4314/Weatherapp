## Weather Forecast (Vanilla JS)

A simple, responsive weather forecast web app built with HTML, CSS and vanilla JavaScript. It fetches current weather for a city from the OpenWeatherMap API and displays temperature, humidity, wind speed, pressure, "feels like", visibility and a small animated icon. The project demonstrates clean DOM updates using the Observer pattern and a small Factory for creating report widgets.

---

## Features

- Search current weather by city name.
- Shows temperature, humidity, wind speed, pressure, feels-like temperature and visibility.
- Animated, CSS-based weather icons for Clear, Clouds, Rain/Drizzle and Snow.
- Background gradient updates by weather condition.
- Uses an Observer pattern (publish/subscribe) for updating display components.
- Small Factory pattern to instantiate different report widgets.

## Files

- `index.html` — app markup and UI structure.
- `styles.css` — styling, layout and CSS animations.
- `script.js` — application logic: API calls, patterns (Observer/Factory), DOM updates.

## Quick start

1. Obtain an OpenWeatherMap API key (free tier available): https://openweathermap.org/api
2. In `script.js` replace the `apiKey` value with your API key. The project currently has a hard-coded key; for production use move the key to a server or an environment variable.
3. Serve the folder via a static server (recommended) or open `index.html` directly in your browser.

Recommended commands (PowerShell):

```powershell
# Run a quick static server (Python 3 required)
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

Or simply double-click `index.html` to open in your browser (some browsers may block fetch requests from file:// — serving via http is more reliable).

## Usage

1. Open the app in your browser.
2. Enter a city name (e.g., "London") and press Enter or click Search.
3. The UI will show the current weather or an error message if the city is not found.

## Architecture / Implementation notes

- script.js implements a WeatherData subject that maintains observers and notifies them when new measurements arrive.
- There are multiple small observer classes (TemperatureReport, HumidityReport, etc.) created via `WeatherReportFactory` and registered to `weatherData`.
- `WeatherDisplay` updates the city text and selects which CSS icon/animation to render depending on the `condition` returned from the API.
- `getWeather` performs a fetch to OpenWeatherMap's `/weather` endpoint using `units=metric`.

Important code points:
- The app assumes `data.weather[0].main` maps to conditions such as `Clear`, `Clouds`, `Rain`, `Drizzle`, `Snow`, `Thunderstorm` for icon/background selection.
- Visibility is converted to kilometers in `script.js`.

## Security & privacy

- Do NOT commit your personal API key to source control. The repository currently contains a hard-coded API key in `script.js` — remove it and use a safer approach for production (server-side proxy, environment variables, or a build step that injects a key from a local config file excluded from VCS).

## Potential improvements / next steps

- Move API key to a backend or use a build-time environment variable.
- Add input validation and more robust error handling (rate limits, network errors, malformed responses).
- Add unit tests for small functions and integration tests for API handling (mocking the fetch calls).
- Support more detailed forecasts (5-day forecast endpoint) and caching to reduce API calls.
- Add accessibility improvements (ARIA attributes, keyboard focus states).
- Add localization (display units in imperial/metric, language support).

## Troubleshooting

- If the app shows the error message "City not found", ensure your API key is valid and that the city name is spelled correctly.
- If nothing loads and you see CORS or blocked network requests when opening `index.html` directly, serve the files via HTTP (see Quick start).

## License

This project is provided as-is. Add a license file (e.g., MIT) if you plan to publish.

---

If you'd like, I can: add a `.env`-style loader, remove the hard-coded API key and wire a minimal Node/Express proxy for safer API key handling, or create a short CONTRIBUTING.md — tell me which you'd prefer next.
