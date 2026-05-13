'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRenderStore } from '@/store/renderStore';
import { useScrollStore } from '@/store/scrollStore';
import { seededRandomInRange, seededRandomOnSphere } from '@/core/math/prng';

export function InstancedStarfield() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { starCount, qualityPreset } = useRenderStore();
  
  // Throttle instances based on tier
  const activeCount = qualityPreset === 'low' ? Math.floor(starCount * 0.5) : starCount;

  const { dummy, colors, scales, positions, layers, quaternions } = useMemo(() => {
    const dummy = new THREE.Object3D();
    const positions = new Float32Array(activeCount * 3);
    const colors = new Float32Array(activeCount * 3);
    const scales = new Float32Array(activeCount);
    const layers = new Float32Array(activeCount); // 0: bg, 1: mg, 2: fg
    const quaternions = new Float32Array(activeCount * 4);
    
    const color = new THREE.Color();

    for (let i = 0; i < activeCount; i++) {
      // Stratified distance
      const layer = Math.random();
      let radius;
      if (layer > 0.8) {
        radius = seededRandomInRange(800, 1500); // BG
        layers[i] = 0;
      } else if (layer > 0.3) {
        radius = seededRandomInRange(400, 800); // MG
        layers[i] = 1;
      } else {
        radius = seededRandomInRange(100, 400); // FG
        layers[i] = 2;
      }

      const [x, y, z] = seededRandomOnSphere(radius);
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color variation based on layer (Redshift/Atmospheric fade)
      const type = Math.random();
      if (layers[i] === 0) {
        color.setHSL(0.7, 0.5, seededRandomInRange(0.2, 0.4)); // Deep purples/blues
      } else if (type > 0.9) {
        color.setHSL(0.6, 0.8, seededRandomInRange(0.8, 1.0)); // Bright Blue
      } else if (type > 0.7) {
        color.setHSL(0.1, 0.8, seededRandomInRange(0.8, 1.0)); // Yellow/Orange
      } else {
        color.setHSL(0.0, 0.0, seededRandomInRange(0.5, 1.0)); // White
      }
      
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Size distribution
      scales[i] = Math.pow(Math.random(), 4) * (layers[i] === 2 ? 3.0 : 1.5) + 0.1;

      // Pre-calculate LookAt quaternion for radial warp
      dummy.position.set(x, y, z);
      dummy.lookAt(0, 0, 0);
      quaternions[i * 4] = dummy.quaternion.x;
      quaternions[i * 4 + 1] = dummy.quaternion.y;
      quaternions[i * 4 + 2] = dummy.quaternion.z;
      quaternions[i * 4 + 3] = dummy.quaternion.w;
    }

    return { dummy, positions, colors, scales, layers, quaternions };
  }, [activeCount]);

  // Initial matrix update
  useMemo(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < activeCount; i++) {
      dummy.position.set(positions[i*3], positions[i*3+1], positions[i*3+2]);
      dummy.scale.setScalar(scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy, positions, scales, activeCount]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    const velocity = useScrollStore.getState().velocity;
    const absVel = Math.abs(velocity);

    // Subtle overall rotation + parallax
    meshRef.current.rotation.y -= delta * 0.005;
    meshRef.current.rotation.z -= delta * 0.002;

    // Star Streaking / Warp Effect based on velocity
    if (absVel > 0.01) {
      for (let i = 0; i < activeCount; i++) {
        dummy.position.set(positions[i*3], positions[i*3+1], positions[i*3+2]);
        
        // Elongate stars along Z axis if moving fast (simulated warp)
        const stretch = 1.0 + (layers[i] === 2 ? absVel * 20 : absVel * 5);
        dummy.scale.set(scales[i], scales[i], scales[i] * stretch);
        
        // Orient stretch towards center using pre-calculated quaternion
        dummy.quaternion.set(
          quaternions[i * 4],
          quaternions[i * 4 + 1],
          quaternions[i * 4 + 2],
          quaternions[i * 4 + 3]
        );
        
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    } else if (meshRef.current.instanceMatrix.needsUpdate) {
      // Reset scales when stopped
       for (let i = 0; i < activeCount; i++) {
        dummy.position.set(positions[i*3], positions[i*3+1], positions[i*3+2]);
        dummy.scale.setScalar(scales[i]);
        dummy.rotation.set(0,0,0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, activeCount]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial vertexColors toneMapped={false} />
      <instancedBufferAttribute attach="geometry-attributes-color" args={[colors, 3]} />
    </instancedMesh>
  );
}
