import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface RainDrop {
  id: number;
  left: number;
  delay: number;
  duration: number;
  opacity: number;
}

export const RainAnimation = ({ intensity = 'moderate' }: { intensity?: 'light' | 'moderate' | 'heavy' }) => {
  const [drops, setDrops] = useState<RainDrop[]>([]);

  const dropCount = intensity === 'light' ? 30 : intensity === 'moderate' ? 60 : 100;

  useEffect(() => {
    const newDrops: RainDrop[] = [];
    for (let i = 0; i < dropCount; i++) {
      newDrops.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.5 + Math.random() * 0.5,
        opacity: 0.3 + Math.random() * 0.4,
      });
    }
    setDrops(newDrops);
  }, [dropCount]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute w-[2px] h-[20px] bg-gradient-to-b from-transparent via-blue-300/60 to-blue-400/80 rounded-full"
          style={{
            left: `${drop.left}%`,
            opacity: drop.opacity,
          }}
          initial={{ y: -20 }}
          animate={{ y: '100vh' }}
          transition={{
            duration: drop.duration,
            repeat: Infinity,
            delay: drop.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
