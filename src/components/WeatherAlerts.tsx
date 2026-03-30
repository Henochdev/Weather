import type { WeatherAlert } from '../utils/extremeWeather';
import './WeatherAlerts.css';

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}

export function WeatherAlerts({ alerts }: WeatherAlertsProps) {
  if (alerts.length === 0) return null;

  return (
    <div className="weather-alerts">
      {alerts.map((alert, i) => (
        <div key={i} className={`alert alert-${alert.severity}`}>
          {alert.message}
        </div>
      ))}
    </div>
  );
}
