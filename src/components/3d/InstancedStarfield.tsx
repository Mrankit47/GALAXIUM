'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRenderStore } from '@/store/renderStore';
import { useScrollStore } from '@/store/scrollStore';
import { seededRandomOnSphere } from '@/core/math/prng';

/**
 * InstancedStarfield (Galactic Rebirth Pass)
 * 
 * Rebuilt for astronomical immersion.
 * Features:
 * - Galactic Concentration: Stars cluster along a tight galactic plane (Milky Way).
 * - Massive Density: 160,000+ tiny points on high/ultra settings.
 * - Spectral Realism: OBAFGKM color distribution.
 * - Twinkle Logic: Subtile scientific flickering.
 * - HDR Hierarchy: Brightness mapping based on distance and type.
 */
export function InstancedStarfield() {
  const pointsRef = useRef<THREE.Points>(null);
  const { starCount, qualityPreset } = useRenderStore();
  
  const activeCount = qualityPreset === 'ultra' ? 160000 : (qualityPreset === 'high' ? 100000 : 50000);

  // High-Fidelity Star Shader
  const starMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      uniform float uTime;

      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        
        // Subtle spectral twinkling
        float twinkle = 0.9 + 0.1 * sin(uTime * 1.8 + position.x * 0.05 + position.y * 0.05);
        
        // Perspective scaling with sharp clamping
        float pSize = size * twinkle * (350.0 / -mvPosition.z);
        gl_PointSize = clamp(pSize, 1.0, 3.2);
        
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        
        // Sharp Gaussian falloff for star points
        float strength = exp(-d * 7.0);
        gl_FragColor = vec4(vColor, strength);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(activeCount * 3);
    const col = new Float32Array(activeCount * 3);
    const siz = new Float32Array(activeCount);
    
    const color = new THREE.Color();

    for (let i = 0; i < activeCount; i++) {
      // Cosmic depth distribution (Logarithmic)
      const radius = Math.pow(Math.random(), 0.5) * 1800000 + 1000;
      
      // Galactic Plane Concentration (The Milky Way Band)
      const isGalactic = Math.random() > 0.3; // 70% concentration
      let x, y, z;

      if (isGalactic) {
        // Tight disk distribution
        const theta = Math.random() * Math.PI * 2;
        const phi = (Math.random() - 0.5) * (Math.random() * 0.1 + 0.02); // Tighter galactic band
        x = radius * Math.cos(theta) * Math.cos(phi);
        y = radius * Math.sin(phi);
        z = radius * Math.sin(theta) * Math.cos(phi);
      } else {
        // Uniform spherical shell background
        [x, y, z] = seededRandomOnSphere(radius);
      }
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Realistic Spectral Distribution
      const spectral = Math.random();
      if (spectral > 0.98) color.set('#9bb0ff'); // O - Blue
      else if (spectral > 0.92) color.set('#cad7ff'); // B - Blue White
      else if (spectral > 0.78) color.set('#f8f7ff'); // A - White
      else if (spectral > 0.55) color.set('#fff4ea'); // F - Yellow White
      else if (spectral > 0.30) color.set('#fff2a1'); // G - Yellow
      else color.set('#ffcc6f'); // K/M - Orange/Red
      
      // HDR Distance Dimming
      const distanceDim = 1.0 / Math.pow(radius / 500000.0, 0.45);
      
      col[i * 3] = color.r * distanceDim;
      col[i * 3 + 1] = color.g * distanceDim;
      col[i * 3 + 2] = color.b * distanceDim;

      // Tiny points for astrophotography feel
      siz[i] = Math.random() * 1.8 + 0.4;
    }

    return { positions: pos, colors: col, sizes: siz };
  }, [activeCount]);

  useFrame((state) => {
    if (pointsRef.current) {
      starMaterial.uniforms.uTime.value = state.clock.elapsedTime;
      // Drift the galaxy slowly
      pointsRef.current.rotation.y += 0.00004;
      pointsRef.current.rotation.z += 0.00001;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          count={activeCount} 
          array={positions} 
          itemSize={3} 
          args={[positions, 3]}
        />
        <bufferAttribute 
          attach="attributes-color" 
          count={activeCount} 
          array={colors} 
          itemSize={3} 
          args={[colors, 3]}
        />
        <bufferAttribute 
          attach="attributes-size" 
          count={activeCount} 
          array={sizes} 
          itemSize={1} 
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <primitive object={starMaterial} attach="material" />
    </points>
  );
}
