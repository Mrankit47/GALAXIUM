'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Billboard } from '@react-three/drei';

interface SolarFlaresProps {
  radius: number;
}

/**
 * SolarFlares
 * 
 * Dynamic solar flare system that erupts and decays over time.
 * Creates the violent, energetic appearance of the Sun's surface.
 */
export function SolarFlares({ radius }: SolarFlaresProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create flare data with random properties
  const flares = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      angle: (i / 12) * Math.PI * 2,
      length: radius * (15 + Math.random() * 25),
      width: radius * (0.01 + Math.random() * 0.02),
      speed: 0.5 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      intensity: 0.5 + Math.random() * 0.5,
    }));
  }, [radius]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.001;
    }
  });

  return (
    <group ref={groupRef}>
      {flares.map((flare) => (
        <SolarFlare 
          key={flare.id}
          radius={radius}
          angle={flare.angle}
          length={flare.length}
          width={flare.width}
          speed={flare.speed}
          phase={flare.phase}
          intensity={flare.intensity}
        />
      ))}
    </group>
  );
}

interface SolarFlareProps {
  radius: number;
  angle: number;
  length: number;
  width: number;
  speed: number;
  phase: number;
  intensity: number;
}

function SolarFlare({ radius, angle, length, width, speed, phase, intensity }: SolarFlareProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    if (meshRef.current) {
      // Pulsing intensity
      const pulse = Math.sin(t * speed + phase) * 0.5 + 0.5;
      const material = meshRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.03 + pulse * intensity * 0.05;
      
      // Subtle length variation
      meshRef.current.scale.y = 1 + pulse * 0.2;
    }
  });

  return (
    <Billboard position={[
      Math.cos(angle) * radius * 1.1,
      Math.sin(angle) * radius * 1.1,
      0
    ]} rotation={[0, 0, angle]}>
      <mesh ref={meshRef} scale={[length, width, 1]}>
        <planeGeometry />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.05} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </Billboard>
  );
}
