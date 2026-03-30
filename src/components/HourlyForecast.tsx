import { getWeatherDescription } from '../utils/weatherApi';
import type { HourlyData } from '../types/weather';
import './HourlyForecast.css';

interface HourlyForecastProps {
  data: HourlyData[];
}

export function HourlyForecast({ data }: HourlyForecastProps) {
  const formatTime = (time: string) => {
    const date = new Date(time);
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="hourly-forecast animate-slide-in-up">
      <h3>Почасовой прогноз</h3>
      <div className="hourly-scroll">
        {data.map((hour, i) => (
          <div key={i} className="hourly-item card-enter" style={{ animationDelay: `${i * 0.03}s` }}>
            <div className="hourly-time">{formatTime(hour.time)}</div>
            <div className="hourly-temp">{Math.round(hour.temperature)}°</div>
            <div className="hourly-desc">{getWeatherDescription(hour.weatherCode)}</div>
            <div className="hourly-wind">💨 {Math.round(hour.windSpeed)} км/ч</div>
            {hour.precipitation > 0 && (
              <div className="hourly-rain">🌧️ {hour.precipitation.toFixed(1)} мм</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
