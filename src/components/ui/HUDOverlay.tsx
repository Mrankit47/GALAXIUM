'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUniverseStore } from '@/store/universeStore';
import { useRenderStore } from '@/store/renderStore';
import { useScrollStore } from '@/store/scrollStore';
import { Telescope, Activity, Zap, Globe } from 'lucide-react';

import { ObservatoryPanel } from './ObservatoryPanel';
import { DiscoveryNotification } from './DiscoveryNotification';
import { ArchiveOverlay } from './ArchiveOverlay';
import { useShowcaseStore } from '@/store/showcaseStore';

export function HUDOverlay() {
  const currentFocus = useUniverseStore((state) => state.currentFocus);
  const qualityPreset = useRenderStore((state) => state.qualityPreset);
  const scrollProgress = useScrollStore((state) => state.progress);
  
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  const { isTouring, isAutopilot, startTour, stopTour, toggleAutopilot } = useShowcaseStore();

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
    <div className="fixed inset-0 z-40 pointer-events-none p-4 md:p-8 flex flex-col justify-between overflow-hidden text-white font-mono selection:bg-white/30">
      {/* Top Header - Holographic Style */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-start"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse shadow-[0_0_12px_#f97316]" />
            <span className="font-display font-bold tracking-[0.4em] text-base md:text-lg">GALAXIUM</span>
          </div>
          <span className="text-white/30 text-[8px] md:text-[9px] tracking-[0.25em] ml-5">COSMIC OBSERVATORY SYSTEM</span>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-black/40 backdrop-blur-sm rounded">
            <Activity className="w-3 h-3 text-green-400" />
            <span className="text-[9px] tracking-[0.15em] text-white/50">SYSTEM ACTIVE</span>
          </div>
          <Telescope 
            className="w-4 h-4 text-white/30 hover:text-white/70 transition-colors cursor-pointer" 
            onClick={() => setIsArchiveOpen(true)}
          />
        </div>
      </motion.div>
      
      {/* Main Scientific Data Display */}
      <div className="flex-1 flex flex-col justify-center py-8">
        {currentFocus && (
          <motion.div 
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            key={currentFocus.id}
            className="w-full max-w-[300px] md:max-w-sm"
          >
            {/* Holographic Panel */}
            <div className="relative p-6 border-l-2 border-orange-500/50 bg-gradient-to-r from-black/60 via-black/30 to-transparent backdrop-blur-md">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-orange-500/50" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-orange-500/50" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[1px] bg-gradient-to-r from-orange-500 to-transparent" />
                <div className="text-orange-400/70 text-[9px] tracking-[0.4em] uppercase">{currentFocus.type}</div>
              </div>

              <h2 className="text-3xl md:text-4xl font-display mb-1 tracking-tight uppercase text-white/90">{currentFocus.name}</h2>
              
              {/* Scientific Classification */}
              <div className="flex items-center gap-2 mb-6">
                <Globe className="w-3 h-3 text-white/30" />
                <div className="text-[10px] text-white/30 tracking-[0.3em] uppercase">
                  {currentFocus.type === 'Star' ? 'G2V MAIN SEQUENCE' : 
                   currentFocus.type === 'Planet' ? 'TERRESTRIAL BODY' : 
                   'CELESTIAL OBJECT'}
                </div>
              </div>
              
              {/* Scientific Data Grid */}
              <div className="space-y-3">
                {Object.entries(currentFocus.metadata).slice(0, 4).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[8px] text-white/20 uppercase tracking-[0.2em]">{key}</span>
                    <span className="text-[10px] text-white/70 tracking-wide font-light">{String(value)}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <button className="mt-6 group flex items-center gap-3 text-[9px] tracking-[0.3em] text-orange-400/60 hover:text-orange-400 transition-all uppercase">
                <div className="w-5 h-5 border border-orange-500/30 rounded-full flex items-center justify-center group-hover:border-orange-500/60 transition-colors">
                  <div className="w-1 h-1 bg-orange-400/50 rounded-full group-hover:bg-orange-400 transition-colors" />
                </div>
                Initiate Deep Scan
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Telemetry Bar - Scientific Style */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-6 border-t border-white/5"
      >
        {/* Coordinates */}
        <div className="flex items-center gap-3">
          <div className="relative w-6 h-6 border border-white/20 rounded-full flex items-center justify-center">
            <div className="absolute top-0.5 w-[1px] h-1.5 bg-white/40" />
            <span className="text-[8px] font-bold text-white/60">N</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[8px] text-white/20 tracking-[0.15em] uppercase">Coordinates</span>
            <span className="text-[9px] text-white/50 tracking-wider font-light">
              {scrollProgress < 0.2 ? 'DEEP SPACE' :
               scrollProgress < 0.4 ? 'OUTER RIM' :
               scrollProgress < 0.6 ? 'GAS GIANTS' :
               scrollProgress < 0.8 ? 'INNER SYSTEM' : 'SOLAR CORE'}
            </span>
          </div>
        </div>

        {/* Distance */}
        <div className="hidden md:flex flex-col gap-0.5">
          <span className="text-[8px] text-white/20 tracking-[0.15em] uppercase">Distance from Sun</span>
          <span className="text-[9px] text-white/50 tracking-wider font-light">
            {(scrollProgress * 30).toFixed(1)} AU
          </span>
        </div>

        {/* Scale */}
        <div className="hidden md:flex flex-col gap-0.5">
          <span className="text-[8px] text-white/20 tracking-[0.15em] uppercase">Observation Scale</span>
          <span className="text-[9px] text-white/50 tracking-wider font-light">
            {qualityPreset.toUpperCase()}
          </span>
        </div>

        {/* Time */}
        <div className="flex flex-col gap-0.5 text-right md:text-left">
          <span className="text-[8px] text-white/20 tracking-[0.15em] uppercase">Mission Time</span>
          <span className="text-[9px] text-white/50 tracking-wider font-light">
            {currentTime ? currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' UTC' : '--:--:-- UTC'}
          </span>
        </div>
      </motion.div>
    </div>

    <ArchiveOverlay isOpen={isArchiveOpen} onClose={() => setIsArchiveOpen(false)} />
    <DiscoveryNotification />
    </>
  );
}
