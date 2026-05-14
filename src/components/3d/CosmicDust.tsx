'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { cosmicDustVertexShader, cosmicDustFragmentShader } from '@/lib/shaders/cosmicDust.glsl';
import { useScrollStore } from '@/store/scrollStore';

export function CosmicDust() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color('#030308') },
    uOpacity: { value: 0.08 },
  }), []);

  const velocity = useScrollStore((state) => state.velocity);

  useFrame((_, delta) => {
    if (materialRef.current) {
      // Cosmic dust moves faster when scrolling
      materialRef.current.uniforms.uTime.value += delta * (1.0 + Math.abs(velocity) * 20.0);
    }
  });

  return (
    <mesh position={[0, 0, -50]} scale={[200, 200, 1]}>
      <planeGeometry args={[1, 1, 16, 16]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={cosmicDustVertexShader}
        fragmentShader={cosmicDustFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
