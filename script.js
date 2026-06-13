const apiKey = "7cc1a84f8d2c41ee795a068c24020e79";

// DOM Elements
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const cityName = document.getElementById("city-name");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");


// Fetch Weather Data
async function getWeather(city) {
    try {
        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        // City not found
        if (data.cod != 200) {
            alert("City not found!");
            return;
        }

        // Update City Name
        cityName.innerText =
            `${data.name}, ${data.sys.country}`;

        // Temperature
        temperature.innerText =
            `${Math.round(data.main.temp)}°C`;

        // Description
        description.innerText =
            data.weather[0].description;

        // Weather Icon
        const weatherIcons = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
    Haze: "🌫️",
    Smoke: "🌫️",
    Dust: "🌪️",
    Sand: "🌪️",
    Ash: "🌋",
    Squall: "💨",
    Tornado: "🌪️"
};

weatherIcon.innerText =
    weatherIcons[data.weather[0].main] || "🌤️";

        // Humidity
        humidity.innerText =
            `💧 Humidity: ${data.main.humidity}%`;

        // Wind (converted to km/h)
        wind.innerText =
            `💨 Wind: ${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        // Pressure
        pressure.innerText =
            `🌡 Pressure: ${data.main.pressure} hPa`;

        // Visibility
        visibility.innerText =
            `👁 Visibility: ${(data.visibility / 1000).toFixed(1)} km`;

        // Clear Input Box
        cityInput.value = "";

    }
    catch (error) {
        console.log(error);
        alert("Something went wrong. Please try again.");
    }
}


// Search Button
searchBtn.addEventListener("click", function () {

    const city =
        cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);
});


// Press Enter to Search
cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }
});