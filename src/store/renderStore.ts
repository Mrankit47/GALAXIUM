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
      const isTablet = /iPad|Android(?!.*Mobile)|Tablet/i.test(navigator.userAgent);
      
      // Check device memory if available (Chrome only)
      const deviceMemory = (navigator as any).deviceMemory || 4;
      const isLowMemory = deviceMemory <= 4;

      let preset: QualityPreset = 'high';
      
      if (isMobile && !isTablet) {
        // Mobile phones - conservative settings
        preset = isLowMemory ? 'low' : 'medium';
      } else if (isTablet) {
        // Tablets - medium settings
        preset = 'medium';
      } else if (isLowEnd || isLowMemory) {
        // Low-end desktop
        preset = 'medium';
      } else {
        // Desktop - high settings
        preset = 'high';
      }

      console.log(`[RenderStore] Auto-detected: ${isMobile ? 'Mobile' : 'Desktop'} | Memory: ${deviceMemory}GB | Cores: ${(navigator as any).hardwareConcurrency || 'N/A'} | Preset: ${preset}`);
      set({ ...RENDER_CONSTANTS.PRESETS[preset], qualityPreset: preset });
    },
  }))
);
