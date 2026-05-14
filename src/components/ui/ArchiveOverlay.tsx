'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverseStore } from '@/store/universeStore';
import { useExplorationStore } from '@/store/explorationStore';
import { mockUniverseData } from '@/core/mockData';
import { Search, X, Star, Globe, History, Bookmark, Telescope } from 'lucide-react';

interface ArchiveOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * ArchiveOverlay
 * 
 * A futuristic scientific database interface for searching and 
 * reviewing discovered celestial bodies.
 */
export function ArchiveOverlay({ isOpen, onClose }: ArchiveOverlayProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'discovered' | 'history'>('all');
  
  const { discoveredIds, history, bookmarks, toggleBookmark } = useExplorationStore();
  const setCurrentFocus = useUniverseStore((state) => state.setCurrentFocus);

  const filteredData = useMemo(() => {
    let base = mockUniverseData;
    if (activeTab === 'discovered') base = base.filter(d => discoveredIds.includes(d.id));
    if (activeTab === 'history') base = history.map(id => mockUniverseData.find(d => d.id === id)).filter(Boolean) as any;

    return base.filter(obj => 
      obj.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      obj.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, activeTab, discoveredIds, history]);

  const handleSelect = (obj: any) => {
    setCurrentFocus(obj);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 pointer-events-auto"
        >
          {/* Backdrop Blur */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" onClick={onClose} />

          {/* Main Console */}
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10, opacity: 0 }}
            className="relative w-full max-w-5xl h-[80vh] glassmorphism rounded-2xl border border-white/10 overflow-hidden flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-4">
                <Telescope className="w-8 h-8 text-plasma-cyan" />
                <div>
                  <h2 className="text-2xl font-display text-white tracking-widest uppercase">Observatory Archive</h2>
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.3em]">Scientific Database // Access Authorized</p>
                </div>
              </div>

              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input 
                  type="text" 
                  placeholder="SEARCH_CATALOG..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm font-mono focus:outline-none focus:border-plasma-cyan/50 transition-colors"
                />
              </div>

              <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-6 h-6 text-white/30" />
              </button>
            </div>

            {/* Sidebar & Grid */}
            <div className="flex-1 flex overflow-hidden">
              {/* Sidebar Tabs */}
              <div className="w-16 md:w-20 border-r border-white/5 flex flex-col items-center py-8 gap-8">
                <TabButton active={activeTab === 'all'} onClick={() => setActiveTab('all')} icon={<Globe className="w-5 h-5" />} label="ALL" />
                <TabButton active={activeTab === 'discovered'} onClick={() => setActiveTab('discovered')} icon={<Star className="w-5 h-5" />} label="LOG" />
                <TabButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={<History className="w-5 h-5" />} label="REC" />
              </div>

              {/* Grid Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                   {filteredData.map((obj) => (
                     <ArchiveCard 
                       key={obj.id} 
                       data={obj} 
                       isDiscovered={discoveredIds.includes(obj.id)}
                       isBookmarked={bookmarks.includes(obj.id)}
                       onSelect={() => handleSelect(obj)}
                       onBookmark={() => toggleBookmark(obj.id)}
                     />
                   ))}
                 </div>
                 {filteredData.length === 0 && (
                   <div className="h-full flex flex-col items-center justify-center opacity-20">
                     <Search className="w-20 h-20 mb-4" />
                     <p className="text-xl font-display uppercase tracking-widest">No Records Found</p>
                   </div>
                 )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-plasma-cyan' : 'text-white/20 hover:text-white/50'}`}
    >
      {icon}
      <span className="text-[8px] font-bold tracking-tighter">{label}</span>
      {active && <motion.div layoutId="tab-underline" className="w-1 h-1 bg-plasma-cyan rounded-full mt-1" />}
    </button>
  );
}

function ArchiveCard({ data, isDiscovered, isBookmarked, onSelect, onBookmark }: { data: any, isDiscovered: boolean, isBookmarked: boolean, onSelect: () => void, onBookmark: () => void }) {
  return (
    <motion.div 
      layout
      whileHover={{ y: -5 }}
      className={`glassmorphism p-5 rounded-xl border border-white/5 group relative overflow-hidden ${!isDiscovered && 'opacity-60 grayscale'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col">
          <span className="text-[8px] text-white/30 uppercase tracking-[0.2em] mb-1">{data.type}</span>
          <h4 className="text-lg font-display text-white group-hover:text-plasma-cyan transition-colors truncate max-w-[120px]">{data.name}</h4>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onBookmark(); }} className={`p-2 rounded-full transition-colors ${isBookmarked ? 'text-plasma-cyan bg-plasma-cyan/10' : 'text-white/20 hover:bg-white/5'}`}>
          <Bookmark className={`w-4 h-4 ${isBookmarked && 'fill-current'}`} />
        </button>
      </div>

      <div className="space-y-1 mb-6">
        {Object.entries(data.metadata || {}).slice(0, 2).map(([key, val]) => (
          <div key={key} className="flex justify-between text-[10px] uppercase font-mono">
            <span className="text-white/20">{key}</span>
            <span className="text-white/60">{String(val)}</span>
          </div>
        ))}
      </div>

      <button 
        onClick={onSelect}
        className="w-full py-2 bg-white/5 group-hover:bg-plasma-cyan group-hover:text-black transition-all rounded text-[10px] font-bold uppercase tracking-widest border border-white/10"
      >
        {isDiscovered ? 'ACCESS_ARCHIVE' : 'UNKNOWN_ENTITY'}
      </button>

      {!isDiscovered && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
          <span className="text-[10px] text-white/40 tracking-[0.5em] uppercase -rotate-12 border border-white/20 px-3 py-1">UNDISCOVERED</span>
        </div>
      )}
    </motion.div>
  );
}
