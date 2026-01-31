import { motion } from 'framer-motion';

interface FogLayer {
  id: number;
  top: string;
  opacity: number;
  duration: number;
  delay: number;
}

const fogLayers: FogLayer[] = [
  { id: 1, top: '60%', opacity: 0.4, duration: 25, delay: 0 },
  { id: 2, top: '70%', opacity: 0.5, duration: 30, delay: -10 },
  { id: 3, top: '80%', opacity: 0.6, duration: 35, delay: -20 },
  { id: 4, top: '40%', opacity: 0.25, duration: 40, delay: -5 },
  { id: 5, top: '50%', opacity: 0.35, duration: 28, delay: -15 },
];

export const FogAnimation = ({ intensity = 'moderate' }: { intensity?: 'light' | 'moderate' | 'heavy' }) => {
  const opacityMultiplier = intensity === 'light' ? 0.5 : intensity === 'moderate' ? 0.75 : 1;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {fogLayers.map((layer) => (
        <motion.div
          key={layer.id}
          className="absolute w-[200%] h-32"
          style={{
            top: layer.top,
            background: `linear-gradient(90deg, 
              transparent 0%, 
              rgba(255,255,255,${layer.opacity * opacityMultiplier}) 20%, 
              rgba(255,255,255,${layer.opacity * opacityMultiplier * 0.8}) 40%,
              rgba(255,255,255,${layer.opacity * opacityMultiplier}) 60%,
              transparent 100%
            )`,
            filter: 'blur(20px)',
          }}
          initial={{ x: '-50%' }}
          animate={{ x: '0%' }}
          transition={{
            duration: layer.duration,
            repeat: Infinity,
            delay: layer.delay,
            ease: 'linear',
          }}
        />
      ))}
      
      {/* Bottom fog accumulation */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: `linear-gradient(to top, 
            rgba(255,255,255,${0.3 * opacityMultiplier}) 0%, 
            transparent 100%
          )`,
          filter: 'blur(10px)',
        }}
      />
    </div>
  );
};
