import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from '@/hooks/useWeather';
import { getWeatherCondition, getWeatherAnimationType, WeatherAnimationType } from '@/types/weather';
import { SearchBar } from './SearchBar';
import { CurrentWeather } from './CurrentWeather';
import { HourlyForecast } from './HourlyForecast';
import { DailyForecast } from './DailyForecast';
import { WeatherDetails } from './WeatherDetails';
import { LoadingState } from './LoadingState';
import { WelcomeScreen } from './WelcomeScreen';
import { WeatherAnimations } from './animations/WeatherAnimations';

export const WeatherApp = () => {
  const {
    weather,
    location,
    loading,
    error,
    searchLocations,
    selectLocation,
    getCurrentLocation,
  } = useWeather();

  const gradientClass = useMemo(() => {
    if (!weather) return 'weather-gradient-clear';
    
    const condition = getWeatherCondition(
      weather.current.weather_code,
      weather.current.is_day === 1
    );
    
    return `weather-gradient-${condition.gradient}`;
  }, [weather]);

  const animationType: WeatherAnimationType = useMemo(() => {
    if (!weather) return 'clear-day';
    return getWeatherAnimationType(
      weather.current.weather_code,
      weather.current.is_day === 1
    );
  }, [weather]);

  const currentHour = new Date().getHours();

  return (
    <div
      className={`min-h-screen transition-all duration-1000 ${gradientClass} relative overflow-hidden`}
    >
      {/* Weather background animations */}
      <WeatherAnimations type={animationType} />
      
      <div className="min-h-screen backdrop-blur-[2px] relative z-10">
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <AnimatePresence mode="wait">
            {!weather && !loading && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <WelcomeScreen
                  onSearch={searchLocations}
                  onSelectLocation={selectLocation}
                  onGetCurrentLocation={getCurrentLocation}
                  loading={loading}
                />
              </motion.div>
            )}

            {loading && !weather && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <LoadingState />
              </motion.div>
            )}

            {weather && location && (
              <motion.div
                key="weather"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <SearchBar
                  onSearch={searchLocations}
                  onSelectLocation={selectLocation}
                  onGetCurrentLocation={getCurrentLocation}
                  loading={loading}
                />

                <CurrentWeather
                  weather={weather.current}
                  locationName={location.name}
                  locationCountry={location.country}
                />

                <HourlyForecast
                  hourly={weather.hourly}
                  currentHour={currentHour}
                />

                <DailyForecast daily={weather.daily} />

                <WeatherDetails
                  current={weather.current}
                  daily={weather.daily}
                  hourly={weather.hourly}
                />

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="text-center text-white/40 text-sm pb-6"
                >
                  Last updated: {new Date(weather.current.time).toLocaleTimeString()} • Powered by Open-Meteo
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-6 text-center mt-6"
            >
              <p className="text-red-300 font-medium">{error}</p>
              <button
                onClick={getCurrentLocation}
                className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full text-white text-sm font-medium transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
