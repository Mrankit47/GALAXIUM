import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { useRenderStore } from '@/store/renderStore';

export function useAdaptivePerformance() {
  const frames = useRef(0);
  const lastTime = useRef(performance.now());
  const { qualityPreset, setQualityPreset, isEmergencyMode, setEmergencyMode } = useRenderStore();

  useFrame(() => {
    frames.current++;
    const now = performance.now();
    const elapsed = now - lastTime.current;
    
    // Check every 2 seconds
    if (elapsed >= 2000) {
      const fps = (frames.current * 1000) / elapsed;
      
      // Auto downgrade if struggling significantly
      if (fps < 30 && qualityPreset !== 'low') {
        if (qualityPreset === 'ultra') setQualityPreset('high');
        else if (qualityPreset === 'high') setQualityPreset('medium');
        else if (qualityPreset === 'medium') setQualityPreset('low');
      }

      // Emergency Post-Processing Disable
      if (fps < 40 && !isEmergencyMode) {
        setEmergencyMode(true);
      } else if (fps > 55 && isEmergencyMode) {
        setEmergencyMode(false);
      }

      frames.current = 0;
      lastTime.current = now;
    }
  });
}
