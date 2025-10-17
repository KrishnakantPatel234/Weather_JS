const input = document.querySelector("input");
const button = document.querySelector("button");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const temp = document.querySelector(".temp");
const cityName = document.querySelector(".city");
const weatherIcon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");

button.addEventListener("click", async () => {
  let city = input.value;
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=20254c175d1157df14b3d975df090ed0&units=metric`
    );
    const data = await res.json();
    console.log(data);
    humidity.innerHTML = `${data.main.humidity}%`;
    wind.innerHTML = `${data.wind.speed} km/hr`;
    temp.innerHTML = `${Math.round(data.main.temp)}°c`;
    cityName.innerText = `${data.name} `;

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Snow") {
      weatherIcon.src = "images/snow.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    }

    weather.style.display = "block";
  } catch (e) {
    alert("Invalid City Name !!, Try again", e);
  }
});
