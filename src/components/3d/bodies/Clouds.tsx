'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CloudsProps {
  radius: number;
  speed: number;
  opacity?: number;
  color?: string;
  isGasGiant?: boolean;
}

/**
 * Clouds Component
 * 
 * Provides an additional animated layer above planetary surfaces.
 * Features:
 * - Independent rotation speed
 * - Additive blending for atmospheric depth
 * - Gas giant specific scaling
 */
export function Clouds({ radius, speed, opacity = 0.3, color = '#ffffff', isGasGiant = false }: CloudsProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Slight scale offset to avoid Z-fighting
  const cloudScale = isGasGiant ? 1.01 : 1.025;

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * speed;
      
      // Subtle axial wobble for more organic movement
      meshRef.current.rotation.x += Math.sin(state.clock.elapsedTime * 0.1) * 0.0001;
    }
  });

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  }), [color, opacity]);

  return (
    <mesh ref={meshRef} scale={cloudScale}>
      <sphereGeometry args={[radius, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
