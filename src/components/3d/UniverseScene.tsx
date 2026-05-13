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

export function UniverseScene() {
  useAdaptivePerformance();
  
  return (
    <>
      <fogExp2 attach="fog" args={['#030712', 0.002]} />
      <CinematicCamera />
      <SpaceLighting />
      
      <Suspense fallback={null}>
        {/* Background Layer */}
        <ProceduralGalaxy position={[0, -10, -100]} rotation={[0.2, 0, 0]} seed={1337} />
        
        {/* Distant Atmospheric Galaxies */}
        <ProceduralGalaxy position={[-200, 50, -300]} rotation={[-0.2, 0.5, 0.1]} scale={[0.4, 0.4, 0.4]} seed={42} />
        <ProceduralGalaxy position={[150, -80, -400]} rotation={[0.5, -0.3, 0]} scale={[0.6, 0.6, 0.6]} seed={99} />

        <InstancedStarfield />
        <CosmicDust />
        
        <SpaceNebula 
          position={[-30, 20, -80]} 
          rotation={[0.2, 0.4, 0]} 
          scale={[150, 150, 1]} 
          color1="#3a0ca3" 
          color2="#4cc9f0" 
        />
        <SpaceNebula 
          position={[50, -30, -120]} 
          rotation={[-0.1, -0.3, 0.5]} 
          scale={[200, 200, 1]} 
          color1="#f72585" 
          color2="#7209b7" 
          opacity={0.3}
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
