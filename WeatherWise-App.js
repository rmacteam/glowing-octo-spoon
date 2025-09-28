import React, { useState, useEffect } from 'react';

const API_KEY = "your_api_key";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function WeatherWiseApp() {
  const [city, setCity] = useState("Jakarta");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line
  }, []);

  function fetchWeather(cityName) {
    setLoading(true);
    setError("");
    fetch(`${BASE_URL}?q=${cityName}&appid=${API_KEY}&units=metric`)
      .then(res => res.json())
      .then(data => {
        if (data.cod === 200) {
          setWeather(data);
          setHistory(prev => [data, ...prev.slice(0, 9)]);
        } else {
          setError("City not found.");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("API error.");
        setLoading(false);
      });
  }

  function handleSearch(e) {
    e.preventDefault();
    if (city.length > 0) fetchWeather(city);
  }

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>WeatherWise App</h2>
      <form onSubmit={handleSearch}>
        <input
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="Enter city name"
          style={{ padding: 10, width: "70%" }}
        />
        <button type="submit" style={{ padding: 10, marginLeft: 10 }}>Search</button>
      </form>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {weather && (
        <div style={{ marginTop: 20, background: "#eee", padding: 20, borderRadius: 10 }}>
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Weather: {weather.weather[0].main} ({weather.weather[0].description})</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
      <h4>Search History</h4>
      <ul>
        {history.map((w, idx) => (
          <li key={idx}>
            {w.name}: {w.main.temp}°C, {w.weather[0].main}
          </li>
        ))}
      </ul>
      <WeatherTips temp={weather?.main.temp} />
      <WeatherChart data={history} />
    </div>
  );
}

function WeatherTips({ temp }) {
  let tip = "Stay safe!";
  if (temp < 18) tip = "Wear a jacket.";
  else if (temp > 30) tip = "Stay hydrated and avoid heat.";
  else if (temp > 24) tip = "Good day for outdoor activities.";
  return <div style={{ marginTop: 15, fontStyle: "italic" }}>Tip: {tip}</div>;
}

function WeatherChart({ data }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h5>Temperature Trends</h5>
      <svg width="320" height="80" style={{ background: "#fff", borderRadius: 8 }}>
        {data.map((w, i) => {
          let x = 30 * i + 10, y = 70 - (w.main.temp * 2);
          return (
            <circle key={i} cx={x} cy={y} r={5} fill="#2d8cf0" />
          );
        })}
        {data.length > 1 &&
          data.map((w, i) => {
            if (i === 0) return null;
            let x1 = 30 * (i - 1) + 10, y1 = 70 - (data[i - 1].main.temp * 2);
            let x2 = 30 * i + 10, y2 = 70 - (w.main.temp * 2);
            return (
              <line key={"l" + i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2d8cf0" strokeWidth={2} />
            );
          })
        }
      </svg>
    </div>
  );
}

export default WeatherWiseApp;