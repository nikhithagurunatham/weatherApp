import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Details.css";

export default function Details() {
  const { cityName } = useParams();
  const { cities, unit } = useSelector((state) => state.weather);

  const cityData = cities.find((c) => c.city.name === cityName);

  if (!cityData) {
    return (
      <div className="details-container">
        <h2>No data found for {cityName}</h2>
        <Link to="/" className="back-btn">← Back</Link>
      </div>
    );
  }

  const { city, hourly, details } = cityData;
  const tempSymbol = unit === "metric" ? "°C" : "°F";

  return (
    <div className="details-container">
      <Link to="/" className="back-btn">← Back</Link>

      <h2>{city.name} Weather Details</h2>
      <p>Coordinates: {city.coord.lat}, {city.coord.lon}</p>

      {/* --- Current Conditions --- */}
      <div className="current-section">
        <h3>Current Conditions</h3>
        <p>Temperature: {details.current.temp}{tempSymbol}</p>
        <p>Humidity: {details.current.humidity}%</p>
        <p>Pressure: {details.current.pressure} hPa</p>
        <p>UV Index: {details.current.uvi}</p>
        <p>Dew Point: {details.current.dew_point}{tempSymbol}</p>
        <p>Wind Speed: {details.current.wind_speed} m/s</p>
      </div>

      {/* --- Hourly Forecast (next 24 hours) --- */}
      <div className="hourly-section">
        <h3>Next 24 Hours</h3>
        <div className="hourly-grid">
          {hourly.slice(0, 8).map((h, i) => (
            <div key={i} className="hour-card">
              <p>{h.dt_txt.split(" ")[1].slice(0, 5)}</p>
              <img
                src={`https://openweathermap.org/img/wn/${h.weather[0].icon}.png`}
                alt={h.weather[0].description}
              />
              <p>{Math.round(h.main.temp)}{tempSymbol}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- 7-Day Forecast --- */}
      <div className="daily-section">
        <h3>7-Day Forecast</h3>
        <div className="daily-grid">
          {details.daily.slice(0, 7).map((d, i) => (
            <div key={i} className="day-card">
              <p>{new Date(d.dt * 1000).toDateString()}</p>
              <img
                src={`https://openweathermap.org/img/wn/${d.weather[0].icon}.png`}
                alt={d.weather[0].description}
              />
              <p>{d.weather[0].description}</p>
              <p>Min: {Math.round(d.temp.min)}{tempSymbol} / Max: {Math.round(d.temp.max)}{tempSymbol}</p>
              <p>Humidity: {d.humidity}%</p>
              <p>Pressure: {d.pressure} hPa</p>
              <p>UV Index: {d.uvi}</p>
              <p>Dew Point: {Math.round(d.dew_point)}{tempSymbol}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
