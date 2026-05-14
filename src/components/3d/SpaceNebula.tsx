'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { nebulaVertexShader, nebulaFragmentShader } from '@/lib/shaders/nebula.glsl';
import { useScrollStore } from '@/store/scrollStore';

interface SpaceNebulaProps {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color1?: string;
  color2?: string;
  opacity?: number;
}

export function SpaceNebula({ 
  position, 
  rotation, 
  scale, 
  color1 = '#0a0a1a', 
  color2 = '#0f0f2a', 
  opacity = 0.15 
}: SpaceNebulaProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color(color1) },
    uColor2: { value: new THREE.Color(color2) },
    uOpacity: { value: opacity },
  }), [color1, color2, opacity]);

  const velocity = useScrollStore((state) => state.velocity);

  useFrame((_, delta) => {
    if (materialRef.current) {
      // Nebula animates slightly faster during travel
      materialRef.current.uniforms.uTime.value += delta * (1.0 + Math.abs(velocity) * 5.0);
    }
  });

  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={nebulaVertexShader}
        fragmentShader={nebulaFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
