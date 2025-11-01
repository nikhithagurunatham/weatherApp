import axios from 'axios';
const BASE_URL ='https://api.openweathermap.org/data/2.5';
const API_KEY= import.meta.env.VITE_OPENWEATHER_API_KEY;
export const fetchCurrentWeather = async (city) => {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      units: 'metric',
      appid: API_KEY,
    },
  });
  return res.data;
};