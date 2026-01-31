import { motion } from 'framer-motion';

export const SunRaysAnimation = () => {
  const rays = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    rotation: i * 30,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Central glow */}
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,200,50,0.4) 0%, rgba(255,150,50,0.2) 40%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Sun rays */}
      <div className="absolute -top-10 -right-10 w-60 h-60">
        {rays.map((ray) => (
          <motion.div
            key={ray.id}
            className="absolute top-1/2 left-1/2 w-1 h-40 origin-bottom"
            style={{
              background: 'linear-gradient(to top, rgba(255,200,50,0.3) 0%, transparent 100%)',
              transform: `rotate(${ray.rotation}deg)`,
              transformOrigin: 'bottom center',
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: ray.id * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Lens flare */}
      <motion.div
        className="absolute top-32 right-40 w-6 h-6 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,200,100,0.4) 50%, transparent 100%)',
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute top-48 right-20 w-4 h-4 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 100%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: 0.5,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};
