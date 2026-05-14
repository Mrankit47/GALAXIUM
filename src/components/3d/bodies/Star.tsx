'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BaseCelestialObject } from '@/core/types';
import { Billboard } from '@react-three/drei';
import { SolarFlares } from './SolarFlares';

interface StarProps {
  data: BaseCelestialObject;
}

/**
 * Star (Observatory Pass)
 * 
 * Re-engineered to match the "Observatory Core" reference image.
 * Features:
 * - Intense Orange-Fire Plasma Surface.
 * - Massive CME Arcs (Solar Prominences).
 * - Multi-layered energetic corona.
 * - View-independent cinematic illumination.
 */
export function Star({ data }: StarProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Group>(null);
  const flareRef = useRef<THREE.Group>(null);
  const arcRef = useRef<THREE.Group>(null);
  
  const radius = data.physical?.radius || 12;

  // Advanced Procedural Plasma Shader with Turbulence
  const plasmaMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#ff4400') },
      uSecondaryColor: { value: new THREE.Color('#ffaa00') },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vWorldPosition;
      varying vec2 vUv;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uSecondaryColor;
      varying vec3 vNormal;
      varying vec3 vWorldPosition;
      varying vec2 vUv;

      // Improved hash function for better noise
      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      // 3D Simplex-like noise
      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                       mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                       mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }

      // Fractal Brownian Motion for detailed turbulence
      float fbm(vec3 p) {
        float value = 0.0;
        float amplitude = 0.5;
        float frequency = 1.0;
        for (int i = 0; i < 5; i++) {
          value += amplitude * noise(p * frequency);
          amplitude *= 0.5;
          frequency *= 2.0;
        }
        return value;
      }

      // Voronoi-like cell pattern for granular surface
      float voronoi(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        float minDist = 1.0;
        for (int x = -1; x <= 1; x++) {
          for (int y = -1; y <= 1; y++) {
            for (int z = -1; z <= 1; z++) {
              vec3 neighbor = vec3(float(x), float(y), float(z));
              vec3 point = neighbor + hash(i + neighbor) - f;
              minDist = min(minDist, length(point));
            }
          }
        }
        return minDist;
      }

      void main() {
        // Multi-layered turbulence animation
        vec3 p = vNormal * 8.0;
        
        // Base turbulence layer
        float turbulence = fbm(p + uTime * 0.15);
        
        // Secondary high-frequency detail
        float detail = noise(p * 2.5 - uTime * 0.08) * 0.5;
        
        // Granular surface pattern
        float granular = voronoi(p * 3.0 + uTime * 0.05);
        
        // Combine layers
        float combined = turbulence + detail * 0.3 + granular * 0.15;
        combined = (combined + 1.0) * 0.5;

        // Temperature-based color gradient (cool to hot)
        vec3 coolColor = uColor;
        vec3 hotColor = vec3(1.0, 0.95, 0.3);
        vec3 whiteHot = vec3(1.0, 1.0, 0.95);
        
        vec3 surfaceColor;
        if (combined < 0.4) {
          surfaceColor = mix(coolColor, uSecondaryColor, combined / 0.4);
        } else if (combined < 0.7) {
          surfaceColor = mix(uSecondaryColor, hotColor, (combined - 0.4) / 0.3);
        } else {
          surfaceColor = mix(hotColor, whiteHot, (combined - 0.7) / 0.3);
        }

        // Intense limb darkening for 3D sphere appearance
        vec3 viewDir = normalize(cameraPosition - vWorldPosition);
        float limb = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.0);
        
        // Add subtle pulsing effect
        float pulse = 0.95 + 0.05 * sin(uTime * 2.0);
        
        // Final color with limb darkening and pulsing
        vec3 finalColor = surfaceColor * (1.3 - limb * 0.7) * pulse;
        
        // HDR intensity boost
        finalColor = pow(finalColor, vec3(0.9));
        
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `
  }), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    plasmaMaterial.uniforms.uTime.value = t;
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.02;
    if (coronaRef.current) {
      coronaRef.current.rotation.z += delta * 0.08;
    }
    if (arcRef.current) {
      arcRef.current.rotation.y += delta * 0.1;
      arcRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group>
      <pointLight intensity={15} distance={1000000} decay={2} color="#fff4e0" castShadow />
      
      {/* Lava Core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[radius, 128, 128]} />
        <primitive object={plasmaMaterial} attach="material" />
      </mesh>

      {/* Volumetric Multi-layered Corona */}
      <group ref={coronaRef}>
        {[1.02, 1.05, 1.1, 1.2, 1.35, 1.6].map((scale, i) => (
          <mesh key={i} scale={scale}>
             <sphereGeometry args={[radius, 64, 64]} />
             <meshBasicMaterial 
               color={i < 2 ? "#ff8800" : (i < 4 ? "#ff4400" : "#ff2200")} 
               transparent 
               opacity={0.15 / (i * 0.5 + 0.5)} 
               side={THREE.BackSide} 
               blending={THREE.AdditiveBlending}
               depthWrite={false}
             />
          </mesh>
        ))}
      </group>

      {/* Dynamic Solar Prominences (CME Arcs) */}
      <group ref={arcRef}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            <torusGeometry args={[radius * (1.05 + Math.random() * 0.1), radius * (0.02 + Math.random() * 0.03), 16, 100, Math.PI * (0.1 + Math.random() * 0.2)]} />
            <meshBasicMaterial 
              color={Math.random() > 0.5 ? "#ff6600" : "#ff4400"} 
              transparent 
              opacity={0.15 + Math.random() * 0.15} 
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Dynamic Solar Flares */}
      <SolarFlares radius={radius} />

      {/* Volumetric Heat Haze */}
      <Billboard>
        <mesh scale={radius * 18}>
          <planeGeometry />
          <meshBasicMaterial 
            color="#ff4400" 
            transparent 
            opacity={0.04} 
            blending={THREE.AdditiveBlending} 
            depthWrite={false}
          />
        </mesh>
      </Billboard>
    </group>
  );
}
