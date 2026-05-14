'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PulsarProps {
  position?: [number, number, number];
  scale?: number;
  color?: string;
}

/**
 * Pulsar Component
 * 
 * High-intensity deep-space anomaly.
 * Features:
 * - Highly compressed core (Neutron Star)
 * - Relativistic Jets (Volumetric beams)
 * - Rapid rotation and periodic light pulsing
 */
export function Pulsar({ 
  position = [0, 0, 0], 
  scale = 1, 
  color = '#4cc9f0' 
}: PulsarProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const beamsRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    if (coreRef.current) {
      coreRef.current.rotation.y += 0.5; // Rapid spin
    }
    
    if (beamsRef.current) {
      beamsRef.current.rotation.y += 0.5;
      // Wobble (Precession)
      beamsRef.current.rotation.z = Math.sin(t * 2) * 0.1;
    }

    if (glowRef.current) {
      // Periodic pulse
      glowRef.current.intensity = 5 + Math.sin(t * 10) * 2;
    }
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Neutron Star Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Atmospheric Glow */}
      <pointLight ref={glowRef} color={color} distance={20} intensity={5} />
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>

      {/* Relativistic Jets */}
      <group ref={beamsRef}>
        {/* Upper Jet */}
        <mesh position={[0, 5, 0]}>
          <cylinderGeometry args={[0.01, 0.4, 10, 16, 1, true]} />
          <meshBasicMaterial 
            color={color} 
            transparent 
            opacity={0.6} 
            blending={THREE.AdditiveBlending} 
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Lower Jet */}
        <mesh position={[0, -5, 0]}>
          <cylinderGeometry args={[0.4, 0.01, 10, 16, 1, true]} />
          <meshBasicMaterial 
            color={color} 
            transparent 
            opacity={0.6} 
            blending={THREE.AdditiveBlending} 
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
