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
      const shouldBeVisible = distSq < 50000; // Increased threshold for star systems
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

  const isStar = data.physical?.planetClass === 'star';
  const labelOffset = (data.physical?.radius || 1) * 1.5;

  return (
    <group ref={groupRef} position={data.position} visible={isVisible}>
      <group scale={data.scale}>
        <group
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          {isStar ? (
            <Star data={data} />
          ) : (
            <Planet data={data} hovered={hovered} />
          )}
        </group>

        {/* Floating Diegetic Label */}
        {isVisible && (
          <Html position={[0, labelOffset, 0]} center zIndexRange={[100, 0]} className="pointer-events-none transition-opacity duration-500 ease-out" style={{ opacity: hovered ? 1 : 0.4 }}>
            <div className="flex flex-col items-center">
              <div className="text-[10px] font-mono tracking-[0.2em] text-plasma-cyan uppercase whitespace-nowrap bg-black/60 px-3 py-1 rounded backdrop-blur-md border border-plasma-cyan/30 shadow-[0_0_10px_rgba(76,201,240,0.2)]">
                {data.name}
              </div>
              <div className="w-[1px] h-6 bg-gradient-to-b from-plasma-cyan/50 to-transparent mt-1" />
            </div>
          </Html>
        )}
      </group>
      {children}
    </group>
  );
}
