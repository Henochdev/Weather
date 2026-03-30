import type { WeatherData } from '../types/weather';

export interface WeatherAlert {
  type: 'extreme_cold' | 'extreme_heat' | 'strong_wind' | 'heavy_rain' | 'storm';
  message: string;
  severity: 'warning' | 'alert';
}

export function checkExtremeWeather(weather: WeatherData): WeatherAlert[] {
  const alerts: WeatherAlert[] = [];

  // Экстремальный холод
  if (weather.temperature < -20) {
    alerts.push({
      type: 'extreme_cold',
      message: `⚠️ Экстремальный холод: ${Math.round(weather.temperature)}°C`,
      severity: 'alert',
    });
  } else if (weather.temperature < -10) {
    alerts.push({
      type: 'extreme_cold',
      message: `⚠️ Сильный холод: ${Math.round(weather.temperature)}°C`,
      severity: 'warning',
    });
  }

  // Экстремальная жара
  if (weather.temperature > 35) {
    alerts.push({
      type: 'extreme_heat',
      message: `⚠️ Экстремальная жара: ${Math.round(weather.temperature)}°C`,
      severity: 'alert',
    });
  } else if (weather.temperature > 30) {
    alerts.push({
      type: 'extreme_heat',
      message: `⚠️ Высокая температура: ${Math.round(weather.temperature)}°C`,
      severity: 'warning',
    });
  }

  // Сильный ветер
  if (weather.windSpeed > 50) {
    alerts.push({
      type: 'strong_wind',
      message: `⚠️ Ураганный ветер: ${Math.round(weather.windSpeed)} км/ч`,
      severity: 'alert',
    });
  } else if (weather.windSpeed > 30) {
    alerts.push({
      type: 'strong_wind',
      message: `⚠️ Сильный ветер: ${Math.round(weather.windSpeed)} км/ч`,
      severity: 'warning',
    });
  }

  // Сильные осадки
  if (weather.precipitation > 20) {
    alerts.push({
      type: 'heavy_rain',
      message: `⚠️ Сильные осадки: ${weather.precipitation.toFixed(1)} мм`,
      severity: 'alert',
    });
  } else if (weather.precipitation > 10) {
    alerts.push({
      type: 'heavy_rain',
      message: `⚠️ Умеренные осадки: ${weather.precipitation.toFixed(1)} мм`,
      severity: 'warning',
    });
  }

  // Гроза
  if ([95, 96, 99].includes(weather.weatherCode)) {
    alerts.push({
      type: 'storm',
      message: '⚠️ Гроза! Будьте осторожны',
      severity: 'alert',
    });
  }

  return alerts;
}
