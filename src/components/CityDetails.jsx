import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import "./CityDetails.css";

export default function CityDetails() {
  const { cityName } = useParams();
  const location = useLocation();
  const passedCity = location.state?.city; // from Link state
  const { cities } = useSelector((s) => s.weather);

  // Find city from Redux if not passed in state (e.g., direct URL)
  const city = passedCity || cities.find((c) => c.name.toLowerCase() === (cityName || "").toLowerCase());
  if (!city) return (
    <div className="city-details">
      <Link to="/">← Back</Link>
      <p>No data for {cityName}. Go back and add the city first.</p>
    </div>
  );

  const one = city.onecall; // contains current, hourly[], daily[], uvi, dew_point
  // Prepare hourly chart data (next 24 hours)
  const hourly = (one?.hourly ?? []).slice(0, 24).map(h => ({
    time: new Date(h.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temp: Number(h.temp.toFixed(1)),
    humidity: h.humidity,
    wind: h.wind_speed,
    dew_point: h.dew_point,
  }));

  // Prepare daily summary (next 7 days)
  const daily = (one?.daily ?? []).slice(0, 7).map(d => ({
    date: new Date(d.dt * 1000).toLocaleDateString(),
    tempDay: d.temp.day,
    tempMin: d.temp.min,
    tempMax: d.temp.max,
    pop: d.pop, // probability of precipitation
    uvi: d.uvi,
    pressure: d.pressure,
    humidity: d.humidity,
    dew_point: d.dew_point,
    weather: d.weather?.[0]?.description,
    icon: d.weather?.[0]?.icon,
  }));

  // Detailed current stats
  const current = one?.current ?? city.current;

  return (
    <div className="city-details">
      <Link className="back" to="/">← Back to Dashboard</Link>
      <h1>{city.name}, {city.country}</h1>

      <section className="current-grid">
        <div className="card">
          <h3>Current</h3>
          <img src={`https://openweathermap.org/img/wn/${(current?.weather?.[0]?.icon)||"01d"}@2x.png`} alt="icon" />
          <p className="big">{Math.round(current?.temp ?? city.current?.main?.temp)}°C</p>
          <p>{current?.weather?.[0]?.description}</p>
        </div>

        <div className="card">
          <h3>Details</h3>
          <p>Pressure: {current?.pressure ?? '—'} hPa</p>
          <p>Humidity: {current?.humidity ?? '—'}%</p>
          <p>Dew point: {current?.dew_point ?? '—'}°C</p>
          <p>Wind: {current?.wind_speed ?? city.current?.wind?.speed ?? '—'} m/s</p>
          <p>UV Index: {current?.uvi ?? (one?.daily?.[0]?.uvi ?? '—')}</p>
        </div>

        <div className="card">
          <h3>Coordinates</h3>
          <p>Lat: {city.current?.coord?.lat ?? '—'}</p>
          <p>Lon: {city.current?.coord?.lon ?? '—'}</p>
          <p>Last fetched: {new Date(city.lastFetched).toLocaleString()}</p>
        </div>
      </section>

      <section className="chart-section">
        <h3>Hourly Temperature (next 24h)</h3>
        {hourly.length ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={hourly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis unit="°C" />
              <Tooltip />
              <Line type="monotone" dataKey="temp" stroke="#ff7300" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : <p>No hourly data.</p>}
      </section>

      <section className="daily-section">
        <h3>7-Day Forecast</h3>
        <div className="daily-grid">
          {daily.map((d, i) => (
            <div className="daily-card" key={i}>
              <p className="date">{new Date(d.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
              <img src={`https://openweathermap.org/img/wn/${d.icon}@2x.png`} alt={d.weather} />
              <p className="temp">{Math.round(d.tempDay)}°C</p>
              <p className="mini">H:{Math.round(d.tempMax)} L:{Math.round(d.tempMin)}</p>
              <p>Precip: {Math.round((d.pop ?? 0) * 100)}%</p>
              <p>UV: {d.uvi}</p>
              <p>Pressure: {d.pressure} hPa</p>
              <p>Dew: {Math.round(d.dew_point)}°C</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
