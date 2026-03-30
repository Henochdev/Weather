export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
  time: string;
  pressure?: number;
  visibility?: number;
  uvIndex?: number;
  dewPoint?: number;
}

export interface ForecastDay {
  date: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  precipitation: number;
}

export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
}

export interface HourlyData {
  time: string;
  temperature: number;
  precipitation: number;
  weatherCode: number;
  windSpeed: number;
}
