const apiKey = "7cc1a84f8d2c41ee795a068c24020e79";



// ====================
// DOM Elements
// ====================

const forecastCards = document.getElementById("forecast-cards");
const searchHistory = document.getElementById("search-history");
const themeBtn = document.getElementById("theme-btn");
const loader = document.getElementById("loader");

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const locationBtn = document.getElementById("location-btn");

const cityName = document.getElementById("city-name");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

// ====================
// Weather Icons
// ====================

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

// ====================
// Current Weather
// ====================

async function getWeather(city) {

    loader.style.display = "block";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response =
            await fetch(url);

        const data =
            await response.json();

        console.log(data);

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        cityName.innerText =
            `${data.name}, ${data.sys.country}`;

        temperature.innerText =
            `${Math.round(data.main.temp)}°C`;

        description.innerText =
            data.weather[0].description;

        weatherIcon.innerText =
            weatherIcons[data.weather[0].main] || "🌤️";

        humidity.innerText =
            `💧 Humidity: ${data.main.humidity}%`;

        wind.innerText =
            `💨 Wind: ${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        pressure.innerText =
            `🌡 Pressure: ${data.main.pressure} hPa`;

        visibility.innerText =
            `👁 Visibility: ${(data.visibility / 1000).toFixed(1)} km`;

        cityInput.value = "";

        saveSearch(data.name);

    }
    catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
    finally {
        loader.style.display = "none";
    }
}

// ====================
// 5-Day Forecast
// ====================

async function getForecast(city) {

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

        const response =
            await fetch(url);

        const data =
            await response.json();

        console.log(data);

        forecastCards.innerHTML = "";

        for (let i = 0; i < data.list.length; i += 8) {

            const forecast =
                data.list[i];

            const date =
                new Date(forecast.dt_txt);

            const day =
                date.toLocaleDateString(
                    "en-US",
                    {
                        weekday: "short"
                    }
                );

            const temp =
                Math.round(forecast.main.temp);

            const weatherMain =
                forecast.weather[0].main;

            const icon =
                weatherIcons[weatherMain] || "🌤️";

            const card = `
                <div class="forecast-card">
                    <h3>${day}</h3>
                    <div>${icon}</div>
                    <p>${temp}°C</p>
                </div>
            `;

            forecastCards.innerHTML += card;
        }
    }
    catch (error) {
        console.log(error);
    }
}

// ====================
// Save Searches
// ====================

function saveSearch(city) {

    let searches =
        JSON.parse(
            localStorage.getItem("recentSearches")
        ) || [];

    if (!searches.includes(city)) {
        searches.push(city);
    }

    localStorage.setItem(
        "recentSearches",
        JSON.stringify(searches)
    );

    displaySearches();
}

// ====================
// Display Searches
// ====================

function displaySearches() {

    let searches =
        JSON.parse(
            localStorage.getItem("recentSearches")
        ) || [];

    searchHistory.innerHTML = "";

    searches.forEach(function (city) {

        const button =
            document.createElement("button");

        button.innerText = city;

        button.addEventListener(
            "click",
            function () {
                getWeather(city);
                getForecast(city);
            }
        );

        searchHistory.appendChild(button);
    });
}

// ====================
// Geolocation
// ====================

function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            success,
            locationError
        );
    }
    else {
        alert("Geolocation is not supported by your browser.");
    }
}

async function success(position) {

    const lat =
        position.coords.latitude;

    const lon =
        position.coords.longitude;

    console.log("Latitude:", lat);
    console.log("Longitude:", lon);

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        const response =
            await fetch(url);

        const data =
            await response.json();

        console.log(data);

        const city =
            data.name;

        getWeather(city);
        getForecast(city);

    }
    catch (error) {
        console.log(error);
        alert("Unable to get weather data.");
    }
}

function locationError() {
    alert("Unable to get your location.");
}

// ====================
// Search Button
// ====================

searchBtn.addEventListener(
    "click",
    async function () {

        const city =
            cityInput.value.trim();

        if (city === "") {
            alert("Please enter a city name.");
            return;
        }

        await getWeather(city);
        await getForecast(city);
    }
);

// ====================
// Location Button
// ====================

locationBtn.addEventListener(
    "click",
    getLocation
);

// ====================
// Press Enter
// ====================

cityInput.addEventListener(
    "keypress",
    async function (event) {

        if (event.key === "Enter") {

            const city =
                cityInput.value.trim();

            if (city === "") {
                alert("Please enter a city name.");
                return;
            }

            await getWeather(city);
            await getForecast(city);
        }
    }
);

// ====================
// Load Searches
// ====================

displaySearches();

// ====================
// Dark Mode
// ====================

themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle("dark");

        if (
            document.body.classList.contains("dark")
        ) {
            localStorage.setItem(
                "theme",
                "dark"
            );

            themeBtn.innerText =
                "☀️ Light Mode";
        }
        else {

            localStorage.setItem(
                "theme",
                "light"
            );

            themeBtn.innerText =
                "🌙 Dark Mode";
        }
    }
);

if (
    localStorage.getItem("theme") === "dark"
) {
    document.body.classList.add("dark");
    themeBtn.innerText =
        "☀️ Light Mode";
}