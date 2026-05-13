'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BaseCelestialObject } from '@/core/types';
import { Billboard } from '@react-three/drei';

interface StarProps {
  data: BaseCelestialObject;
}

export function Star({ data }: StarProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const flareRef = useRef<THREE.Group>(null);
  
  const radius = data.physical?.radius || 1;

  // Star core material (emissive)
  const coreMaterial = useMemo(() => new THREE.MeshBasicMaterial({ 
    color: '#fff5e6', 
  }), []);

  // Main Corona Material
  const coronaMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#ffaa44',
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
  }), []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (data.physical?.rotationSpeed || 0.05);
    }
    
    if (flareRef.current) {
      // Subtle pulse
      flareRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.02);
    }
  });

  return (
    <group>
      <pointLight 
        intensity={2.5} 
        distance={2000} 
        decay={2} 
        color="#fff0dd" 
        castShadow 
      />
      
      <ambientLight intensity={0.08} color="#445566" />
      
      {/* Star Mesh */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[radius, 64, 64]} />
        <primitive object={coreMaterial} attach="material" />
      </mesh>

      {/* Volumetric Glow (Billboard) */}
      <Billboard>
        <mesh scale={radius * 2.5}>
          <planeGeometry />
          <meshBasicMaterial 
            color="#ff8800" 
            transparent 
            opacity={0.15} 
            blending={THREE.AdditiveBlending} 
            depthWrite={false}
          />
        </mesh>
      </Billboard>

      {/* Procedural Flare Spikes */}
      <group ref={flareRef}>
        {[0, 1, 2].map((i) => (
          <Billboard key={i}>
            <mesh rotation={[0, 0, (i * Math.PI) / 3]} scale={[radius * 8, radius * 0.05, 1]}>
              <planeGeometry />
              <meshBasicMaterial 
                color="#ffffff" 
                transparent 
                opacity={0.1} 
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          </Billboard>
        ))}
      </group>

      {/* Corona Mesh */}
      <mesh scale={1.1}>
        <sphereGeometry args={[radius, 64, 64]} />
        <primitive object={coronaMaterial} attach="material" />
      </mesh>
    </group>
  );
}
