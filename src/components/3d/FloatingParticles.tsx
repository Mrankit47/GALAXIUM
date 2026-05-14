'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRenderStore } from '@/store/renderStore';
import { randomInRange } from '@/core/utils';

export function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { particleCount } = useRenderStore();

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      // Distribute in a large cube volume
      positions[i * 3] = randomInRange(-100, 100);
      positions[i * 3 + 1] = randomInRange(-100, 100);
      positions[i * 3 + 2] = randomInRange(-100, 100);

      velocities[i * 3] = randomInRange(-0.02, 0.02);
      velocities[i * 3 + 1] = randomInRange(-0.02, 0.02);
      velocities[i * 3 + 2] = randomInRange(-0.02, 0.02);
    }
    
    return { positions, velocities };
  }, [particleCount]);

  useFrame(() => {
    if (!pointsRef.current) return;
    
    const geom = pointsRef.current.geometry;
    const posAttribute = geom.attributes.position;
    const posArray = posAttribute.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] += velocities[i * 3];
      posArray[i * 3 + 1] += velocities[i * 3 + 1];
      posArray[i * 3 + 2] += velocities[i * 3 + 2];

      // Wrap around logic to keep particles flowing
      for (let j = 0; j < 3; j++) {
        const idx = i * 3 + j;
        if (posArray[idx] > 100) posArray[idx] = -100;
        if (posArray[idx] < -100) posArray[idx] = 100;
      }
    }
    
    posAttribute.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#1a1a2e"
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
