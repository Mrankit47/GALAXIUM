import { create } from 'zustand';

export interface AudioState {
  isMuted: boolean;
  globalVolume: number;
  activeTracks: string[];
  toggleMute: () => void;
  setVolume: (volume: number) => void;
  addTrack: (trackId: string) => void;
  removeTrack: (trackId: string) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  isMuted: false,
  globalVolume: 1.0,
  activeTracks: [],
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  setVolume: (volume: number) => set({ globalVolume: Math.max(0, Math.min(1, volume)) }),
  addTrack: (trackId: string) => set((state) => ({ 
    activeTracks: [...new Set([...state.activeTracks, trackId])] 
  })),
  removeTrack: (trackId: string) => set((state) => ({ 
    activeTracks: state.activeTracks.filter(id => id !== trackId) 
  })),
}));
