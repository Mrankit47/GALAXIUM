'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * GalacticBand
 * 
 * Creates a high-density, volumetric-looking Milky Way band.
 * Uses 200k+ tiny points with a custom shader to mimic the reference image.
 */
export function GalacticBand() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const count = 250000;

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Create a thick, arched band across space
      const radius = 1500000;
      const angle = (Math.random() - 0.5) * Math.PI * 0.8;
      const thickness = (Math.random() - 0.5) * 400000;
      const height = (Math.random() - 0.5) * 150000;
      
      // Arched path logic
      pos[i3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 100000;
      pos[i3 + 1] = Math.sin(angle) * 200000 + height + 300000; // Arched upward
      pos[i3 + 2] = Math.sin(angle) * radius + thickness - 800000;

      // Color logic: Warm core vs cool edges
      const distFromCenter = Math.abs(angle);
      if (distFromCenter < 0.2) {
        color.set('#ffe0b2'); // Warm center
      } else if (distFromCenter < 0.6) {
        color.set('#f8f7ff'); // White stars
      } else {
        color.set('#cad7ff'); // Cool distant stars
      }

      // Add "Dust Cloud" darkening
      const isDust = Math.random() > 0.85;
      const brightness = isDust ? 0.05 : (0.2 + Math.random() * 0.8);
      
      col[i3] = color.r * brightness;
      col[i3 + 1] = color.g * brightness;
      col[i3 + 2] = color.b * brightness;

      sz[i] = Math.random() * 2.0 + 0.5;
    }

    return { positions: pos, colors: col, sizes: sz };
  }, []);

  const starMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (400.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float strength = exp(-d * 8.0);
        gl_FragColor = vec4(vColor, strength);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.00002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} args={[sizes, 1]} />
      </bufferGeometry>
      <primitive object={starMaterial} attach="material" />
    </points>
  );
}
