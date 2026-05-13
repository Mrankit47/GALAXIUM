'use client';

import { motion } from 'framer-motion';
import { useUniverseStore } from '@/store/universeStore';
import { useRenderStore } from '@/store/renderStore';
import { useScrollStore } from '@/store/scrollStore';

export function HUDOverlay() {
  const currentFocus = useUniverseStore((state) => state.currentFocus);
  const qualityPreset = useRenderStore((state) => state.qualityPreset);
  const scrollProgress = useScrollStore((state) => state.progress);

  return (
    <div className="fixed inset-0 z-40 pointer-events-none p-4 md:p-8 flex flex-col justify-between overflow-hidden text-white font-mono text-[10px] md:text-sm">
      {/* Top Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="flex justify-between items-start"
      >
        <div className="flex flex-col">
          <span className="font-display font-bold tracking-widest text-base md:text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
            GALAXIUM
          </span>
          <span className="text-white/30 text-[8px] md:text-xs">OBSERVATORY_CORE V2.0</span>
        </div>

        <div className="glassmorphism px-3 py-1 rounded-full text-[8px] md:text-xs text-plasma-cyan flex items-center gap-2 border border-plasma-cyan/20">
          <div className="w-1.5 h-1.5 rounded-full bg-plasma-cyan animate-pulse" />
          <span className="tracking-widest uppercase">Streaming Live Data</span>
        </div>
      </motion.div>

      {/* Middle/Side Info (Focused Object) */}
      <div className="flex-1 flex items-center justify-start py-8">
        {currentFocus && (
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            key={currentFocus.id}
            className="glassmorphism w-full max-w-[280px] md:max-w-xs p-4 md:p-6 rounded-lg pointer-events-auto border border-white/10 shadow-2xl relative group"
            style={{ backdropFilter: 'blur(16px)' }}
          >
            <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-[2px] h-12 bg-plasma-cyan shadow-[0_0_10px_#4cc9f0]" />
            
            <h2 className="text-xl md:text-2xl font-display mb-1 text-plasma-cyan tracking-tight leading-none">{currentFocus.name}</h2>
            <div className="text-[8px] md:text-[10px] text-white/50 mb-4 uppercase tracking-[0.3em] font-bold">{currentFocus.type}</div>
            
            <div className="space-y-1.5 md:space-y-2">
              {Object.entries(currentFocus.metadata).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-[9px] md:text-[11px] text-white/30 uppercase tracking-wider">{key}</span>
                  <span className="text-[9px] md:text-[11px] text-white/90 text-right">{String(value)}</span>
                </div>
              ))}
            </div>

            {currentFocus.scientificData && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 pt-4 border-t border-plasma-cyan/20 space-y-1"
              >
                <div className="text-[8px] text-plasma-cyan/60 uppercase tracking-[0.2em] mb-2 font-bold">Scientific Archive</div>
                
                {currentFocus.scientificData.gravity && (
                  <div className="flex justify-between text-[10px] md:text-[11px]">
                    <span className="text-white/20 uppercase">Surface Gravity</span>
                    <span className="text-plasma-cyan/80 font-mono">{currentFocus.scientificData.gravity} m/s²</span>
                  </div>
                )}
                
                {currentFocus.scientificData.massDisplay && (
                  <div className="flex justify-between text-[10px] md:text-[11px]">
                    <span className="text-white/20 uppercase">Total Mass</span>
                    <span className="text-plasma-cyan/80 font-mono text-[9px]">{currentFocus.scientificData.massDisplay}</span>
                  </div>
                )}

                {currentFocus.scientificData.discoveryDate && (
                  <div className="flex justify-between text-[10px] md:text-[11px] pt-2 italic">
                    <span className="text-white/10 uppercase not-italic">Discovered</span>
                    <span className="text-white/60">{currentFocus.scientificData.discoveryDate}</span>
                  </div>
                )}
              </motion.div>
            )}
            
            <button className="mt-6 w-full py-2 bg-plasma-cyan/10 hover:bg-plasma-cyan/20 border border-plasma-cyan/30 transition-all uppercase tracking-[0.2em] text-[9px] md:text-[10px] rounded font-bold text-plasma-cyan group flex items-center justify-center gap-2">
              <span className="w-1 h-1 bg-plasma-cyan rounded-full animate-pulse group-hover:scale-150 transition-transform" />
              Analyze Trajectory
            </button>
          </motion.div>
        )}
      </div>

      {/* Bottom Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
      >
        <div className="flex flex-col text-[8px] md:text-xs text-white/30 tracking-tighter">
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>X: {(scrollProgress * 100).toFixed(4)} AU</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>SECTOR: 001_LOCAL_SOLAR</span>
          </div>
        </div>
        
        <div className="flex gap-4 self-end md:self-auto">
          <div className="flex flex-col items-end text-[8px] md:text-xs text-white/20">
            <span>ENGINE_CORE: {qualityPreset.toUpperCase()}</span>
            <span>UPLINK: NASA_SCI_DATA_LINK</span>
          </div>
        </div>
      </motion.div>

      {/* Distance Tracker (Responsive Sidebar) */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-auto"
      >
        <div className="text-[8px] md:text-[10px] text-white/20 tracking-widest rotate-90 mb-12 hidden md:block">DEPTH_METER</div>
        <div className="w-[1px] h-32 md:h-64 bg-white/5 relative rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 w-full bg-plasma-cyan shadow-[0_0_10px_rgba(76,201,240,0.8)] rounded-full transition-all duration-75"
            style={{ height: `${Math.max(2, scrollProgress * 100)}%` }}
          />
        </div>
      </motion.div>

      {/* Responsive Holographic brackets */}
      <div className="absolute top-2 left-2 md:top-4 md:left-4 w-3 h-3 md:w-4 md:h-4 border-t border-l border-plasma-cyan/20" />
      <div className="absolute top-2 right-2 md:top-4 md:right-4 w-3 h-3 md:w-4 md:h-4 border-t border-r border-plasma-cyan/20" />
      <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 w-3 h-3 md:w-4 md:h-4 border-b border-l border-plasma-cyan/20" />
      <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 w-3 h-3 md:w-4 md:h-4 border-b border-r border-plasma-cyan/20" />
    </div>
  );
}
