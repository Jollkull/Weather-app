# 🌍 WeatherGlobe — 3D Interactive Weather Tracker

**WeatherGlobe** is an interactive web application designed to visualize real-time weather data on a high-fidelity 3D model of Earth. This project combines modern UI/UX trends, such as glassmorphism, with dynamic geospatial data fetching.

## ✨ Features

- **Interactive 3D Globe:** Built with `globe.gl`, featuring smooth rotation, zooming, and location-based clicks.
- **Smart Search:** Real-time city search with dynamic suggestions and automated camera transition to selected coordinates.
- **Live Weather Data:** Fetches current temperature, humidity, wind speed, and weather descriptions using the OpenWeather API.
- **Polished UI:** A sleek "glassmorphism" weather card with blur effects, high-contrast typography, and a visual connector to the globe.

## 🛠 Tech Stack

- **Core:** Vanilla JavaScript (ES6+), HTML5, CSS3.
- **Graphics:** `globe.gl` (powered by Three.js).
- **Data Provider:** [OpenWeatherMap API](https://openweathermap.org/api).

## ⚠️ Security Note (API Key)

> **Disclaimer:** The API key is currently hardcoded in `app.js` for educational and demonstration purposes to ensure the project works out-of-the-box on GitHub Pages.
>
> In a professional production environment, this key would be secured using environment variables (`.env`) and excluded from version control via `.gitignore`.
