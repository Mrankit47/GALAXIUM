'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence for AAA feel
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (100 - prev) * 0.1;
        if (next >= 99.9) {
          clearInterval(interval);
          setTimeout(() => setIsVisible(false), 500); // Wait half a second before fading out
          return 100;
        }
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-space-black pointer-events-auto"
          style={{ backgroundColor: '#030712' }} // Hardcoded very dark blue/black
        >
          {/* Logo / Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.3em' }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-display font-light text-white uppercase tracking-[0.3em] mb-8"
            style={{ textShadow: '0 0 20px rgba(76, 201, 240, 0.5)' }}
          >
            Galaxium
          </motion.h1>

          {/* Progress Bar Container */}
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-nebula-blue to-plasma-cyan"
              style={{ 
                width: `${progress}%`,
                boxShadow: '0 0 10px rgba(76, 201, 240, 0.8)'
              }}
            />
          </div>

          {/* Status Text */}
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs font-mono text-plasma-cyan/70 tracking-widest uppercase"
          >
            {progress < 100 ? 'Initializing Universe Engine...' : 'Neural Link Established'}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
