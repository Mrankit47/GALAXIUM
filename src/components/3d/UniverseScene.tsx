'use client';

import { Suspense } from 'react';
import { CinematicCamera } from './CinematicCamera';
import { InstancedStarfield } from './InstancedStarfield';
import { FloatingParticles } from './FloatingParticles';
import { UniverseBubble } from './UniverseBubble';
import { CosmicDust } from './CosmicDust';
import { SpaceLighting } from './SpaceLighting';
import { CinematicPostProcessing } from './CinematicPostProcessing';
import { DebugOverlay } from './DebugOverlay';
import { OrbitalSystem } from './OrbitalSystem';
import { useAdaptivePerformance } from '@/lib/hooks/useAdaptivePerformance';
import { ShowcaseManager } from './ShowcaseManager';

export function UniverseScene() {
  useAdaptivePerformance();
  
  return (
    <>
      <color attach="background" args={['#000000']} />
      <CinematicCamera />
      <SpaceLighting />
      
      <Suspense fallback={null}>
        <ShowcaseManager />
        
        <UniverseBubble />
        <InstancedStarfield />
        <CosmicDust />
        
        {/* Midground Layer */}
        <FloatingParticles />
        
        {/* Foreground Layer / Interactive Entities */}
        <OrbitalSystem parentId="universe" />
        
        {/* Post-Processing */}
        <CinematicPostProcessing />
      </Suspense>

      <DebugOverlay />
    </>
  );
}
