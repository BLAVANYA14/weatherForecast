// 🔍 Enter key support
document.getElementById("city").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

// 🔴 Error banner (TOP)
function showError(message) {
    let errorBox = document.getElementById("errorMsg");

    errorBox.innerText = message;
    errorBox.classList.add("show");

    setTimeout(() => {
        errorBox.classList.remove("show");
    }, 3000);
}

// 🌦️ Main function
async function getWeather() {
    let city = document.getElementById("city").value.trim();

    // ❌ Empty input
    if (city === "") {
        showError("Enter city name ❌");
        return;
    }

    let apiKey = "05c6d163ef1793b9d40e4e3adcde1224"; // 🔑 replace this

    try {
        // 🌦️ CURRENT WEATHER
        let currentRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        let current = await currentRes.json();

        // ❌ City not found
        if (current.cod !== 200) {
            showError("City not found ❌");
            return;
        }

        // 📊 FORECAST
        let forecastRes = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
        );
        let forecast = await forecastRes.json();

        // ❌ Forecast error
        if (forecast.cod != 200 || !forecast.list) {
            console.log(forecast);
            showError("Forecast data not available ❌");
            return;
        }

        // =========================
        // 🌤️ MAIN
        // =========================
        document.getElementById("cityName").innerText = current.name;
        document.getElementById("temp").innerText =
            Math.round(current.main.temp) + "°";

        document.getElementById("desc").innerText =
            current.weather[0].description;

        document.getElementById("feels").innerText =
            "Feels like " + Math.round(current.main.feels_like) + "°";

        document.getElementById("range").innerText =
            "H: " + Math.round(current.main.temp_max) +
            "°  L: " + Math.round(current.main.temp_min) + "°";

        // =========================
        // 📊 STATS
        // =========================
        document.getElementById("humidity").innerText =
            current.main.humidity + "%";

        document.getElementById("wind").innerText =
            current.wind.speed + " km/h";

        document.getElementById("pressure").innerText =
            current.main.pressure + " hPa";

        document.getElementById("rain").innerText =
            current.clouds.all + "%";

        // =========================
        // ⏱️ HOURLY
        // =========================
        let hourlyDiv = document.getElementById("hourly");
        hourlyDiv.innerHTML = "";

        forecast.list.slice(0, 8).forEach(item => {
            let time = item.dt_txt.split(" ")[1].slice(0, 5);
            let temp = Math.round(item.main.temp);
            let icon = item.weather[0].icon;

            hourlyDiv.innerHTML += `
                <div class="hour-card">
                    <p>${time}</p>
                    <img src="https://openweathermap.org/img/wn/${icon}.png">
                    <p>${temp}°</p>
                </div>
            `;
        });

        // =========================
        // 📅 5-DAY (SAFE VERSION)
        // =========================
        let forecastDiv = document.getElementById("forecast");
        forecastDiv.innerHTML = "";

        forecast.list.forEach(item => {
            if (item.dt_txt.includes("12:00:00")) {
                let date = new Date(item.dt_txt);
                let day = date.toLocaleDateString("en-US", {
                    weekday: "short"
                });

                let temp = Math.round(item.main.temp);
                let icon = item.weather[0].icon;

                forecastDiv.innerHTML += `
                    <div class="day-card">
                        <p>${day}</p>
                        <img src="https://openweathermap.org/img/wn/${icon}.png">
                        <p>${temp}°</p>
                    </div>
                `;
            }
        });

    } catch (err) {
        console.log(err);
        showError("Something went wrong ❌");
    }
}