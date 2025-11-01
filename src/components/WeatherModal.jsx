import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function WeatherModal({ cityData, onClose }) {
  if (!cityData) return null;

  const { location, current, forecast } = cityData;

  const icon = current?.condition?.icon
    ? `https:${current.condition.icon}`
    : "https://cdn-icons-png.flaticon.com/512/1163/1163661.png"; // fallback

  const details = [
    { label: "Temperature", value: `${current.temp_c}°C / ${current.temp_f}°F` },
    { label: "Feels Like", value: `${current.feelslike_c}°C` },
    { label: "Humidity", value: `${current.humidity}%` },
    { label: "Wind", value: `${current.wind_kph} kph` },
    { label: "Pressure", value: `${current.pressure_mb} mb` },
    { label: "UV Index", value: current.uv },
  ];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-6 w-96 relative text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-600 hover:text-black"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              {location.name}, {location.country}
            </h2>

            <img src={icon} alt="Weather Icon" className="w-20 h-20 mb-2" />

            <p className="text-gray-500 text-lg mb-3">
              {current.condition.text}
            </p>

            <div className="grid grid-cols-2 gap-3 text-left w-full">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="bg-purple-50 p-3 rounded-lg border border-purple-100"
                >
                  <p className="text-sm text-gray-600">{d.label}</p>
                  <p className="font-semibold text-gray-800">{d.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
