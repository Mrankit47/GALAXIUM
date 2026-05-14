'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useCameraStore } from '@/store/cameraStore';
import { useScrollStore } from '@/store/scrollStore';
import { useUniverseStore } from '@/store/universeStore';
import { CAMERA_DEFAULTS } from '@/core/constants';
import { Easing } from '@/core/math/timing';

export function CinematicCamera() {
  const { camera } = useThree();
  const { target, isAnimating, driftEnabled } = useCameraStore();
  const { progress, velocity } = useScrollStore();
  const { isObservationMode, currentFocus } = useUniverseStore();
  
  const time = useRef(0);
  const lookTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const basePosition = useMemo(() => new THREE.Vector3(), []);
  const currentPos = useMemo(() => new THREE.Vector3(), []);
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);

  // Cinematic Spline Path through the Solar System with extended travel
  const splinePath = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 60, 800),      // Deep Space Entry
      new THREE.Vector3(200, 40, 500),    // Outer System Approach
      new THREE.Vector3(150, 20, 250),    // Neptune/Uranus Sector
      new THREE.Vector3(-100, -10, 120),  // Gas Giant Sector (Jupiter/Saturn)
      new THREE.Vector3(40, 5, 60),       // Inner Ring Approach (Mars/Earth)
      new THREE.Vector3(0, 0, 15),         // Solar Core Focus
      new THREE.Vector3(-20, 3, 8),       // Close Solar Approach
      new THREE.Vector3(0, 0, 5)          // Solar Surface
    ], false, 'catmullrom', 0.5);
  }, []);

  // Sync scroll to window
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const p = maxScroll > 0 ? currentScroll / maxScroll : 0;
      useScrollStore.getState().setProgress(p);
      
      const lastP = useScrollStore.getState().progress;
      useScrollStore.getState().setVelocity((p - lastP) * 15);
    };

    document.body.style.overflow = 'auto';
    document.body.style.height = '1000vh'; // Extended travel depth for immersive journey

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100dvh';
    };
  }, []);

  useFrame((_, delta) => {
    time.current += delta;
    const t = time.current;

    if (isObservationMode) {
      targetVec.set(target[0], target[1], target[2]);
      
      const targetRadius = currentFocus?.physical?.radius || currentFocus?.scale || 1;
      const orbitRadius = targetRadius * 6; // Closer cinematic framing
      const verticalOffset = targetRadius * 1.5;
      
      desiredPos.set(
        targetVec.x + Math.sin(t * 0.05) * orbitRadius,
        targetVec.y + verticalOffset + Math.sin(t * 0.2) * (targetRadius * 0.2),
        targetVec.z + Math.cos(t * 0.05) * orbitRadius
      );
      
      currentPos.lerp(desiredPos, 0.03);
      lookTarget.lerp(targetVec, 0.05);

    } else {
      // Smooth easing with velocity influence
      const easedProgress = Easing.easeInOutCubic(progress);
      
      splinePath.getPointAt(easedProgress, basePosition);
      
      // Dynamic look-ahead based on velocity
      const lookAheadOffset = 0.02 + Math.abs(velocity) * 0.01;
      const lookAhead = Math.min(1.0, easedProgress + lookAheadOffset);
      splinePath.getPointAt(lookAhead, lookTarget);

      // Cinematic Drone Drift (multi-frequency noise)
      if (driftEnabled) {
        const driftX = Math.sin(t * 0.12) * 1.2 + Math.sin(t * 0.8) * 0.3 + Math.sin(t * 2.1) * 0.05;
        const driftY = Math.cos(t * 0.09) * 0.6 + Math.sin(t * 0.6) * 0.2 + Math.cos(t * 1.8) * 0.03;
        const driftZ = Math.sin(t * 0.15) * 0.5 + Math.cos(t * 1.1) * 0.1;
        
        basePosition.x += driftX;
        basePosition.y += driftY;
        basePosition.z += driftZ;
      }

      // Adaptive lerp based on velocity for smooth stops/starts
      const adaptiveLerp = 0.05 + Math.abs(velocity) * 0.03;
      currentPos.lerp(basePosition, Math.min(adaptiveLerp, 0.12));
    }
    
    // Apply transformations safely
    camera.position.copy(currentPos);
    camera.lookAt(lookTarget);
    
    // Decay velocity for smooth stop
    useScrollStore.getState().setVelocity(THREE.MathUtils.lerp(velocity, 0, 0.1));
  });

  return null;
}
