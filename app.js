const API_KEY = "1fbe1221e250f45471f8693e6ad0acd8";
let debounceTimer;
let currentCities = [];

const globe = Globe()(document.querySelector("#globeViz"))
  .globeImageUrl("//unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
  .bumpImageUrl("//unpkg.com/three-globe/example/img/earth-topology.png")
  .backgroundImageUrl(
    "https://raw.githubusercontent.com/vasturiano/three-globe/master/example/img/night-sky.png",
  )
  .onGlobeClick(({ lat, lng }) => focusOnLocation(lat, lng));

globe.atmosphereColor("lightskyblue").atmosphereAltitude(0.2);
globe.controls().autoRotate = true;

const ui = {
  searchInput: document.querySelector(".search-bar__input"),
  suggestions: document.querySelector(".suggestions-dropdown"),
  card: document.querySelector(".weather-card"),
  icon: document.querySelector(".weather-card__icon-wrapper"),
  city: document.querySelector(".weather-card__location"),
  temp: document.querySelector(".weather-card__temp-val"),
  desc: document.querySelector(".weather-card__desc"),
  humidity: document.querySelector(".stat__value--humidity"),
  wind: document.querySelector(".stat__value--wind"),
  closeBtn: document.querySelector(".weather-card__close"),
};

// Marker
function addArrowMarker(lat, lng) {
  globe
    .labelsData([{ lat, lng, text: "" }])
    .labelDotRadius(0.3)
    .labelColor(() => "red");
  globe
    .ringsData([{ lat, lng }])
    .ringColor(() => "red")
    .ringMaxRadius(2)
    .ringPropagationSpeed(3);
}

//  FInd a city
ui.searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  const query = ui.searchInput.value.trim();

  if (query.length < 3) {
    ui.suggestions.innerHTML = "";
    currentCities = [];
    return;
  }

  debounceTimer = setTimeout(() => fetchCities(query), 400);
});

ui.searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (currentCities.length > 0) {
      const topCity = currentCities[0];
      selectCity(topCity);
    }
  }
});

async function fetchCities(query) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`,
    );
    const data = await res.json();
    currentCities = data;
    renderSuggestions(data);
  } catch (err) {
    console.error("Ошибка Geo API:", err);
  }
}

function renderSuggestions(cities) {
  ui.suggestions.innerHTML = "";

  if (!cities || cities.length === 0) {
    const empty = document.createElement("div");
    empty.className = "suggestion-item";
    empty.innerText = "No results found";
    ui.suggestions.appendChild(empty);
    return;
  }

  cities.forEach((city) => {
    const el = document.createElement("div");
    el.className = "suggestion-item";
    const state = city.state ? `${city.state}, ` : "";
    el.innerHTML = `<strong>${city.name}</strong> <span>${state}${city.country}</span>`;

    el.onclick = () => selectCity(city);
    ui.suggestions.appendChild(el);
  });
}

function selectCity(city) {
  ui.searchInput.value = city.name;
  ui.suggestions.innerHTML = "";
  ui.searchInput.blur();
  focusOnLocation(city.lat, city.lon);
}

function focusOnLocation(lat, lng) {
  globe.controls().autoRotate = false;
  globe.pointOfView({ lat, lng, altitude: 1.8 }, 1200);
  addArrowMarker(lat, lng);
  fetchWeather(lat, lng);
}

async function fetchWeather(lat, lng) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${API_KEY}`,
    );
    const data = await res.json();
    if (data.cod === 200) updateUI(data);
  } catch (err) {
    console.error("Ошибка Weather API:", err);
  }
}

function updateUI(data) {
  ui.card.classList.remove("weather-card--hidden");
  const iconCode = data.weather[0].icon;
  ui.icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@4x.png" alt="weather">`;
  ui.city.innerText = data.name;
  ui.temp.innerText = Math.round(data.main.temp);
  ui.desc.innerText = data.weather[0].description;
  ui.humidity.innerText = data.main.humidity + "%";
  ui.wind.innerText = data.wind.speed;
}

ui.closeBtn.onclick = () => {
  ui.card.classList.add("weather-card--hidden");
  globe.controls().autoRotate = true;
};

window.addEventListener("resize", () =>
  globe.width(window.innerWidth).height(window.innerHeight),
);
