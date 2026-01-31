import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { CurrentWeather as CurrentWeatherType, getWeatherCondition } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherProps {
  weather: CurrentWeatherType;
  locationName: string;
  locationCountry?: string;
}

export const CurrentWeather = ({ weather, locationName, locationCountry }: CurrentWeatherProps) => {
  const condition = getWeatherCondition(weather.weather_code, weather.is_day === 1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center justify-center gap-2 mb-4"
      >
        <MapPin className="w-5 h-5 text-white/70" />
        <span className="text-xl font-medium text-white/90 text-shadow-sm">
          {locationName}
          {locationCountry && <span className="text-white/60">, {locationCountry}</span>}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="flex justify-center mb-4"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" />
          <WeatherIcon
            icon={condition.icon}
            size={120}
            className="text-white drop-shadow-2xl relative z-10 animate-float"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-2"
      >
        <span className="text-8xl font-light text-white text-shadow-lg tracking-tight">
          {Math.round(weather.temperature_2m)}°
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-2xl text-white/80 font-medium mb-3 text-shadow-sm"
      >
        {condition.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-6 text-white/70"
      >
        <span className="text-lg">
          Feels like{' '}
          <span className="text-white font-medium">
            {Math.round(weather.apparent_temperature)}°
          </span>
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
        <span className="text-lg">
          Humidity{' '}
          <span className="text-white font-medium">{weather.relative_humidity_2m}%</span>
        </span>
      </motion.div>
    </motion.div>
  );
};
