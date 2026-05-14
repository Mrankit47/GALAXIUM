'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExplorationStore } from '@/store/explorationStore';
import { mockUniverseData } from '@/core/mockData';

/**
 * DiscoveryNotification
 * 
 * Cinematic overlay triggered when a user encounters a new celestial body.
 * Features:
 * - Holographic pulse animations
 * - Premium typography
 * - Automated dismissal
 */
export function DiscoveryNotification() {
  const lastDiscovery = useExplorationStore((state) => state.lastDiscovery);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (lastDiscovery) {
      setActiveId(lastDiscovery);
      // Auto-dismiss after 6 seconds of exposure
      const timer = setTimeout(() => setActiveId(null), 6000);
      return () => clearTimeout(timer);
    }
  }, [lastDiscovery]);

  const object = mockUniverseData.find((d) => d.id === activeId);
  if (!object) return null;

  return (
    <AnimatePresence mode="wait">
      {activeId && (
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-40 left-1/2 -translate-x-1/2 z-[60] flex flex-col items-center gap-3 pointer-events-none"
        >
          {/* Scientific Badge */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
            className="px-3 py-0.5 bg-plasma-cyan/10 border border-plasma-cyan/40 text-plasma-cyan text-[9px] md:text-[10px] tracking-[0.4em] uppercase font-bold rounded-full backdrop-blur-md"
          >
            Discovery Logged
          </motion.div>

          {/* Main Reveal Card */}
          <div className="relative">
            {/* Ambient Rings */}
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.5], opacity: [0, 0.5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-plasma-cyan/30"
            />
            
            <div className="glassmorphism px-10 md:px-14 py-4 md:py-5 rounded-full border border-white/20 flex items-center gap-6 shadow-[0_0_50px_rgba(76,201,240,0.1)]">
               <div className="w-1.5 h-1.5 rounded-full bg-plasma-cyan shadow-[0_0_10px_#4cc9f0]" />
               <span className="text-2xl md:text-3xl font-display text-white tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                 {object.name}
               </span>
               <div className="w-1.5 h-1.5 rounded-full bg-plasma-cyan shadow-[0_0_10px_#4cc9f0]" />
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-[10px] text-white/40 uppercase tracking-widest font-mono"
          >
            Catalog Entry: {object.id.toUpperCase()} // STATUS: VERIFIED
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
