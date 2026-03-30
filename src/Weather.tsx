import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Settings } from './components/Settings';
import { CurrentWeather } from './components/CurrentWeather';
import { CurrentWeatherSkeleton, ForecastSkeleton, HourlyForecastSkeleton } from './components/Skeleton';
import { ErrorMessage } from './components/ErrorMessage';
import { HourlyForecast } from './components/HourlyForecast';
import { Forecast } from './components/Forecast';
import { RainMap } from './components/RainMap';
import { CompareWeather } from './components/CompareWeather';
import { getWeather } from './utils/weatherApi';
import { getHistory } from './utils/storage';
import type { LocationData, WeatherData, ForecastDay, HourlyData } from './types/weather';
import './Weather.css';

function App() {
  const [location, setLocation] = useState<LocationData | null>(() => {
    const history = getHistory();
    return history.length > 0 ? history[0] : null;
  });
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [hourly, setHourly] = useState<HourlyData[]>([]);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [activeTab, setActiveTab] = useState<'hourly' | 'forecast' | 'map' | 'compare'>('hourly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = async (loc: LocationData) => {
    let isMounted = true;

    (async () => {
      if (isMounted) {
        setLoading(true);
        setError(null);
      }
      try {
        const data = await getWeather(loc.latitude, loc.longitude);
        if (isMounted) {
          setWeather(data.current);
          setHourly(data.hourly);
          setForecast(data.forecast);
          setLoading(false);
        }
      } catch (err) {
        console.error('Weather error:', err);
        if (isMounted) {
          setError('Не удалось загрузить данные о погоде. Проверьте подключение к интернету.');
          setLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  };

  useEffect(() => {
    if (!location) return;
    loadWeather(location);
  }, [location]);

  const handleRetry = () => {
    if (location) {
      loadWeather(location);
    }
  };

  return (
    <div className="app">
      <Header onLocationSelect={setLocation} />
      <Settings />
      {location && (
        <>
          {error ? (
            <ErrorMessage message={error} onRetry={handleRetry} />
          ) : loading ? (
            <CurrentWeatherSkeleton />
          ) : (
            weather && <CurrentWeather data={weather} location={`${location.name}, ${location.country}`} />
          )}
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'hourly' ? 'active' : ''}`}
              onClick={() => setActiveTab('hourly')}
            >
              Почасово
            </button>
            <button
              className={`tab ${activeTab === 'forecast' ? 'active' : ''}`}
              onClick={() => setActiveTab('forecast')}
            >
              Прогноз
            </button>
            <button
              className={`tab ${activeTab === 'map' ? 'active' : ''}`}
              onClick={() => setActiveTab('map')}
            >
              Карта
            </button>
            <button
              className={`tab ${activeTab === 'compare' ? 'active' : ''}`}
              onClick={() => setActiveTab('compare')}
            >
              Сравнение
            </button>
          </div>
          <div className="content">
            {!error && (
              <>
                {activeTab === 'hourly' && (loading ? <HourlyForecastSkeleton /> : <HourlyForecast data={hourly} />)}
                {activeTab === 'forecast' && (loading ? <ForecastSkeleton /> : <Forecast data={forecast} />)}
                {activeTab === 'map' && (
                  <RainMap latitude={location.latitude} longitude={location.longitude} />
                )}
                {activeTab === 'compare' && <CompareWeather currentLocation={location} currentWeather={weather || undefined} />}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
