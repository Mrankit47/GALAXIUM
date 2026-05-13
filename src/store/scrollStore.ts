import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

export interface ScrollState {
  progress: number; // 0 to 1 normalized
  velocity: number; // Current scroll speed
  isScrolling: boolean;
  
  // Actions
  setProgress: (p: number) => void;
  setVelocity: (v: number) => void;
  setScrolling: (scrolling: boolean) => void;
}

export const useScrollStore = create<ScrollState>()(
  subscribeWithSelector((set) => ({
    progress: 0,
    velocity: 0,
    isScrolling: false,

    setProgress: (p) => set({ progress: Math.max(0, Math.min(1, p)) }),
    setVelocity: (v) => set({ velocity: v }),
    setScrolling: (scrolling) => set({ isScrolling: scrolling }),
  }))
);
