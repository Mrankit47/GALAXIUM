'use client';

import { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import * as THREE from 'three';
import { UniverseScene } from '@/components/3d/UniverseScene';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { HUDOverlay } from '@/components/ui/HUDOverlay';
import { EntryAnimation } from '@/components/ui/EntryAnimation';
import { useRenderStore } from '@/store/renderStore';

export default function Page() {
  const qualityPreset = useRenderStore(state => state.qualityPreset);

  useEffect(() => {
    // Suppress deprecated THREE.Clock warning coming from upstream R3F
    const originalConsoleWarn = console.warn;
    console.warn = (...args) => {
      if (args[0] && typeof args[0] === 'string' && args[0].includes('THREE.Clock: This module has been deprecated')) {
        return;
      }
      originalConsoleWarn(...args);
    };
    return () => {
      console.warn = originalConsoleWarn;
    };
  }, []);

  const maxDpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.5) : 1.5;

  return (
    <main className="fixed inset-0 w-full h-[100dvh] overflow-hidden bg-space-black">
      {/* 2D Cinematic Overlays */}
      <LoadingScreen />
      <HUDOverlay />

      {/* 3D Scene Wrapper with Entry Transition */}
      <EntryAnimation>
        <Canvas
          gl={{ 
            antialias: false, // Rely on post-processing
            toneMapping: THREE.ACESFilmicToneMapping, 
            toneMappingExposure: 0.5,
            powerPreference: "high-performance",
            logarithmicDepthBuffer: true // Crucial for cosmic scale
          }}
          camera={{ position: [0, 0, 20], fov: 60, near: 0.1, far: 2000000 }}
          dpr={qualityPreset === 'low' ? 1 : (qualityPreset === 'medium' ? 1.25 : [1, maxDpr])}
        >
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          
          <UniverseScene />
        </Canvas>
      </EntryAnimation>
    </main>
  );
}
