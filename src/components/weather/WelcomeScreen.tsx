import { motion } from 'framer-motion';
import { CloudSun, MapPin } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { GeocodingResult } from '@/types/weather';

interface WelcomeScreenProps {
  onSearch: (query: string) => Promise<GeocodingResult[]>;
  onSelectLocation: (location: GeocodingResult) => void;
  onGetCurrentLocation: () => void;
  loading?: boolean;
}

export const WelcomeScreen = ({
  onSearch,
  onSelectLocation,
  onGetCurrentLocation,
  loading,
}: WelcomeScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full scale-150" />
        <CloudSun className="w-32 h-32 text-white drop-shadow-2xl relative z-10" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl font-bold text-white text-center mb-4 text-shadow-lg"
      >
        Weather Forecast
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-white/70 text-center mb-10 max-w-md"
      >
        Get accurate weather updates for any location worldwide
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md mb-6"
      >
        <SearchBar
          onSearch={onSearch}
          onSelectLocation={onSelectLocation}
          onGetCurrentLocation={onGetCurrentLocation}
          loading={loading}
        />
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        onClick={onGetCurrentLocation}
        disabled={loading}
        className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-full text-white font-medium transition-colors disabled:opacity-50"
      >
        <MapPin className="w-5 h-5" />
        Use My Location
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-12 text-white/40 text-sm"
      >
        Powered by Open-Meteo API
      </motion.p>
    </div>
  );
};
