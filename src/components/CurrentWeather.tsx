import type { WeatherData } from '../types/weather';
import { getWeatherDescription } from '../utils/weatherApi';
import { checkExtremeWeather } from '../utils/extremeWeather';
import { useSettings } from '../context/SettingsContext';
import { WeatherDetails } from './WeatherDetails';
import { WeatherAlerts } from './WeatherAlerts';
import './CurrentWeather.css';

interface CurrentWeatherProps {
  data: WeatherData;
  location: string;
}

export function CurrentWeather({ data, location }: CurrentWeatherProps) {
  const { convertTemp } = useSettings();
  const alerts = checkExtremeWeather(data);
  const displayTemp = Math.round(convertTemp(data.temperature));

  return (
    <div className="current-weather animate-slide-in-up">
      <h2>{location}</h2>
      <WeatherAlerts alerts={alerts} />
      <div className="weather-main">
        <div className="temperature">{displayTemp}°</div>
        <div className="description">{getWeatherDescription(data.weatherCode)}</div>
      </div>
      <WeatherDetails data={data} />
    </div>
  );
}
