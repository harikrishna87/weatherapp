import { motion } from 'framer-motion';
import { format, parseISO, isToday } from 'date-fns';
import { DailyData, getWeatherCondition } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import { Droplets } from 'lucide-react';

interface DailyForecastProps {
  daily: DailyData;
}

export const DailyForecast = ({ daily }: DailyForecastProps) => {
  const days = daily.time.map((time, i) => ({
    date: parseISO(time),
    weatherCode: daily.weather_code[i],
    tempMax: Math.round(daily.temperature_2m_max[i]),
    tempMin: Math.round(daily.temperature_2m_min[i]),
    precipProbability: daily.precipitation_probability_max[i],
  }));

  // Find min and max temps for the range bar
  const allTemps = [...daily.temperature_2m_max, ...daily.temperature_2m_min];
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const tempRange = globalMax - globalMin;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="glass-card rounded-2xl p-4"
    >
      <h3 className="text-white/60 text-sm font-medium uppercase tracking-wider mb-4 px-2">
        7-Day Forecast
      </h3>
      <div className="space-y-1">
        {days.map((day, index) => {
          const condition = getWeatherCondition(day.weatherCode, true);
          const today = isToday(day.date);
          
          // Calculate bar position
          const leftPercent = ((day.tempMin - globalMin) / tempRange) * 100;
          const widthPercent = ((day.tempMax - day.tempMin) / tempRange) * 100;

          return (
            <motion.div
              key={day.date.toISOString()}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.05 }}
              className={`flex items-center gap-4 py-3 px-3 rounded-xl transition-colors ${
                today ? 'bg-white/15' : 'hover:bg-white/10'
              }`}
            >
              <span className={`w-16 text-sm font-medium ${today ? 'text-white' : 'text-white/80'}`}>
                {today ? 'Today' : format(day.date, 'EEE')}
              </span>
              
              <div className="flex items-center gap-2 w-20">
                <WeatherIcon icon={condition.icon} size={24} className="text-white" />
                {day.precipProbability > 20 && (
                  <div className="flex items-center text-xs text-blue-300">
                    <Droplets className="w-3 h-3 mr-0.5" />
                    {day.precipProbability}%
                  </div>
                )}
              </div>

              <span className="w-10 text-right text-white/60 font-medium">
                {day.tempMin}°
              </span>

              <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden relative mx-2">
                <div
                  className="absolute h-full rounded-full"
                  style={{
                    left: `${leftPercent}%`,
                    width: `${Math.max(widthPercent, 10)}%`,
                    background: 'linear-gradient(to right, hsl(200, 90%, 60%), hsl(45, 100%, 55%), hsl(15, 100%, 55%))',
                  }}
                />
              </div>

              <span className="w-10 text-white font-semibold">{day.tempMax}°</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
