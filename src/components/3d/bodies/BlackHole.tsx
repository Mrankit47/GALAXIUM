'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { Bloom } from '@react-three/postprocessing';

interface BlackHoleProps {
  position?: [number, number, number];
  scale?: number;
}

/**
 * BlackHole Component
 * 
 * A cinematic deep-space phenomenon featuring:
 * - Event Horizon (Perfect Black Sphere)
 * - Accretion Disk (Animated procedural disk)
 * - Gravitational Lensing (Preparation for post-processing distortion)
 */
export function BlackHole({ position = [0, 0, 0], scale = 1 }: BlackHoleProps) {
  const diskRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Accretion Disk Shader
  const diskShader = useMemo(() => ({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#ffae00') },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      
      void main() {
        vec2 uv = vUv - 0.5;
        float d = length(uv);
        
        // Circular mask
        if (d > 0.5 || d < 0.15) discard;
        
        // Procedural noise for the disk
        float angle = atan(uv.y, uv.x);
        float noise = fract(sin(dot(vec2(angle * 5.0, d * 10.0) + uTime * 0.2, vec2(12.9898, 78.233))) * 43758.5453);
        
        // Falloff
        float alpha = smoothstep(0.5, 0.4, d) * smoothstep(0.15, 0.25, d);
        
        vec3 color = uColor * (1.5 + noise * 0.8);
        color += vec3(1.0, 0.4, 0.0) * pow(1.0 - d*2.0, 3.0);
        
        gl_FragColor = vec4(color, alpha * 0.9);
      }
    `
  }), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (diskRef.current) {
      diskRef.current.rotation.z = t * 0.1;
      (diskRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.2 + Math.sin(t * 1.5) * 0.05);
    }
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Event Horizon (Pure Black) */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Gravitational Glow / Corona */}
      <mesh ref={glowRef} renderOrder={0}>
        <sphereGeometry args={[1.02, 64, 64]} />
        <meshBasicMaterial 
          color="#ff5500" 
          transparent 
          opacity={0.5} 
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Accretion Disk */}
      <mesh ref={diskRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <planeGeometry args={[10, 10, 128, 128]} />
        <shaderMaterial 
          {...diskShader}
          transparent
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Gravitational Lensing Sphere (Spacetime Distortion) */}
      <mesh scale={[2.5, 2.5, 2.5]}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.5}
          chromaticAberration={0.5}
          anisotropy={0.3}
          distortion={1.0}
          distortionScale={0.5}
          temporalDistortion={0.0}
          clearcoat={1}
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
          color="#000000"
          transparent
        />
      </mesh>
    </group>
  );
}
