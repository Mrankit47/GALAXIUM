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

  // Cinematic Spline Path through the universe
  const splinePath = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 200),
      new THREE.Vector3(50, 10, 100),
      new THREE.Vector3(-20, -5, 0),
      new THREE.Vector3(0, 0, -100),
      new THREE.Vector3(-50, 20, -200)
    ], false, 'catmullrom', 0.5);
  }, []);

  // Sync scroll to window (simplistic setup, in a real app this might use a separate listener component)
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const p = maxScroll > 0 ? currentScroll / maxScroll : 0;
      useScrollStore.getState().setProgress(p);
      
      // Calculate velocity roughly
      const lastP = useScrollStore.getState().progress;
      useScrollStore.getState().setVelocity((p - lastP) * 10);
    };

    // Make body scrollable to enable the path travel
    document.body.style.overflow = 'auto';
    document.body.style.height = '500vh';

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
      // In Focus/Observation mode: Smoothly orbit the target
      targetVec.set(target[0], target[1], target[2]);
      
      const targetRadius = currentFocus?.physical?.radius || currentFocus?.scale || 1;
      const orbitRadius = targetRadius * 8; // Adaptive framing
      const verticalOffset = targetRadius * 2;
      
      desiredPos.set(
        targetVec.x + Math.sin(t * 0.1) * orbitRadius,
        targetVec.y + verticalOffset,
        targetVec.z + Math.cos(t * 0.1) * orbitRadius
      );
      
      currentPos.lerp(desiredPos, 0.02); // Smooth slow entry into orbit
      lookTarget.lerp(targetVec, 0.05);

    } else {
      // Cinematic Scroll Traversal Mode
      // Ease the progress for smoother motion
      const easedProgress = Easing.easeInOutExpo(progress);
      
      // Get position on spline
      splinePath.getPointAt(easedProgress, basePosition);
      
      // Look slightly ahead on the path
      const lookAhead = Math.min(1.0, easedProgress + 0.05);
      splinePath.getPointAt(lookAhead, lookTarget);

      // Add Drift & Banking
      if (driftEnabled) {
        const driftX = Math.sin(t * CAMERA_DEFAULTS.DRIFT_SPEED_X) * 0.5;
        const driftY = Math.cos(t * CAMERA_DEFAULTS.DRIFT_SPEED_Y) * 0.3;
        const driftZ = Math.sin(t * CAMERA_DEFAULTS.DRIFT_SPEED_Z) * 0.2;
        
        basePosition.x += driftX;
        basePosition.y += driftY;
        basePosition.z += driftZ;
      }

      // Bank camera based on velocity and path curvature
      camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, velocity * -0.5, 0.1);

      currentPos.lerp(basePosition, 0.1); // Inertia tracking
    }
    
    // Apply transformations safely
    camera.position.copy(currentPos);
    camera.lookAt(lookTarget);
    
    // Decay velocity for smooth stop
    useScrollStore.getState().setVelocity(THREE.MathUtils.lerp(velocity, 0, 0.1));
  });

  return null;
}
