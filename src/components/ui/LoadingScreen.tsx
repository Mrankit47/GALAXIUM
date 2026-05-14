'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * LoadingScreen (Observatory Activation Sequence)
 * 
 * A high-fidelity introduction to the Galaxium engine.
 * Features:
 * - Sequential scientific status updates
 * - Atmospheric glow animations
 * - Cinematic progress tracking
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [status, setStatus] = useState('Initializing Core...');

  const statuses = [
    'Aligning Orbital Matrices...',
    'Calibrating Spacetime Lensing...',
    'Fetching NASA Scientific Feed...',
    'Rendering Neural Observatory...',
    'Establishing Quantum Uplink...'
  ];

  useEffect(() => {
    let currentStatusIdx = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (100 - prev) * 0.05;
        
        // Cycle through scientific statuses based on progress
        const targetIdx = Math.min(statuses.length - 1, Math.floor((next / 100) * statuses.length));
        if (targetIdx !== currentStatusIdx) {
          currentStatusIdx = targetIdx;
          setStatus(statuses[currentStatusIdx]);
        }

        if (next >= 99.9) {
          clearInterval(interval);
          // Allow for a brief "ready" state for cinematic pacing
          setTimeout(() => setIsVisible(false), 1200);
          return 100;
        }
        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#030712] pointer-events-auto"
        >
          {/* Ambient Background Glow */}
          <motion.div 
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-b from-plasma-cyan/5 to-transparent pointer-events-none"
          />

          {/* Logo / Title Section */}
          <div className="relative mb-12 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute -top-10 text-[10px] text-plasma-cyan tracking-[0.8em] uppercase font-bold"
            >
              System Online
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10, letterSpacing: '0.2em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.4em' }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="text-5xl md:text-7xl font-display font-light text-white uppercase"
              style={{ textShadow: '0 0 30px rgba(76, 201, 240, 0.3)' }}
            >
              Galaxium
            </motion.h1>

            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, delay: 0.5 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-plasma-cyan/50 to-transparent mt-4"
            />
          </div>

          {/* Progress Architecture */}
          <div className="relative flex flex-col items-center w-full max-w-xs px-8">
            <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden mb-6 relative">
               <motion.div
                className="h-full bg-plasma-cyan"
                style={{ 
                  width: `${progress}%`,
                  boxShadow: '0 0 15px rgba(76, 201, 240, 0.9)'
                }}
              />
            </div>

            {/* Status Display */}
            <div className="flex flex-col items-center gap-2">
              <motion.span
                key={status}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] font-mono text-plasma-cyan/80 tracking-[0.2em] uppercase"
              >
                {status}
              </motion.span>
              
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: progress > (i + 1) * 20 ? 1 : 0.2 }}
                    className="w-1 h-1 rounded-full bg-plasma-cyan"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Footer Versioning */}
          <div className="absolute bottom-10 text-[8px] text-white/20 tracking-widest uppercase font-mono">
            Observation Build // V2.5-Stable
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
