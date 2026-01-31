import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Snowflake {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  sway: number;
}

export const SnowAnimation = ({ intensity = 'moderate' }: { intensity?: 'light' | 'moderate' | 'heavy' }) => {
  const [flakes, setFlakes] = useState<Snowflake[]>([]);

  const flakeCount = intensity === 'light' ? 25 : intensity === 'moderate' ? 50 : 80;

  useEffect(() => {
    const newFlakes: Snowflake[] = [];
    for (let i = 0; i < flakeCount; i++) {
      newFlakes.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 5,
        size: 4 + Math.random() * 8,
        opacity: 0.4 + Math.random() * 0.5,
        sway: 20 + Math.random() * 40,
      });
    }
    setFlakes(newFlakes);
  }, [flakeCount]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {flakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
          initial={{ y: -20, x: 0 }}
          animate={{
            y: '100vh',
            x: [0, flake.sway, 0, -flake.sway, 0],
          }}
          transition={{
            y: {
              duration: flake.duration,
              repeat: Infinity,
              delay: flake.delay,
              ease: 'linear',
            },
            x: {
              duration: flake.duration / 2,
              repeat: Infinity,
              delay: flake.delay,
              ease: 'easeInOut',
            },
          }}
        />
      ))}
    </div>
  );
};
