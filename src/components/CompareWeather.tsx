import { useState } from 'react';
import { searchLocation, getWeather } from '../utils/weatherApi';
import { getWeatherDescription } from '../utils/weatherApi';
import { useSettings } from '../context/SettingsContext';
import type { LocationData, WeatherData } from '../types/weather';
import './CompareWeather.css';

interface CompareWeatherProps {
  currentLocation?: LocationData;
  currentWeather?: WeatherData;
}

export function CompareWeather({ currentLocation, currentWeather }: CompareWeatherProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationData[]>([]);
  const [cities, setCities] = useState<Array<{ location: LocationData; weather: WeatherData }>>(
    currentLocation && currentWeather ? [{ location: currentLocation, weather: currentWeather }] : []
  );
  const [loading, setLoading] = useState(false);
  const { convertSpeed, convertTemp, settings } = useSettings();
  const speedUnit = settings.speedUnit === 'kmh' ? 'км/ч' : 'м/с';
  const tempUnit = settings.tempUnit;

  const handleSearch = async (value: string) => {
    setQuery(value);
    if (value.length > 2) {
      setLoading(true);
      try {
        const results = await searchLocation(value);
        setSuggestions(results);
      } catch (error) {
        console.error('Search error:', error);
      }
      setLoading(false);
    } else {
      setSuggestions([]);
    }
  };

  const handleAddCity = async (location: LocationData) => {
    if (cities.some(c => c.location.latitude === location.latitude && c.location.longitude === location.longitude)) {
      return;
    }

    try {
      const weather = await getWeather(location.latitude, location.longitude);
      setCities([...cities, { location, weather: weather.current }]);
      setQuery('');
      setSuggestions([]);
    } catch (error) {
      console.error('Weather error:', error);
    }
  };

  const handleRemoveCity = (index: number) => {
    setCities(cities.filter((_, i) => i !== index));
  };

  return (
    <div className="compare-weather animate-slide-in-up">
      <div className="compare-search">
        <input
          type="text"
          placeholder="Добавить город для сравнения..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="compare-input"
        />
        {loading && <div className="loader">⏳</div>}
        {suggestions.length > 0 && (
          <ul className="compare-suggestions">
            {suggestions.map((loc, i) => (
              <li key={i} onClick={() => handleAddCity(loc)}>
                {loc.name}, {loc.country}
              </li>
            ))}
          </ul>
        )}
      </div>

      {cities.length > 0 && (
        <div className="compare-grid">
          {cities.map((city, i) => (
            <div key={i} className="compare-card card-enter" style={{ animationDelay: `${i * 0.1}s` }}>
              {i > 0 && <button className="remove-btn" onClick={() => handleRemoveCity(i)}>✕</button>}
              <h3>{city.location.name}</h3>
              <div className="compare-temp">{Math.round(convertTemp(city.weather.temperature))}°{tempUnit}</div>
              <div className="compare-desc">{getWeatherDescription(city.weather.weatherCode)}</div>
              <div className="compare-details">
                <div>💧 {city.weather.humidity}%</div>
                <div>💨 {Math.round(convertSpeed(city.weather.windSpeed))} {speedUnit}</div>
                {city.weather.pressure && <div>🔽 {Math.round(city.weather.pressure)} мб</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {cities.length === 0 && (
        <div className="compare-empty">Добавьте города для сравнения</div>
      )}
    </div>
  );
}
