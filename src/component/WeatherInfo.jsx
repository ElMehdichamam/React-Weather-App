import React, { useRef, useState, useEffect } from 'react';
import { Search, MapPin, Thermometer, Droplets, Wind, AlertCircle, Loader2 } from 'lucide-react';

const WeatherInfo = () => {
  const cityRef = useRef(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async (city) => {
    if (!city) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      
      const data = await response.json();
      
      if (response.ok) {
        setWeather({
          name: data.name,
          temp: Math.round(data.main.temp),
          humidity: data.main.humidity,
          wind: data.wind.speed,
          description: data.weather[0].description,
          icon: data.weather[0].icon
        });
      } else {
        setError(data.message || 'City not found');
        setWeather(null);
      }
    } catch (err) {
      setError('Failed to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch a default city on mount
    fetchWeather('Casablanca');
  }, []);

  const handleSearch = () => {
    const cityName = cityRef.current.value.trim();
    if (cityName) {
      fetchWeather(cityName);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <div className="flex flex-col gap-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <MapPin className="text-blue-500" size={28} />
            Weather Info
          </h2>
          <p className="text-gray-500 mt-1">Check the weather in your city</p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            ref={cityRef}
            placeholder="Enter city name..."
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 animate-pulse">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Weather Details */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-10 text-blue-500">
            <Loader2 className="animate-spin" size={40} />
            <p className="mt-2 text-gray-500 font-medium">Fetching weather...</p>
          </div>
        ) : weather ? (
          <div key={weather.name} className="grid grid-cols-1 gap-4 mt-2 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-2">
              <p className="text-2xl font-bold text-gray-800">{weather.name}</p>
              <div className="h-6 w-[2px] bg-gray-200"></div>
              <p className="text-lg text-gray-500 capitalize">{weather.description}</p>
            </div>

            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="p-3 bg-white rounded-lg shadow-sm">
                <Thermometer className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Temperature</p>
                <p className="text-xl font-bold text-gray-800">{weather.temp}°C</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <Droplets className="text-emerald-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Humidity</p>
                  <p className="text-lg font-bold text-gray-800">{weather.humidity}%</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl border border-orange-100">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <Wind className="text-orange-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Wind Speed</p>
                  <p className="text-lg font-bold text-gray-800">{weather.wind} km/h</p>
                </div>
              </div>
            </div>
          </div>
        ) : !error && (
          <div className="text-center py-10 text-gray-400">
            <p>Enter a city to see weather info</p>
          </div>
        )}

        <button 
          onClick={handleSearch}
          disabled={loading}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
        >
          {loading ? 'Searching...' : 'Get Weather'}
        </button>
      </div>
    </div>
  );
};

export default WeatherInfo;
