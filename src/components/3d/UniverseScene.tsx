'use client';

import { Suspense } from 'react';
import { CinematicCamera } from './CinematicCamera';
import { InstancedStarfield } from './InstancedStarfield';
import { FloatingParticles } from './FloatingParticles';
import { SpaceNebula } from './SpaceNebula';
import { CosmicDust } from './CosmicDust';
import { SpaceLighting } from './SpaceLighting';
import { CinematicPostProcessing } from './CinematicPostProcessing';
import { DebugOverlay } from './DebugOverlay';
import { OrbitalSystem } from './OrbitalSystem';
import { ProceduralGalaxy } from './ProceduralGalaxy';
import { mockUniverseData } from '@/core/mockData';
import { useAdaptivePerformance } from '@/lib/hooks/useAdaptivePerformance';
import { ShowcaseManager } from './ShowcaseManager';
import { GalacticBand } from './GalacticBand';

export function UniverseScene() {
  useAdaptivePerformance();
  
  return (
    <>
      <color attach="background" args={['#000000']} />
      <CinematicCamera />
      <SpaceLighting />
      
      <Suspense fallback={null}>
        <ShowcaseManager />
        
        {/* Cinematic Background Band */}
        <GalacticBand />

        <InstancedStarfield />
        <CosmicDust />
        
        <SpaceNebula 
          position={[-30, 20, -80]} 
          rotation={[0.2, 0.4, 0]} 
          scale={[150, 150, 1]} 
          color1="#050510" 
          color2="#0a0a20" 
          opacity={0.12}
        />
        <SpaceNebula 
          position={[50, -30, -120]} 
          rotation={[-0.1, -0.3, 0.5]} 
          scale={[200, 200, 1]} 
          color1="#080815" 
          color2="#0c0c25" 
          opacity={0.08}
        />
        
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
