import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud } from 'lucide-react';

interface CloudItem {
  id: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const CloudsAnimation = ({ density = 'moderate' }: { density?: 'sparse' | 'moderate' | 'dense' }) => {
  const [clouds, setClouds] = useState<CloudItem[]>([]);

  const cloudCount = density === 'sparse' ? 4 : density === 'moderate' ? 7 : 12;

  useEffect(() => {
    const newClouds: CloudItem[] = [];
    for (let i = 0; i < cloudCount; i++) {
      newClouds.push({
        id: i,
        top: 5 + Math.random() * 40,
        size: 60 + Math.random() * 100,
        duration: 30 + Math.random() * 40,
        delay: Math.random() * -30,
        opacity: 0.15 + Math.random() * 0.25,
      });
    }
    setClouds(newClouds);
  }, [cloudCount]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute text-white"
          style={{
            top: `${cloud.top}%`,
            opacity: cloud.opacity,
          }}
          initial={{ x: '-20%' }}
          animate={{ x: '120vw' }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            delay: cloud.delay,
            ease: 'linear',
          }}
        >
          <Cloud
            style={{ width: cloud.size, height: cloud.size }}
            fill="currentColor"
            strokeWidth={0}
          />
        </motion.div>
      ))}
    </div>
  );
};
