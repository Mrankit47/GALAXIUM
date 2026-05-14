'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScientificService } from '@/services/ScientificService';
import { ApodData } from '@/services/types';

/**
 * ObservatoryPanel
 * 
 * Immersive UI component displaying the NASA Astronomy Picture of the Day.
 * Features:
 * - Cinematic reveal animation
 * - HD imagery/video support
 * - Scientific explanation cards
 */
export function ObservatoryPanel() {
  const [apod, setApod] = useState<ApodData | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const loadApod = async () => {
      const data = await ScientificService.getAstronomyHero();
      setApod(data);
      // Delayed reveal for cinematic effect
      setTimeout(() => setIsVisible(true), 2000);
    };
    loadApod();
  }, []);

  return (
    <AnimatePresence>
      {isVisible && apod && (
        <motion.div 
          initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 50 }}
          className="glassmorphism p-3 md:p-5 rounded-xl border border-plasma-cyan/20 w-full max-w-[240px] md:max-w-xs shadow-2xl relative overflow-hidden group pointer-events-auto"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-plasma-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />

          <header className="flex justify-between items-center mb-3">
            <span className="text-plasma-cyan text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase">Observatory Hero</span>
            <div className="w-1.5 h-1.5 rounded-full bg-plasma-cyan animate-pulse" />
          </header>

          <div className="relative aspect-video rounded-lg overflow-hidden mb-3 border border-white/5">
            {apod.media_type === 'image' ? (
              <img 
                src={apod.url} 
                alt={apod.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            ) : (
              <div className="w-full h-full bg-black flex items-center justify-center text-[10px] text-white/40">
                VIDEO_STREAM_READY
              </div>
            )}
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]" />
          </div>

          <h4 className="text-white text-xs md:text-sm font-display mb-1 truncate">{apod.title}</h4>
          <p className="text-white/40 text-[9px] md:text-[10px] leading-relaxed line-clamp-3 md:line-clamp-4 font-mono italic">
            {apod.explanation}
          </p>

          <footer className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
            <span className="text-[8px] text-white/20 uppercase tracking-widest">{apod.date}</span>
            <button className="text-plasma-cyan text-[8px] uppercase tracking-tighter hover:tracking-widest transition-all">
              Expand Archive
            </button>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
