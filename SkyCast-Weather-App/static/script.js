
// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");
const loadingMsg = document.getElementById("loadingMsg");

const cityName = document.getElementById("cityName");
const dateTime = document.getElementById("dateTime");

const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");

const conditionBadge = document.getElementById("conditionBadge");


// ==========================================
// 2. FETCH WEATHER DATA FROM FLASK
// ==========================================

async function getWeather(city) {

    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    loadingMsg.classList.remove("hidden");
    errorMsg.classList.add("hidden");
    weatherCard.classList.add("hidden");

    searchBtn.disabled = true;

    try {

        // Send city name to Flask backend
        const response = await fetch(
            `/api/weather?city=${encodeURIComponent(city)}`
        );

        const data = await response.json();

        // Handle backend errors
        if (!response.ok) {
            throw new Error(
                data.message || "Unable to fetch weather data."
            );
        }

        // Display weather information
        displayWeather(data);

    } catch (error) {

        showError(
            error.message || "Network error. Please try again."
        );

    } finally {

        loadingMsg.classList.add("hidden");
        searchBtn.disabled = false;

    }

}


// ==========================================
// 3. DISPLAY WEATHER INFORMATION
// ==========================================

function displayWeather(data) {

    weatherCard.classList.remove("hidden");
    errorMsg.classList.add("hidden");

    // City
    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    // Date and Time
    const currentDate = new Date();

    dateTime.textContent = currentDate.toLocaleString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    );

    // Temperature
    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    feelsLike.textContent =
        `Feels like ${Math.round(data.main.feels_like)}°C`;

    // Weather Condition
    description.textContent =
        data.weather[0].description;

    conditionBadge.textContent =
        data.weather[0].main;

    // Weather Icon
    const iconCode = data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    // Humidity
    humidity.textContent =
        `${data.main.humidity}%`;

    // Wind Speed (m/s to km/h)
    const windSpeed = data.wind.speed * 3.6;

    wind.textContent =
        `${windSpeed.toFixed(1)} km/h`;

    // Visibility (metres to kilometres)
    const visibilityKm = data.visibility / 1000;

    visibility.textContent =
        `${visibilityKm.toFixed(1)} km`;

    // Atmospheric Pressure
    pressure.textContent =
        `${data.main.pressure} hPa`;

}


// ==========================================
// 4. ERROR HANDLING
// ==========================================

function showError(message) {

    weatherCard.classList.add("hidden");

    errorMsg.textContent = `❌ ${message}`;

    errorMsg.classList.remove("hidden");

}


// ==========================================
// 5. SEARCH BUTTON
// ==========================================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    getWeather(city);

});


// ==========================================
// 6. ENTER KEY SEARCH
// ==========================================

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        getWeather(city);

    }

});
