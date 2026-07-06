import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors } from 'lucide-react';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="global-loader"
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-dark-950 text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="relative flex flex-col items-center">
            {/* Pulsing Outer Gold Ring */}
            <motion.div
              className="absolute -inset-10 rounded-full border-2 border-gold-500/20 blur-md"
              animate={{
                scale: [0.9, 1.1, 0.9],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Glowing Golden Logo */}
            <motion.div
              className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-500 bg-dark-900 shadow-lg shadow-gold-500/20"
              initial={{ scale: 0.3, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <Scissors className="h-10 w-10 text-gold-500" />
            </motion.div>

            {/* Business Brand Text */}
            <motion.h1
              className="mt-6 font-serif text-3xl font-bold tracking-wider text-gold-500 uppercase text-shadow-gold"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Scissor N Razor
            </motion.h1>

            <motion.p
              className="mt-2 text-xs tracking-[0.3em] text-gray-400 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Luxury Grooming For Men
            </motion.p>

            {/* Progress line indicator */}
            <div className="mt-8 h-0.5 w-40 overflow-hidden rounded bg-dark-800">
              <motion.div
                className="h-full bg-gold-500"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
