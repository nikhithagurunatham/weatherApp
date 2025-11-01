import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite, removeCity } from "../redux/wetherSlice";
import WeatherChart from "./WeatherChart";

export default function WeatherCard({ data }) {
  const dispatch = useDispatch();
  const { favorites, unit } = useSelector(s => s.weather);
  const name = data.location.name;
  const isFav = favorites.includes(name);

  // choose display temp based on unit
  const temp = unit === "F" ? data.current.temp_f : data.current.temp_c;

  return (
    <div
      className="bg-white rounded-xl shadow-md p-5 relative hover:shadow-xl transition"
      role="button"
    >
      <button
        onClick={(e) => { e.stopPropagation(); dispatch(toggleFavorite(name)); }}
        className={`absolute top-3 right-3 text-xl ${isFav ? "text-yellow-400" : "text-gray-300"}`}
        aria-label="toggle favorite"
      >
        {isFav ? "★" : "☆"}
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-gray-500">{data.current.condition.text}</p>
        </div>

        <div className="text-center">
          <img src={data.current.condition.icon} alt={data.current.condition.text} className="w-16 h-16" />
          <div className="text-3xl font-bold">{Math.round(temp)}°</div>
          <div className="text-sm text-gray-500">{unit}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-sm text-gray-600">
        <div className="text-center">
          <div className="font-semibold">{data.current.humidity}%</div>
          <div className="text-xs">Humidity</div>
        </div>
        <div className="text-center">
          <div className="font-semibold">{data.current.wind_kph}</div>
          <div className="text-xs">Wind (kph)</div>
        </div>
        <div className="text-center">
          <div className="font-semibold">{data.current.pressure_mb ?? "-"}</div>
          <div className="text-xs">Pressure</div>
        </div>
      </div>

      <div className="mt-4">
        <WeatherChart forecast={data.forecast.forecastday} />
      </div>

      <div className="mt-4 flex justify-between items-center">
        <button
          onClick={(e) => { e.stopPropagation(); dispatch(removeCity(name)); }}
          className="text-sm text-red-600 border border-red-100 px-3 py-1 rounded"
        >
          Remove
        </button>
        <div className="text-xs text-gray-400">Click card for details</div>
      </div>
    </div>
  );
}
