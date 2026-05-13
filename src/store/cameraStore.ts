import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { CameraState } from '@/core/types';

export interface CameraActions {
  lookAt: (target: [number, number, number], duration?: number) => void;
  enableDrift: (enabled: boolean) => void;
}

export const useCameraStore = create<CameraState & CameraActions>()(
  subscribeWithSelector((set) => ({
    target: [0, 0, 0],
    isAnimating: false,
    transitionDuration: 2.0,
    driftEnabled: true,
    
    lookAt: (target, duration = 2.0) => set({ 
      target, 
      transitionDuration: duration,
      isAnimating: true 
    }),
    
    enableDrift: (enabled) => set({ driftEnabled: enabled }),
  }))
);
