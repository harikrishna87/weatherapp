import { motion } from 'framer-motion';
import { Cloud, Sun } from 'lucide-react';

export const LoadingState = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        className="relative"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sun className="w-20 h-20 text-yellow-400" />
        <motion.div
          className="absolute top-4 -right-4"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Cloud className="w-12 h-12 text-white/80" />
        </motion.div>
      </motion.div>
      <motion.p
        className="mt-8 text-white/60 text-lg font-medium"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading weather data...
      </motion.p>
    </div>
  );
};
