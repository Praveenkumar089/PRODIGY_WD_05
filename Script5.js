const apiKey = "066b623bdaf4e2b0259b60b6c7b10c4a"; 

document.getElementById('searchBtn').addEventListener('click', getWeatherByCity);
document.getElementById('locationBtn').addEventListener('click', getWeatherByLocation);

function displayWeather(data) {
  document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById('description').textContent = data.weather[0].description;
  document.getElementById('temp').textContent = (data.main.temp - 273.15).toFixed(1);
  document.getElementById('humidity').textContent = data.main.humidity;
  document.getElementById('wind').textContent = (data.wind.speed * 3.6).toFixed(1); // m/s → km/h
  document.getElementById('weatherDisplay').classList.remove('hidden');
}

function getWeatherByCity() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    alert('Please enter a city name.');
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found or API key invalid');
      }
      return response.json();
    })
    .then(displayWeather)
    .catch(error => {
      alert(error.message);
    });
}

function getWeatherByLocation() {
  if (!navigator.geolocation) {
    alert('Geolocation is not supported by your browser.');
    return;
  }

  navigator.geolocation.getCurrentPosition(position => {
    const { latitude, longitude } = position.coords;
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}`)
      .then(response => {
        if (!response.ok) throw new Error('Unable to fetch weather data');
        return response.json();
      })
      .then(displayWeather)
      .catch(error => alert(error.message));
  }, () => {
    alert('Unable to retrieve your location.');
  });
}