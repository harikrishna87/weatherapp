import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { CurrentWeather, DailyData, HourlyData } from '@/types/weather';
import {
  Wind,
  Droplets,
  Thermometer,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Navigation,
  Sun,
  CloudRain,
} from 'lucide-react';

interface WeatherDetailsProps {
  current: CurrentWeather;
  daily: DailyData;
  hourly: HourlyData;
}

interface DetailCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
  delay: number;
}

const DetailCard = ({ icon, label, value, subValue, delay }: DetailCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    className="glass-card rounded-2xl p-4 flex flex-col"
  >
    <div className="flex items-center gap-2 text-white/60 mb-3">
      {icon}
      <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
    </div>
    <span className="text-2xl font-semibold text-white">{value}</span>
    {subValue && <span className="text-sm text-white/60 mt-1">{subValue}</span>}
  </motion.div>
);

const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

const getUVLevel = (uv: number): string => {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
};

export const WeatherDetails = ({ current, daily, hourly }: WeatherDetailsProps) => {
  const sunrise = daily.sunrise[0] ? format(parseISO(daily.sunrise[0]), 'h:mm a') : '--';
  const sunset = daily.sunset[0] ? format(parseISO(daily.sunset[0]), 'h:mm a') : '--';
  
  // Get current hour's UV index
  const currentHour = new Date().getHours();
  const todayHours = hourly.time.filter((t) => parseISO(t).getDate() === new Date().getDate());
  const uvIndex = hourly.uv_index[hourly.time.indexOf(todayHours[currentHour])] || daily.uv_index_max[0] || 0;
  
  // Get current visibility (convert from meters to km)
  const visibilityM = hourly.visibility[hourly.time.indexOf(todayHours[currentHour])] || 10000;
  const visibilityKm = (visibilityM / 1000).toFixed(1);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      <DetailCard
        icon={<Wind className="w-4 h-4" />}
        label="Wind"
        value={`${Math.round(current.wind_speed_10m)} km/h`}
        subValue={`Gusts ${Math.round(current.wind_gusts_10m)} km/h • ${getWindDirection(current.wind_direction_10m)}`}
        delay={0.8}
      />
      
      <DetailCard
        icon={<Droplets className="w-4 h-4" />}
        label="Humidity"
        value={`${current.relative_humidity_2m}%`}
        subValue={`Dew point ${Math.round(current.apparent_temperature - 2)}°`}
        delay={0.85}
      />
      
      <DetailCard
        icon={<Thermometer className="w-4 h-4" />}
        label="Feels Like"
        value={`${Math.round(current.apparent_temperature)}°`}
        subValue={current.apparent_temperature < current.temperature_2m ? 'Colder due to wind' : 'Warmer due to humidity'}
        delay={0.9}
      />
      
      <DetailCard
        icon={<Eye className="w-4 h-4" />}
        label="Visibility"
        value={`${visibilityKm} km`}
        subValue={Number(visibilityKm) > 10 ? 'Clear conditions' : 'Reduced visibility'}
        delay={0.95}
      />
      
      <DetailCard
        icon={<Gauge className="w-4 h-4" />}
        label="Pressure"
        value={`${Math.round(current.pressure_msl)} hPa`}
        subValue={current.pressure_msl > 1013 ? 'High pressure' : 'Low pressure'}
        delay={1.0}
      />
      
      <DetailCard
        icon={<Sun className="w-4 h-4" />}
        label="UV Index"
        value={Math.round(uvIndex).toString()}
        subValue={getUVLevel(uvIndex)}
        delay={1.05}
      />
      
      <DetailCard
        icon={<Sunrise className="w-4 h-4" />}
        label="Sunrise"
        value={sunrise}
        delay={1.1}
      />
      
      <DetailCard
        icon={<Sunset className="w-4 h-4" />}
        label="Sunset"
        value={sunset}
        delay={1.15}
      />
      
      <DetailCard
        icon={<CloudRain className="w-4 h-4" />}
        label="Precipitation"
        value={`${current.precipitation} mm`}
        subValue={daily.precipitation_sum[0] > 0 ? `${daily.precipitation_sum[0]}mm today` : 'No precipitation expected'}
        delay={1.2}
      />
      
      <DetailCard
        icon={<Navigation className="w-4 h-4" style={{ transform: `rotate(${current.wind_direction_10m}deg)` }} />}
        label="Wind Direction"
        value={getWindDirection(current.wind_direction_10m)}
        subValue={`${current.wind_direction_10m}°`}
        delay={1.25}
      />
    </div>
  );
};
