'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useUniverseStore } from '@/store/universeStore';
import type { BaseCelestialObject } from '@/core/types';
import { useAudioEngine } from '@/lib/audio/useAudioEngine';
import { Planet } from '../bodies/Planet';
import { Star } from '../bodies/Star';
import { BlackHole } from '../bodies/BlackHole';
import { Pulsar } from '../bodies/Pulsar';
import { ProceduralGalaxy } from '../ProceduralGalaxy';

interface CelestialBodyProps {
  data: BaseCelestialObject;
  children?: React.ReactNode;
}

export function CelestialBody({ data, children }: CelestialBodyProps) {
  const [hovered, setHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { camera } = useThree();
  
  // Since CelestialBody can be animated by its parent OrbitalSystem,
  // we check distance relative to its world position dynamically.
  const dummyWorldPos = useMemo(() => new THREE.Vector3(), []);
  const groupRef = useRef<THREE.Group>(null);

  const setCurrentFocus = useUniverseStore((state) => state.setCurrentFocus);
  const { playSound } = useAudioEngine();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.getWorldPosition(dummyWorldPos);
      const distSq = camera.position.distanceToSquared(dummyWorldPos);
      const shouldBeVisible = distSq < 1000000000000; // 1 trillion (dist 1M) for deep space
      if (shouldBeVisible !== isVisible) {
        setIsVisible(shouldBeVisible);
      }
    }
  });

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: any) => {
    e.stopPropagation();
    setCurrentFocus(data);
    playSound('select', 'ui');
  };

  if (data.type === 'StarSystem') {
    return <>{children}</>;
  }

  const isStar = data.physical?.planetClass === 'star';
  const renderBody = () => {
    switch (data.type) {
      case 'Galaxy':
        const gType = data.metadata?.type?.toString().toLowerCase();
        const galaxyType = gType?.includes('barred') ? 'barred' : (gType?.includes('spiral') ? 'spiral' : 'elliptical');
        return <ProceduralGalaxy scale={[data.scale, data.scale, data.scale]} seed={data.name.length * 10} galaxyType={galaxyType as any} />;
      case 'Star':
        return <Star data={data} />;
      case 'BlackHole':
        return <BlackHole scale={5} />;
      case 'Pulsar':
        return <Pulsar scale={2} />;
      case 'Planet':
        return <Planet data={data} hovered={hovered} />;
      case 'Moon':
        return <Planet data={data} hovered={hovered} />;
      default:
        return <Planet data={data} hovered={hovered} />;
    }
  };

  const labelOffset = (data.physical?.radius || 1) * 1.5;

  return (
    <group ref={groupRef} position={data.position} visible={isVisible}>
      <group scale={data.scale}>
        <group
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          {renderBody()}
        </group>

        {/* Cinematic Observatory Label */}
        {isVisible && data.type !== 'Moon' && (
          <Html 
            position={[0, labelOffset, 0]} 
            center 
            distanceFactor={15} 
            className="pointer-events-none select-none transition-all duration-700"
            style={{ 
              opacity: hovered ? 1 : 0.6,
              transform: `scale(${hovered ? 1.1 : 1})`
            }}
          >
            <div className="flex flex-col items-center group">
              <div className="text-[10px] font-mono tracking-[0.4em] text-white/80 uppercase whitespace-nowrap px-4 py-1.5 border-t border-white/20 backdrop-blur-sm">
                {data.name}
              </div>
              <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent" />
            </div>
          </Html>
        )}
      </group>
      {children}
    </group>
  );
}

