import { useState, useCallback } from 'react';
import { WeatherResponse, GeocodingResult } from '@/types/weather';

const WEATHER_API_BASE = 'https://api.open-meteo.com/v1';
const GEOCODING_API_BASE = 'https://geocoding-api.open-meteo.com/v1';

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [location, setLocation] = useState<GeocodingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchLocations = useCallback(async (query: string): Promise<GeocodingResult[]> => {
    if (!query.trim()) return [];
    
    try {
      const response = await fetch(
        `${GEOCODING_API_BASE}/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
      );
      const data = await response.json();
      return data.results || [];
    } catch (err) {
      console.error('Error searching locations:', err);
      return [];
    }
  }, []);

  const fetchWeather = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        latitude: lat.toString(),
        longitude: lon.toString(),
        current: [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'is_day',
          'precipitation',
          'rain',
          'showers',
          'snowfall',
          'weather_code',
          'cloud_cover',
          'pressure_msl',
          'surface_pressure',
          'wind_speed_10m',
          'wind_direction_10m',
          'wind_gusts_10m',
        ].join(','),
        hourly: [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'precipitation_probability',
          'precipitation',
          'weather_code',
          'visibility',
          'wind_speed_10m',
          'uv_index',
          'is_day',
        ].join(','),
        daily: [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'apparent_temperature_max',
          'apparent_temperature_min',
          'sunrise',
          'sunset',
          'uv_index_max',
          'precipitation_sum',
          'precipitation_probability_max',
          'wind_speed_10m_max',
        ].join(','),
        timezone: 'auto',
        forecast_days: '7',
      });

      const response = await fetch(`${WEATHER_API_BASE}/forecast?${params}`);
      if (!response.ok) throw new Error('Failed to fetch weather data');
      
      const data: WeatherResponse = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  const selectLocation = useCallback(async (loc: GeocodingResult) => {
    setLocation(loc);
    await fetchWeather(loc.latitude, loc.longitude);
  }, [fetchWeather]);

  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Reverse geocode to get location name
        try {
          const response = await fetch(
            `${GEOCODING_API_BASE}/search?name=&count=1&language=en&format=json&latitude=${latitude}&longitude=${longitude}`
          );
          const data = await response.json();
          
          // Fallback location data if reverse geocoding doesn't return results
          const loc: GeocodingResult = data.results?.[0] || {
            id: 0,
            name: 'Current Location',
            latitude,
            longitude,
            country: '',
            country_code: '',
          };
          
          setLocation(loc);
          await fetchWeather(latitude, longitude);
        } catch {
          // Still fetch weather even if reverse geocoding fails
          setLocation({
            id: 0,
            name: 'Current Location',
            latitude,
            longitude,
            country: '',
            country_code: '',
          });
          await fetchWeather(latitude, longitude);
        }
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, [fetchWeather]);

  return {
    weather,
    location,
    loading,
    error,
    searchLocations,
    selectLocation,
    getCurrentLocation,
  };
};
