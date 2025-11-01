import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const KEY = import.meta.env.VITE_WEATHER_API_KEY || "bedb10736f454611bd5143542250111";
const BASE = "https://api.weatherapi.com/v1/forecast.json";

export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${BASE}?key=${KEY}&q=${encodeURIComponent(city)}&days=3&aqi=no&alerts=no`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error?.message || "Failed to fetch");
    }
  }
);

const slice = createSlice({
  name: "weather",
  initialState: {
    cities: [],        // array of WeatherAPI responses
    favorites: [],     // array of city names
    unit: "F",         // default Fahrenheit per your request
    loading: false,
    error: null,
    modalCity: null,   // city data for modal (controlled in Dashboard too)
  },
  reducers: {
    removeCity(state, action) {
      state.cities = state.cities.filter(c => c.location.name !== action.payload);
    },
    toggleFavorite(state, action) {
      const name = action.payload;
      if (state.favorites.includes(name)) state.favorites = state.favorites.filter(f => f !== name);
      else state.favorites.unshift(name);
    },
    toggleUnit(state) {
      state.unit = state.unit === "F" ? "C" : "F";
    },
    clearError(state) { state.error = null; },
    openModal(state, action) { state.modalCity = action.payload; },
    closeModal(state) { state.modalCity = null; },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchWeather.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchWeather.fulfilled, (s, action) => {
        s.loading = false;
        const payload = action.payload;
        const name = payload.location.name;
        const exists = s.cities.find(c => c.location.name.toLowerCase() === name.toLowerCase());
        if (exists) {
          // replace existing
          s.cities = s.cities.map(c => c.location.name === name ? payload : c);
        } else {
          s.cities.unshift(payload);
          // keep at most, say, 6 cities (UI shows 3)
          if (s.cities.length > 6) s.cities.pop();
        }
      })
      .addCase(fetchWeather.rejected, (s, action) => {
        s.loading = false;
        s.error = action.payload || "Failed to fetch weather";
      });
  }
});

export const { removeCity, toggleFavorite, toggleUnit, clearError, openModal, closeModal } = slice.actions;
export default slice.reducer;
