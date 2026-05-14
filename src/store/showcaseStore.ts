import { create } from 'zustand';

/**
 * ShowcaseState
 * 
 * Manages presentation-specific behaviors like "Autopilot" and "Guided Tours".
 * Used for public demonstrations and idle-state animations.
 */
interface ShowcaseState {
  isAutopilot: boolean;
  isTouring: boolean;
  currentStepIdx: number;
  idleTime: number;
  
  // Actions
  toggleAutopilot: (val?: boolean) => void;
  startTour: () => void;
  stopTour: () => void;
  nextTourStep: () => void;
  incrementIdleTime: (delta: number) => void;
  resetIdleTime: () => void;
}

export const useShowcaseStore = create<ShowcaseState>((set, get) => ({
  isAutopilot: false,
  isTouring: false,
  currentStepIdx: 0,
  idleTime: 0,

  /**
   * Toggles the automatic camera movement state.
   */
  toggleAutopilot: (val) => set((state) => ({ 
    isAutopilot: val !== undefined ? val : !state.isAutopilot 
  })),

  /**
   * Initiates a curated cinematic tour through the cosmos.
   */
  startTour: () => set({ isTouring: true, currentStepIdx: 0, isAutopilot: true }),

  /**
   * Exits tour mode.
   */
  stopTour: () => set({ isTouring: false, isAutopilot: false }),

  /**
   * Moves to the next curated location in the tour.
   */
  nextTourStep: () => set((state) => ({ 
    currentStepIdx: state.currentStepIdx + 1 
  })),

  /**
   * Tracks user inactivity.
   */
  incrementIdleTime: (delta) => set((state) => ({ 
    idleTime: state.idleTime + delta 
  })),

  /**
   * Resets idle tracker on user interaction.
   */
  resetIdleTime: () => set({ idleTime: 0 }),
}));
