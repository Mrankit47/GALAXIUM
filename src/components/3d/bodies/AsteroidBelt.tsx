'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AsteroidBeltProps {
  count?: number;
  radius?: number;
  width?: number;
  speed?: number;
}

/**
 * AsteroidBelt Component
 * 
 * High-performance GPU-instanced asteroid system.
 * Simulates deep-space debris fields with randomized orbits.
 */
export function AsteroidBelt({ 
  count = 1000, 
  radius = 110, 
  width = 15, 
  speed = 0.01 
}: AsteroidBeltProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Pre-calculate randomized orbits
  const asteroids = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      angle: Math.random() * Math.PI * 2,
      r_offset: (Math.random() - 0.5) * width,
      y_offset: (Math.random() - 0.5) * (width * 0.3),
      scale: 0.05 + Math.random() * 0.2,
      rotSpeed: (Math.random() - 0.5) * 0.5,
      initRot: new THREE.Euler(Math.random(), Math.random(), Math.random())
    }));
  }, [count, width]);

  useFrame((state) => {
    if (!meshRef.current) return;

    asteroids.forEach((ast, i) => {
      // Orbital calculation
      const currentAngle = ast.angle + state.clock.elapsedTime * speed;
      const x = Math.cos(currentAngle) * (radius + ast.r_offset);
      const z = Math.sin(currentAngle) * (radius + ast.r_offset);
      
      dummy.position.set(x, ast.y_offset, z);
      
      // Self-rotation
      dummy.rotation.set(
        ast.initRot.x + state.clock.elapsedTime * ast.rotSpeed,
        ast.initRot.y,
        ast.initRot.z
      );
      
      dummy.scale.setScalar(ast.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined as any, undefined as any, count]} castShadow receiveShadow>
      {/* Low-poly geometry for high instance counts */}
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#666666" roughness={1.0} />
    </instancedMesh>
  );
}
