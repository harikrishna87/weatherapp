export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
  country_code: string;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  rain: number;
  showers: number;
  snowfall: number;
  weather_code: number;
  cloud_cover: number;
  pressure_msl: number;
  surface_pressure: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
}

export interface HourlyData {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  apparent_temperature: number[];
  precipitation_probability: number[];
  precipitation: number[];
  weather_code: number[];
  visibility: number[];
  wind_speed_10m: number[];
  uv_index: number[];
  is_day: number[];
}

export interface DailyData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_max: number[];
  apparent_temperature_min: number[];
  sunrise: string[];
  sunset: string[];
  uv_index_max: number[];
  precipitation_sum: number[];
  precipitation_probability_max: number[];
  wind_speed_10m_max: number[];
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current: CurrentWeather;
  hourly: HourlyData;
  daily: DailyData;
}

export interface WeatherCondition {
  code: number;
  description: string;
  icon: string;
  gradient: 'sunny' | 'cloudy' | 'rainy' | 'night' | 'clear';
}

export const weatherConditions: Record<number, WeatherCondition> = {
  0: { code: 0, description: 'Clear sky', icon: 'sun', gradient: 'sunny' },
  1: { code: 1, description: 'Mainly clear', icon: 'sun', gradient: 'sunny' },
  2: { code: 2, description: 'Partly cloudy', icon: 'cloud-sun', gradient: 'clear' },
  3: { code: 3, description: 'Overcast', icon: 'cloud', gradient: 'cloudy' },
  45: { code: 45, description: 'Fog', icon: 'cloud-fog', gradient: 'cloudy' },
  48: { code: 48, description: 'Depositing rime fog', icon: 'cloud-fog', gradient: 'cloudy' },
  51: { code: 51, description: 'Light drizzle', icon: 'cloud-drizzle', gradient: 'rainy' },
  53: { code: 53, description: 'Moderate drizzle', icon: 'cloud-drizzle', gradient: 'rainy' },
  55: { code: 55, description: 'Dense drizzle', icon: 'cloud-drizzle', gradient: 'rainy' },
  56: { code: 56, description: 'Freezing drizzle', icon: 'cloud-drizzle', gradient: 'rainy' },
  57: { code: 57, description: 'Dense freezing drizzle', icon: 'cloud-drizzle', gradient: 'rainy' },
  61: { code: 61, description: 'Slight rain', icon: 'cloud-rain', gradient: 'rainy' },
  63: { code: 63, description: 'Moderate rain', icon: 'cloud-rain', gradient: 'rainy' },
  65: { code: 65, description: 'Heavy rain', icon: 'cloud-rain', gradient: 'rainy' },
  66: { code: 66, description: 'Freezing rain', icon: 'cloud-rain', gradient: 'rainy' },
  67: { code: 67, description: 'Heavy freezing rain', icon: 'cloud-rain', gradient: 'rainy' },
  71: { code: 71, description: 'Slight snow', icon: 'snowflake', gradient: 'cloudy' },
  73: { code: 73, description: 'Moderate snow', icon: 'snowflake', gradient: 'cloudy' },
  75: { code: 75, description: 'Heavy snow', icon: 'snowflake', gradient: 'cloudy' },
  77: { code: 77, description: 'Snow grains', icon: 'snowflake', gradient: 'cloudy' },
  80: { code: 80, description: 'Slight rain showers', icon: 'cloud-rain', gradient: 'rainy' },
  81: { code: 81, description: 'Moderate rain showers', icon: 'cloud-rain', gradient: 'rainy' },
  82: { code: 82, description: 'Violent rain showers', icon: 'cloud-rain', gradient: 'rainy' },
  85: { code: 85, description: 'Slight snow showers', icon: 'snowflake', gradient: 'cloudy' },
  86: { code: 86, description: 'Heavy snow showers', icon: 'snowflake', gradient: 'cloudy' },
  95: { code: 95, description: 'Thunderstorm', icon: 'cloud-lightning', gradient: 'rainy' },
  96: { code: 96, description: 'Thunderstorm with hail', icon: 'cloud-lightning', gradient: 'rainy' },
  99: { code: 99, description: 'Thunderstorm with heavy hail', icon: 'cloud-lightning', gradient: 'rainy' },
};

export const getWeatherCondition = (code: number, isDay: boolean = true): WeatherCondition => {
  const condition = weatherConditions[code] || weatherConditions[0];
  if (!isDay && (condition.gradient === 'sunny' || condition.gradient === 'clear')) {
    return { ...condition, gradient: 'night', icon: condition.icon === 'sun' ? 'moon' : condition.icon };
  }
  return condition;
};

export type WeatherAnimationType = 
  | 'clear-day'
  | 'clear-night'
  | 'cloudy'
  | 'rain-light'
  | 'rain-moderate'
  | 'rain-heavy'
  | 'snow-light'
  | 'snow-moderate'
  | 'snow-heavy'
  | 'fog'
  | 'thunderstorm';

export const getWeatherAnimationType = (code: number, isDay: boolean = true): WeatherAnimationType => {
  // Clear conditions
  if (code === 0 || code === 1) {
    return isDay ? 'clear-day' : 'clear-night';
  }
  
  // Partly cloudy
  if (code === 2) {
    return isDay ? 'clear-day' : 'clear-night';
  }
  
  // Overcast
  if (code === 3) {
    return 'cloudy';
  }
  
  // Fog
  if (code === 45 || code === 48) {
    return 'fog';
  }
  
  // Light drizzle/rain
  if ([51, 56, 61, 80].includes(code)) {
    return 'rain-light';
  }
  
  // Moderate drizzle/rain
  if ([53, 63, 81].includes(code)) {
    return 'rain-moderate';
  }
  
  // Heavy drizzle/rain
  if ([55, 57, 65, 66, 67, 82].includes(code)) {
    return 'rain-heavy';
  }
  
  // Thunderstorms
  if ([95, 96, 99].includes(code)) {
    return 'thunderstorm';
  }
  
  // Light snow
  if ([71, 85].includes(code)) {
    return 'snow-light';
  }
  
  // Moderate snow
  if ([73, 77].includes(code)) {
    return 'snow-moderate';
  }
  
  // Heavy snow
  if ([75, 86].includes(code)) {
    return 'snow-heavy';
  }
  
  return 'cloudy';
};
