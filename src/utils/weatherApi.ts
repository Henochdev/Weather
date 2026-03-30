import type { WeatherData, ForecastDay, LocationData, HourlyData } from '../types/weather';

const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://nominatim.openstreetmap.org/search';
const REVERSE_API = 'https://nominatim.openstreetmap.org/reverse';

interface GeocodingItem {
  name: string;
  lat: string;
  lon: string;
  address?: {
    country?: string;
  };
}

interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    precipitation: number;
    time: string;
    pressure_msl?: number;
    visibility?: number;
    dew_point_2m?: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation: number[];
    weather_code: number[];
    wind_speed_10m: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    precipitation_sum: number[];
    uv_index_max?: number[];
  };
}

interface ReverseGeocodingResponse {
  address?: {
    city?: string;
    town?: string;
    country?: string;
  };
}

export async function searchLocation(query: string): Promise<LocationData[]> {
  const response = await fetch(
    `${GEOCODING_API}?q=${encodeURIComponent(query)}&format=json&limit=5`
  );
  const data: GeocodingItem[] = await response.json();
  return data.map((item) => ({
    name: item.name,
    latitude: parseFloat(item.lat),
    longitude: parseFloat(item.lon),
    country: item.address?.country || '',
  }));
}

export async function getWeather(lat: number, lon: number) {
  const response = await fetch(
    `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation,pressure_msl,visibility,dew_point_2m&hourly=temperature_2m,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,uv_index_max&forecast_days=14&timezone=auto`
  );
  const data: WeatherResponse = await response.json();
  
  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;
  
  const hourlyData: HourlyData[] = hourly.time.slice(0, 24).map((time: string, i: number) => ({
    time,
    temperature: hourly.temperature_2m[i],
    precipitation: hourly.precipitation[i],
    weatherCode: hourly.weather_code[i],
    windSpeed: hourly.wind_speed_10m[i],
  }));
  
  return {
    current: {
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      precipitation: current.precipitation,
      weatherCode: current.weather_code,
      time: current.time,
      pressure: current.pressure_msl,
      visibility: current.visibility ? current.visibility / 1000 : undefined,
      dewPoint: current.dew_point_2m,
    } as WeatherData,
    hourly: hourlyData,
    forecast: daily.time.map((date: string, i: number) => ({
      date,
      maxTemp: daily.temperature_2m_max[i],
      minTemp: daily.temperature_2m_min[i],
      weatherCode: daily.weather_code[i],
      precipitation: daily.precipitation_sum[i],
    })) as ForecastDay[],
  };
}

export async function getLocationByCoords(lat: number, lon: number): Promise<LocationData> {
  const response = await fetch(
    `${REVERSE_API}?format=json&lat=${lat}&lon=${lon}`
  );
  const data: ReverseGeocodingResponse = await response.json();
  return {
    name: data.address?.city || data.address?.town || 'Unknown',
    latitude: lat,
    longitude: lon,
    country: data.address?.country || '',
  };
}

export function getWeatherDescription(code: number): string {
  const descriptions: { [key: number]: string } = {
    0: 'Ясно', 1: 'Облачно', 2: 'Облачно', 3: 'Облачно', 45: 'Туман', 48: 'Туман',
    51: 'Морось', 53: 'Морось', 55: 'Морось', 61: 'Дождь', 63: 'Дождь', 65: 'Дождь',
    71: 'Снег', 73: 'Снег', 75: 'Снег', 80: 'Ливень', 81: 'Ливень', 82: 'Ливень',
    85: 'Снег', 86: 'Снег', 95: 'Гроза', 96: 'Гроза', 99: 'Гроза',
  };
  return descriptions[code] || 'Неизвестно';
}
