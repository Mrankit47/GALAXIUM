import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { RenderState, QualityPreset } from '@/core/types';
import { RENDER_CONSTANTS } from '@/core/constants';

export interface RenderActions {
  setQualityPreset: (preset: QualityPreset) => void;
  autoDetectQuality: () => void;
  setEmergencyMode: (isEmergency: boolean) => void;
}

export const useRenderStore = create<RenderState & RenderActions>()(
  subscribeWithSelector((set) => ({
    ...RENDER_CONSTANTS.PRESETS.high, // Default to high
    qualityPreset: 'high',
    isEmergencyMode: false,

    setQualityPreset: (preset) => {
      set({ ...RENDER_CONSTANTS.PRESETS[preset], qualityPreset: preset });
    },

    setEmergencyMode: (isEmergency) => set({ isEmergencyMode: isEmergency }),

    autoDetectQuality: () => {
      if (typeof navigator === 'undefined') return;

      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const isLowEnd = 'hardwareConcurrency' in navigator && (navigator as any).hardwareConcurrency <= 4;
      
      let preset: QualityPreset = 'high';
      if (isMobile) preset = 'low';
      else if (isLowEnd) preset = 'medium';

      console.log(`[RenderStore] Auto-detected hardware: ${isMobile ? 'Mobile' : 'Desktop'} (${preset} preset)`);
      set({ ...RENDER_CONSTANTS.PRESETS[preset], qualityPreset: preset });
    },
  }))
);
