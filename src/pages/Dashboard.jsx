import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather, clearError } from "../redux/wetherSlice";
import WeatherCard from "../components/Weathercard";
import "./Dashboard.css";

export default function Dashboard({ onLogout, toggleUnit, unit }) {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const { cities, favorites, loading, error } = useSelector((s) => s.weather);

  const handleAdd = () => {
    if (!query.trim()) return;
    dispatch(fetchWeather(query.trim()));
    setQuery("");
  };

  return (
    <div className="dashboard">
      {/* Top Right Controls */}
      <div className="top-controls">
        <button onClick={toggleUnit} className="btn purple" title="Toggle °F / °C">
          °{unit === "C" ? "F" : "C"}
        </button>
        <button className="btn yellow" title="Show favorites only">
          ★ Favorites
        </button>
        <button onClick={onLogout} className="btn red" title="Logout">
          Logout
        </button>
      </div>

      {/* Heading */}
      <h1 className="heading">🌤 WeatherAPI Dashboard</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button onClick={handleAdd}>Search</button>
      </div>

      {/* Loading & Error */}
      {loading && <p className="loading">Loading...</p>}
      {error && (
        <p className="error">
          {error}{" "}
          <button className="clear-btn" onClick={() => dispatch(clearError())}>
            Clear
          </button>
        </p>
      )}

      {/* Weather Cards */}
     
         <div className="card-container">
        {cities.map((c) => (
          <WeatherCard key={c.location.name} data={c} />
        ))}
      </div>
  


     

      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="favorites">
          <h2>⭐ Favorite Cities</h2>
          <p>{favorites.join(", ")}</p>
        </div>
      )}
    </div>
  );
}
