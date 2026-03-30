import { useState } from 'react';
import type { ForecastDay } from '../types/weather';
import { getWeatherDescription } from '../utils/weatherApi';
import './Forecast.css';

interface ForecastProps {
  data: ForecastDay[];
}

export function Forecast({ data }: ForecastProps) {
  const [page, setPage] = useState(0);
  const daysPerPage = 7;
  const totalPages = Math.ceil(data.length / daysPerPage);
  const start = page * daysPerPage;
  const end = start + daysPerPage;
  const currentDays = data.slice(start, end);

  return (
    <div className="forecast animate-slide-in-up">
      <div className="forecast-header">
        <h3>Прогноз на {data.length} дней</h3>
        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="pagination-btn"
            >
              ←
            </button>
            <span className="page-info">{page + 1} / {totalPages}</span>
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className="pagination-btn"
            >
              →
            </button>
          </div>
        )}
      </div>
      <div className="forecast-grid">
        {currentDays.map((day, i) => (
          <div key={start + i} className="forecast-card card-enter" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="date">{new Date(day.date).toLocaleDateString('ru-RU', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
            <div className="description">{getWeatherDescription(day.weatherCode)}</div>
<div className="temps">
              <span className="max">{Math.round(day.maxTemp)}°</span>
              <span className="min">{Math.round(day.minTemp)}°</span>
            </div>
            {day.precipitation > 0 && (
              <div className="precipitation">🌧️ {day.precipitation.toFixed(1)} мм</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
