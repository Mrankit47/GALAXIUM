'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mockUniverseData } from '@/core/mockData';
import { useUniverseStore } from '@/store/universeStore';
import type { BaseCelestialObject } from '@/core/types';
import { CelestialBody } from './base/CelestialBody';
import { AsteroidBelt } from './bodies/AsteroidBelt';

interface OrbitalSystemProps {
  parentId: string;
}

export function OrbitalSystem({ parentId }: OrbitalSystemProps) {
  const children = useMemo(() => {
    return mockUniverseData.filter((obj) => obj.parentId === parentId);
  }, [parentId]);

  if (children.length === 0) return null;

  return (
    <>
      {parentId === 'sol' && <AsteroidBelt radius={105} width={15} count={1500} speed={0.005} />}
      {children.map((child) => (
        <OrbitalNode key={child.id} data={child} />
      ))}
    </>
  );
}

interface OrbitalNodeProps {
  data: BaseCelestialObject;
}

function OrbitalNode({ data }: OrbitalNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Pre-allocate vector to prevent GC stutter
  const dummyPosition = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (!groupRef.current || !data.orbital) return;

    // Calculate elliptical orbit position
    const { semiMajorAxis, eccentricity, orbitalSpeed, orbitalPhase } = data.orbital;
    
    // Mean anomaly (time-based)
    const time = state.clock.getElapsedTime() * orbitalSpeed + orbitalPhase;
    
    // Simple circular/elliptical approximation for visual stability
    // True anomaly calculations are too heavy for many objects, so we use parametric equation
    const x = semiMajorAxis * Math.cos(time);
    const z = semiMajorAxis * Math.sin(time) * Math.sqrt(1 - eccentricity * eccentricity);
    
    // Using pre-allocated vector
    dummyPosition.set(x, 0, z);
    
    // Apply inclination (if needed, simplified by applying to the group)
    groupRef.current.position.copy(dummyPosition);
  });

  const isObservationMode = useUniverseStore(state => state.isObservationMode);

  return (
    <group>
      {/* The rotating orbital group (inclination is applied here) */}
      <group rotation={[data.orbital?.inclination || 0, 0, 0]}>
        <group ref={groupRef}>
          {/* Render the actual body */}
          <CelestialBody data={data} />
          
          {/* Render its children recursively (e.g. moons orbiting a planet) */}
          <OrbitalSystem parentId={data.id} />
        </group>
      </group>
      
      {/* Render orbital path line - Only in Observation/Analysis mode */}
      {data.orbital && isObservationMode && (
        <OrbitalPath 
          semiMajorAxis={data.orbital.semiMajorAxis} 
          eccentricity={data.orbital.eccentricity}
          inclination={data.orbital.inclination}
        />
      )}
    </group>
  );
}

import { Line } from '@react-three/drei';

function OrbitalPath({ semiMajorAxis, eccentricity, inclination }: { semiMajorAxis: number, eccentricity: number, inclination: number }) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(
      0, 0,
      semiMajorAxis, semiMajorAxis * Math.sqrt(1 - eccentricity * eccentricity),
      0, 2 * Math.PI,
      false,
      0
    );
    return curve.getPoints(128).map(p => new THREE.Vector3(p.x, 0, p.y));
  }, [semiMajorAxis, eccentricity]);

  return (
    <group rotation={[inclination, 0, 0]}>
      <Line
        points={points}
        color="#ffffff"
        opacity={0.12}
        transparent
        lineWidth={0.5}
        dashed
        dashScale={5}
        dashSize={0.2}
        gapSize={0.2}
      />
    </group>
  );
}
