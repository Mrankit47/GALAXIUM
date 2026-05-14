'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BaseCelestialObject } from '@/core/types';
import { atmosphereVertexShader, atmosphereFragmentShader } from '@/lib/shaders/atmosphere.glsl';

interface PlanetProps {
  data: BaseCelestialObject;
  hovered: boolean;
}

import { Clouds } from './Clouds';
import { planetSurfaceVertexShader, planetSurfaceFragmentShader } from '@/lib/shaders/planetSurface.glsl';

export function Planet({ data, hovered }: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [segments, setSegments] = useState(64);
  
  const radius = data.physical?.radius || 1;
  const isGasGiant = data.physical?.planetClass === 'gas';
  const showCityLights = data.id === 'earth';

  // Surface Material using custom shader for city lights and detail
  const surfaceMaterial = useMemo(() => {
    let color = isGasGiant ? '#d4b49a' : '#2c3e50';
    if (data.id === 'mars') color = '#e27b58';
    
    return new THREE.ShaderMaterial({
      vertexShader: planetSurfaceVertexShader,
      fragmentShader: planetSurfaceFragmentShader,
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uSunDirection: { value: new THREE.Vector3(1, 0, 0) },
        uShowCityLights: { value: showCityLights },
        uTime: { value: 0 },
        uRotationSpeed: { value: data.physical?.rotationSpeed || 0.05 },
      }
    });
  }, [isGasGiant, data.id, showCityLights, data.physical?.rotationSpeed]);

  // Atmosphere Material with Day/Night Terminator
  const atmosphereMaterial = useMemo(() => {
    let atmosColor = isGasGiant ? '#f3e5ab' : '#4fc3f7';
    if (data.id === 'mars') atmosColor = '#ffccaa';

    return new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        uAtmosphereColor: { value: new THREE.Color(atmosColor) },
        uAtmosphereIntensity: { value: 1.0 },
        uRimPower: { value: 3.0 },
        uSunDirection: { value: new THREE.Vector3(1, 0, 0) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
  }, [isGasGiant, data.id]);

  // Use a pre-allocated vector for sun direction calculation
  const dummySunDir = useMemo(() => new THREE.Vector3(), []);
  const dummyWorldPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (data.physical?.rotationSpeed || 0.05);
      
      // Update world position for distance checks
      meshRef.current.getWorldPosition(dummyWorldPos);
      
      // Update shader uniforms
      if (surfaceMaterial.uniforms) {
        surfaceMaterial.uniforms.uTime.value = state.clock.elapsedTime;
        surfaceMaterial.uniforms.uSunDirection.value.copy(dummySunDir);
      }

      // Planetary LOD System: Reduce segments based on distance
      const distSq = state.camera.position.distanceToSquared(dummyWorldPos);
      const newSegments = distSq > 10000 ? 16 : (distSq > 4000 ? 32 : 64);
      if (newSegments !== segments) {
        setSegments(newSegments);
      }
    }

    if (glowRef.current && atmosphereMaterial) {
      // Vector pointing towards the local origin (sun)
      dummySunDir.copy(dummyWorldPos).multiplyScalar(-1).normalize();
      
      // Fallback if at center
      if (dummySunDir.lengthSq() === 0) dummySunDir.set(1, 0, 0);
      
      atmosphereMaterial.uniforms.uSunDirection.value.copy(dummySunDir);

      // Pulse glow on hover
      const targetIntensity = hovered ? 2.5 : 1.0;
      atmosphereMaterial.uniforms.uAtmosphereIntensity.value = THREE.MathUtils.lerp(
        atmosphereMaterial.uniforms.uAtmosphereIntensity.value,
        targetIntensity,
        0.1
      );
      
      // Pulse scale
      const targetScale = hovered ? 1.25 : 1.2;
      glowRef.current.scale.setScalar(
        THREE.MathUtils.lerp(glowRef.current.scale.x, targetScale, 0.1)
      );
    }
  });

  return (
    <group>
      {/* Surface Mesh */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[radius, segments, segments]} />
        <primitive object={surfaceMaterial} attach="material" />
      </mesh>

      {/* Cloud Layer (for specific planets) */}
      {(data.id === 'earth' || isGasGiant) && (
        <Clouds 
          radius={radius} 
          speed={(data.physical?.rotationSpeed || 1) * 1.2} 
          isGasGiant={isGasGiant}
          color={isGasGiant ? '#f3e5ab' : '#ffffff'}
          opacity={isGasGiant ? 0.2 : 0.4}
        />
      )}

      {/* Atmosphere Glow */}
      <mesh ref={glowRef} scale={1.15}>
        <sphereGeometry args={[radius, segments, segments]} />
        <primitive object={atmosphereMaterial} attach="material" />
      </mesh>

      {/* Planetary Rings (Saturn/Uranus) */}
      {(data.id === 'saturn' || data.id === 'uranus') && (
        <group rotation={[data.physical?.axialTilt || 0, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
            <ringGeometry 
              args={[
                radius * 1.4, 
                radius * (data.id === 'saturn' ? 2.6 : 1.8), 
                128
              ]} 
            />
            <meshStandardMaterial 
              color={data.id === 'saturn' ? '#d2b48c' : '#a5d6d7'} 
              transparent 
              opacity={0.5} 
              side={THREE.DoubleSide} 
              metalness={0.2}
              roughness={0.8}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
