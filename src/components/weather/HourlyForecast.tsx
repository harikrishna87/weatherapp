import { motion } from 'framer-motion';
import { format, parseISO, isToday } from 'date-fns';
import { HourlyData, getWeatherCondition } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import { Droplets } from 'lucide-react';

interface HourlyForecastProps {
  hourly: HourlyData;
  currentHour: number;
}

export const HourlyForecast = ({ hourly, currentHour }: HourlyForecastProps) => {
  // Show next 24 hours starting from current hour
  const startIndex = hourly.time.findIndex((time) => {
    const hour = parseISO(time).getHours();
    const date = parseISO(time);
    return isToday(date) && hour >= currentHour;
  });

  const hours = hourly.time.slice(startIndex, startIndex + 24).map((time, i) => ({
    time: parseISO(time),
    temp: Math.round(hourly.temperature_2m[startIndex + i]),
    weatherCode: hourly.weather_code[startIndex + i],
    precipProbability: hourly.precipitation_probability[startIndex + i],
    isDay: hourly.is_day[startIndex + i],
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card rounded-2xl p-4"
    >
      <h3 className="text-white/60 text-sm font-medium uppercase tracking-wider mb-4 px-2">
        Hourly Forecast
      </h3>
      <div className="flex overflow-x-auto scrollbar-hide gap-1 pb-2">
        {hours.map((hour, index) => {
          const condition = getWeatherCondition(hour.weatherCode, hour.isDay === 1);
          const isNow = index === 0;

          return (
            <motion.div
              key={hour.time.toISOString()}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.02 }}
              className={`flex flex-col items-center min-w-[70px] py-3 px-2 rounded-xl transition-colors ${
                isNow ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <span className={`text-sm font-medium ${isNow ? 'text-white' : 'text-white/60'}`}>
                {isNow ? 'Now' : format(hour.time, 'ha')}
              </span>
              <div className="my-3">
                <WeatherIcon
                  icon={condition.icon}
                  size={28}
                  className="text-white"
                />
              </div>
              <span className="text-white font-semibold text-lg">{hour.temp}°</span>
              {hour.precipProbability > 0 && (
                <div className="flex items-center gap-1 mt-2 text-xs text-blue-300">
                  <Droplets className="w-3 h-3" />
                  <span>{hour.precipProbability}%</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
