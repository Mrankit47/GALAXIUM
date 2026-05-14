'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * UniverseBubble
 * 
 * Enhanced cosmic shell providing volumetric depth, layered fog,
 * and the illusion of infinite deep space.
 */
export function UniverseBubble() {
  const bubbleRef = useRef<THREE.Mesh>(null);
  
  const bubbleMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#000000') }, // Pure deep black
      uEdgeColor: { value: new THREE.Color('#050810') }, // Very subtle distant tint
      uFogDensity: { value: 0.0003 },
    },
    vertexShader: `
      varying vec3 vPosition;
      varying vec3 vWorldPosition;
      varying float vDepth;
      
      void main() {
        vPosition = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vDepth = length(worldPos.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uEdgeColor;
      uniform float uFogDensity;
      
      varying vec3 vPosition;
      varying vec3 vWorldPosition;
      varying float vDepth;
      
      // Simple noise for subtle variation
      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      
      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                       mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                       mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      
      void main() {
        // Distance-based depth
        float normalizedDepth = vDepth / 1000000.0;
        
        // Subtle cosmic noise
        float cosmicNoise = noise(vWorldPosition * 0.00001 + uTime * 0.01) * 0.02;
        
        // Layered depth effect
        float layer1 = smoothstep(0.3, 0.5, normalizedDepth);
        float layer2 = smoothstep(0.5, 0.7, normalizedDepth);
        float layer3 = smoothstep(0.7, 0.9, normalizedDepth);
        
        // Combine layers for volumetric feel
        float combinedDepth = layer1 * 0.3 + layer2 * 0.5 + layer3 * 0.7;
        
        // Very subtle edge fade
        float edgeFade = smoothstep(0.85, 1.0, normalizedDepth);
        
        // Mix colors with extreme subtlety
        vec3 baseColor = uColor;
        vec3 depthColor = mix(baseColor, uEdgeColor, combinedDepth * 0.3);
        
        // Add cosmic noise variation
        depthColor += cosmicNoise;
        
        // Atmospheric fog calculation
        float fogFactor = 1.0 - exp(-normalizedDepth * uFogDensity * 1000000.0);
        
        // Final alpha - extremely subtle
        float alpha = edgeFade * 0.03 + fogFactor * 0.02;
        
        gl_FragColor = vec4(depthColor, alpha);
      }
    `,
    side: THREE.BackSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  useFrame((state) => {
    if (bubbleRef.current) {
      bubbleMaterial.uniforms.uTime.value = state.clock.elapsedTime;
      // Very slow rotation for cosmic drift
      bubbleRef.current.rotation.y += 0.00001;
    }
  });

  return (
    <mesh ref={bubbleRef} scale={[1800000, 1800000, 1800000]}>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={bubbleMaterial} attach="material" />
    </mesh>
  );
}
