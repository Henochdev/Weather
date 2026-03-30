import { useSettings } from '../context/SettingsContext';
import type { WeatherData } from '../types/weather';
import './WeatherDetails.css';

interface WeatherDetailsProps {
  data: WeatherData;
}

export function WeatherDetails({ data }: WeatherDetailsProps) {
  const { convertTemp, convertSpeed, settings } = useSettings();
  const tempUnit = settings.tempUnit;
  const speedUnit = settings.speedUnit === 'kmh' ? 'км/ч' : 'м/с';

  return (
    <div className="weather-details">
      <div className="details-grid">
        <div className="detail-card">
          <div className="detail-icon">💧</div>
          <div className="detail-label">Влажность</div>
          <div className="detail-value">{data.humidity}%</div>
        </div>
        
        <div className="detail-card">
          <div className="detail-icon">💨</div>
          <div className="detail-label">Ветер</div>
          <div className="detail-value">{Math.round(convertSpeed(data.windSpeed))} {speedUnit}</div>
        </div>
        
        {data.pressure && (
          <div className="detail-card">
            <div className="detail-icon">🔽</div>
            <div className="detail-label">Давление</div>
            <div className="detail-value">{Math.round(data.pressure)} мб</div>
          </div>
        )}
        
        {data.visibility && (
          <div className="detail-card">
            <div className="detail-icon">👁️</div>
            <div className="detail-label">Видимость</div>
            <div className="detail-value">{Math.round(data.visibility)} км</div>
          </div>
        )}
        
        {data.dewPoint && (
          <div className="detail-card">
            <div className="detail-icon">❄️</div>
            <div className="detail-label">Точка росы</div>
            <div className="detail-value">{Math.round(convertTemp(data.dewPoint))}°{tempUnit}</div>
          </div>
        )}
        
        {data.precipitation > 0 && (
          <div className="detail-card">
            <div className="detail-icon">🌧️</div>
            <div className="detail-label">Осадки</div>
            <div className="detail-value">{data.precipitation.toFixed(1)} мм</div>
          </div>
        )}
      </div>
    </div>
  );
}
