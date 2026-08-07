// Weather Service for IndiaVerse
// Securely proxies to backend /api/weather with frontend fallback if needed

const BACKEND_URL = "http://localhost:5000";

/**
 * Fetch current weather by latitude & longitude
 */
export async function getCurrentWeather(lat, lon) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/weather?lat=${lat}&lon=${lon}`);
    const result = await response.json();
    if (result.success && result.data) {
      return result.data;
    }
    throw new Error(result.error || "Failed to fetch weather");
  } catch (error) {
    console.warn("[WeatherService getCurrentWeather fallback]", error);
    // Direct Open-Meteo client fallback if backend is unreachable
    return fetchDirectOpenMeteo(lat, lon);
  }
}

/**
 * Fetch weather for a named location or destination (with coordinates if available)
 */
export async function getWeatherForLocation(lat, lon, locationName) {
  try {
    let url = `${BACKEND_URL}/api/weather?`;
    if (lat && lon) {
      url += `lat=${lat}&lon=${lon}`;
    }
    if (locationName) {
      url += `&location=${encodeURIComponent(locationName)}`;
    }
    const response = await fetch(url);
    const result = await response.json();
    if (result.success && result.data) {
      return result.data;
    }
    throw new Error(result.error || "Failed to fetch weather for location");
  } catch (error) {
    console.warn("[WeatherService getWeatherForLocation fallback]", error);
    if (lat && lon) {
      return fetchDirectOpenMeteo(lat, lon, locationName);
    }
    throw error;
  }
}

/**
 * Fetch 3-day forecast for coordinates
 */
export async function getForecast(lat, lon) {
  const data = await getCurrentWeather(lat, lon);
  return data.forecast || [];
}

// Client-side fallback if backend server is offline
async function fetchDirectOpenMeteo(lat, lon, locationName = "Current Location") {
  const latitude = lat || 28.6139;
  const longitude = lon || 77.2090;
  const omUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`;
  
  const res = await fetch(omUrl);
  const data = await res.json();
  const current = data.current || {};
  const daily = data.daily || {};

  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if ([1, 2].includes(code)) return "🌤️";
    if (code === 3) return "☁️";
    if ([61, 63, 65, 80, 81].includes(code)) return "🌧️";
    if ([95, 96, 99].includes(code)) return "⛈️";
    return "🌤️";
  };

  const getConditionText = (code) => {
    if (code === 0) return "Clear Sky";
    if ([1, 2].includes(code)) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if ([61, 63, 65].includes(code)) return "Rainy";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";
    return "Pleasant Weather";
  };

  return {
    locationName: locationName,
    tempC: Math.round(current.temperature_2m || 28),
    condition: getConditionText(current.weather_code || 0),
    icon: getWeatherIcon(current.weather_code || 0),
    feelsLikeC: Math.round(current.apparent_temperature || 29),
    humidity: Math.round(current.relative_humidity_2m || 60),
    windKmh: Math.round(current.wind_speed_10m || 12),
    precipMm: current.precipitation || 0,
    lastUpdated: "Just now",
    forecast: (daily.time || []).slice(0, 3).map((t, idx) => ({
      date: t,
      day: idx === 0 ? "Today" : idx === 1 ? "Tomorrow" : new Date(t).toLocaleDateString('en-US', { weekday: 'short' }),
      maxTempC: Math.round(daily.temperature_2m_max?.[idx] || 30),
      minTempC: Math.round(daily.temperature_2m_min?.[idx] || 22),
      condition: getConditionText(daily.weather_code?.[idx] || 0),
      icon: getWeatherIcon(daily.weather_code?.[idx] || 0),
      chanceOfRain: daily.precipitation_probability_max?.[idx] || 15
    }))
  };
}
