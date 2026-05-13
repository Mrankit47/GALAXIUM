'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seededRandom, seededRandomInRange } from '@/core/math/prng';
import { useRenderStore } from '@/store/renderStore';

interface ProceduralGalaxyProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  seed?: number;
}

export function ProceduralGalaxy({
  position = [0, 0, -200],
  rotation = [Math.PI / 4, 0, 0],
  scale = [1, 1, 1],
  seed = 42
}: ProceduralGalaxyProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { qualityPreset, isEmergencyMode } = useRenderStore();

  const particleCount = useMemo(() => {
    switch(qualityPreset) {
      case 'ultra': return 50000;
      case 'high': return 30000;
      case 'medium': return 10000;
      case 'low': return 3000;
      default: return 30000;
    }
  }, [qualityPreset]);

  const { positions, colors, sizes } = useMemo(() => {
    // We re-seed the random generator locally to ensure this galaxy is exactly the same every time
    let localSeed = seed;
    const random = () => {
      let t = localSeed += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const sz = new Float32Array(particleCount);

    const arms = 3;
    const armSpin = 5; // How much the arms twist
    const coreRadius = 20;
    const maxRadius = 150;

    const coreColor = new THREE.Color('#ffcc80'); // Warm core
    const armColor = new THREE.Color('#4fc3f7'); // Blue arms
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Distribution: More points near center, fewer at edges (inverse square)
      const r = Math.pow(random(), 2) * maxRadius;
      
      // Determine which arm this point belongs to
      const armAngle = (i % arms) * ((Math.PI * 2) / arms);
      
      // Calculate angle with spiral twist based on distance
      const spiralAngle = armAngle + (r / maxRadius) * armSpin;
      
      // Add randomness/scatter to form the width of the arm
      // Scatter decreases as we get closer to the core
      const scatterSpread = Math.max(2, (r / maxRadius) * 20);
      const scatterX = (random() - 0.5) * scatterSpread;
      const scatterY = (random() - 0.5) * (scatterSpread * 0.2); // Flatter in Y
      const scatterZ = (random() - 0.5) * scatterSpread;

      pos[i3] = Math.cos(spiralAngle) * r + scatterX;
      pos[i3 + 1] = (random() - 0.5) * (coreRadius - Math.min(r, coreRadius)) + scatterY; // Bulge at core
      pos[i3 + 2] = Math.sin(spiralAngle) * r + scatterZ;

      // Color interpolation: Core vs Arms
      const lerpFactor = Math.min(1, r / (maxRadius * 0.5));
      tempColor.copy(coreColor).lerp(armColor, lerpFactor);
      
      // Add some random brightness variation
      const brightness = 0.5 + random() * 0.5;
      col[i3] = tempColor.r * brightness;
      col[i3 + 1] = tempColor.g * brightness;
      col[i3 + 2] = tempColor.b * brightness;

      // Size distribution
      sz[i] = (random() * 2 + 0.5) * (1 - lerpFactor * 0.8); // Core stars are bigger/brighter
    }

    return { positions: pos, colors: col, sizes: sz };
  }, [particleCount, seed]);

  useFrame((_, delta) => {
    if (pointsRef.current && qualityPreset !== 'low' && !isEmergencyMode) {
      pointsRef.current.rotation.y += delta * 0.02; // Very slow rotation
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          {/* Custom shader material would use sizes, but standard PointsMaterial relies on global size. 
              We'll use a basic additive material here to avoid custom shader complexity for now, 
              but we could swap to a ShaderMaterial for individual sizing. */}
        </bufferGeometry>
        <pointsMaterial 
          size={0.6} 
          vertexColors 
          transparent 
          opacity={0.8} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation={true}
        />
      </points>
    </group>
  );
}
