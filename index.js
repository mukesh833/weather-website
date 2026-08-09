const apiKey = "08e2d4263777ad79511ccd2b10661fd8";


const url = `https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${apiKey}&units=metric`;
const search = document.getElementById("search");

// Live Time
function updateTime() {
  const now = new Date();
  document.getElementById("time").innerText =
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
}

setInterval(updateTime, 1000);
updateTime();

// Format sunrise/sunset
function formatTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Fetch weather
async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    const data = await response.json();

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    document.getElementById("location").innerText =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("desc").innerText =
      data.weather[0].description;

    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("feels").innerText =
      `Feels Like: ${Math.round(data.main.feels_like)}°C`;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
      `Wind: ${data.wind.speed} km/h`;

    document.getElementById("pressure").innerText =
      `Pressure: ${data.main.pressure} hPa`;

    document.getElementById("visibility").innerText =
      `Visibility: ${data.visibility / 1000} km`;

    document.getElementById("sunrise").innerText =
      `Sunrise: ${formatTime(data.sys.sunrise)}`;

    document.getElementById("sunset").innerText =
      `Sunset: ${formatTime(data.sys.sunset)}`;

    document.getElementById("clouds").innerText =
      `Clouds: ${data.clouds.all}%`;

  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
}

// Search on Enter
search.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    getWeather(search.value);
    search.value = "";
  }
});

// Default city
getWeather("Delhi");