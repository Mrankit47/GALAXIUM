import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { useRenderStore } from '@/store/renderStore';

export function useAdaptivePerformance() {
  const frames = useRef(0);
  const lastTime = useRef(performance.now());
  const lowFpsCount = useRef(0);
  const { qualityPreset, setQualityPreset, isEmergencyMode, setEmergencyMode } = useRenderStore();

  useFrame(() => {
    frames.current++;
    const now = performance.now();
    const elapsed = now - lastTime.current;
    
    // Check every 2 seconds
    if (elapsed >= 2000) {
      const fps = (frames.current * 1000) / elapsed;
      
      // Auto downgrade if struggling significantly (with hysteresis)
      if (fps < 25 && qualityPreset !== 'low') {
        lowFpsCount.current++;
        if (lowFpsCount.current >= 2) {
          if (qualityPreset === 'ultra') setQualityPreset('high');
          else if (qualityPreset === 'high') setQualityPreset('medium');
          else if (qualityPreset === 'medium') setQualityPreset('low');
          lowFpsCount.current = 0;
        }
      } else if (fps >= 45) {
        lowFpsCount.current = 0;
      }

      // Emergency Post-Processing Disable
      if (fps < 35 && !isEmergencyMode) {
        setEmergencyMode(true);
      } else if (fps > 50 && isEmergencyMode) {
        setEmergencyMode(false);
      }

      frames.current = 0;
      lastTime.current = now;
    }
  });
}
