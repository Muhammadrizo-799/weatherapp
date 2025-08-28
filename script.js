const apiKey = "715c65cd8d7d3b26e8d87922ac4bcb6a"; 
const appLang = "uz"; 

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", onSearch);
cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") onSearch();
});


async function onSearch() {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Shahar nomini kiriting!");
        return;
    }


    const coords = await getCoordsByCity(city);

    if (!coords) {
        alert("Shahar topilmadi ❌");
        return;
    }


    const weather = await getWeatherByCity(coords.lat, coords.lon);


    showWeather(weather);
}


async function getCoordsByCity(city) {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.length === 0) return null;
        return {
            lat: data[0].lat,
            lon: data[0].lon
        };
    } catch (error) {
        console.error("Xatolik (getCoordsByCity):", error);
        return null;
    }
}


async function getWeatherByCity(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=${appLang}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Xatolik (getWeatherByCity):", error);
        return null;
    }
}

function showWeather(weather) {
    if (!weather) return;

    document.getElementById("cityName").textContent = weather.name;
    document.getElementById("temperature").textContent = Math.round(weather.main.temp) + "°";
    document.getElementById("tempRange").textContent =
        `Max: ${Math.round(weather.main.temp_max)}° Min: ${Math.round(weather.main.temp_min)}°`;

    const iconCode = weather.weather[0].icon; 
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById("weatherIcon").src = iconUrl;
}
