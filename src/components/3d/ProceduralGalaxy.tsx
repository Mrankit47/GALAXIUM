'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRenderStore } from '@/store/renderStore';

type GalaxyType = 'spiral' | 'elliptical' | 'irregular' | 'barred';

interface ProceduralGalaxyProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  seed?: number;
  galaxyType?: GalaxyType;
}

/**
 * ProceduralGalaxy (Cinematic Rebirth Pass)
 * 
 * Rebuilt for high-fidelity astronomical realism.
 * - Multiple galaxy types: spiral, elliptical, irregular, barred
 * - Size-attentuated points via ShaderMaterial.
 * - Warm yellowish core with realistic white-blue arms.
 * - Deep space colors following visual direction.
 */
export function ProceduralGalaxy({
  position = [0, 0, -200],
  rotation = [Math.PI / 4, 0, 0],
  scale = [1, 1, 1],
  seed = 42,
  galaxyType = 'spiral'
}: ProceduralGalaxyProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { qualityPreset, isEmergencyMode } = useRenderStore();

  const particleCount = useMemo(() => {
    switch(qualityPreset) {
      case 'ultra': return 60000;
      case 'high': return 40000;
      case 'medium': return 15000;
      case 'low': return 5000;
      default: return 40000;
    }
  }, [qualityPreset]);

  // Cinematic Galaxy Shader
  const galaxyMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float strength = exp(-d * 6.0);
        gl_FragColor = vec4(vColor, strength);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  const { positions, colors, sizes } = useMemo(() => {
    let localSeed = seed;
    const random = () => {
      let t = localSeed += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const sz = new Float32Array(particleCount);

    const maxRadius = 150;
    const coreColor = new THREE.Color('#fff4e0');
    const armColor = new THREE.Color('#a5d6d7');
    const ellipticalColor = new THREE.Color('#e8d5b7');
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      let x = 0, y = 0, z = 0;
      let lerpFactor = 0;

      if (galaxyType === 'spiral') {
        const arms = 3;
        const armSpin = 4;
        const r = Math.pow(random(), 1.5) * maxRadius;
        const armAngle = (i % arms) * ((Math.PI * 2) / arms);
        const spiralAngle = armAngle + (r / maxRadius) * armSpin;
        
        const scatterSpread = Math.max(3, (r / maxRadius) * 25);
        const scatterX = (random() - 0.5) * scatterSpread;
        const scatterY = (random() - 0.5) * (scatterSpread * 0.15);
        const scatterZ = (random() - 0.5) * scatterSpread;

        x = Math.cos(spiralAngle) * r + scatterX;
        y = scatterY + (random() - 0.5) * (20 * (1 - r / maxRadius));
        z = Math.sin(spiralAngle) * r + scatterZ;

        lerpFactor = Math.min(1, r / (maxRadius * 0.7));
      } else if (galaxyType === 'elliptical') {
        // Elliptical galaxy - smooth, spherical distribution
        const r = Math.pow(random(), 0.5) * maxRadius;
        const theta = random() * Math.PI * 2;
        const phi = Math.acos(2 * random() - 1);
        
        const eccentricity = 0.7;
        x = r * Math.sin(phi) * Math.cos(theta) * eccentricity;
        y = r * Math.sin(phi) * Math.sin(theta) * 0.8;
        z = r * Math.cos(phi);

        lerpFactor = Math.min(1, r / (maxRadius * 0.6));
      } else if (galaxyType === 'barred') {
        // Barred spiral galaxy
        const arms = 2;
        const armSpin = 3;
        const barLength = maxRadius * 0.4;
        const r = Math.pow(random(), 1.3) * maxRadius;
        
        let angle;
        if (r < barLength) {
          // Central bar
          angle = (random() - 0.5) * 0.5;
        } else {
          // Spiral arms from bar ends
          const armAngle = (i % arms) * ((Math.PI * 2) / arms) + Math.PI / 4;
          angle = armAngle + ((r - barLength) / (maxRadius - barLength)) * armSpin;
        }
        
        const scatterSpread = Math.max(2, (r / maxRadius) * 20);
        const scatterX = (random() - 0.5) * scatterSpread;
        const scatterY = (random() - 0.5) * (scatterSpread * 0.2);
        const scatterZ = (random() - 0.5) * scatterSpread;

        x = Math.cos(angle) * r + scatterX;
        y = scatterY + (random() - 0.5) * (15 * (1 - r / maxRadius));
        z = Math.sin(angle) * r + scatterZ;

        lerpFactor = Math.min(1, r / (maxRadius * 0.65));
      } else if (galaxyType === 'irregular') {
        // Irregular galaxy - chaotic distribution
        const r = Math.pow(random(), 0.8) * maxRadius;
        const theta = random() * Math.PI * 2;
        const phi = Math.acos(2 * random() - 1);
        
        // Add asymmetry
        const asymmetry = 1 + Math.sin(theta * 2) * 0.3;
        
        x = r * Math.sin(phi) * Math.cos(theta) * asymmetry;
        y = r * Math.sin(phi) * Math.sin(theta) * 0.6;
        z = r * Math.cos(phi) * 0.8;

        lerpFactor = Math.min(1, r / (maxRadius * 0.5));
      }

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;

      // Color based on galaxy type
      if (galaxyType === 'elliptical') {
        tempColor.copy(coreColor).lerp(ellipticalColor, lerpFactor);
      } else {
        tempColor.copy(coreColor).lerp(armColor, lerpFactor);
      }
      
      const brightness = 0.3 + random() * 0.7;
      col[i3] = tempColor.r * brightness;
      col[i3 + 1] = tempColor.g * brightness;
      col[i3 + 2] = tempColor.b * brightness;

      sz[i] = (random() * 2.5 + 0.5) * (1 - lerpFactor * 0.5);
    }

    return { positions: pos, colors: col, sizes: sz };
  }, [particleCount, seed, galaxyType]);

  useFrame((state, delta) => {
    if (pointsRef.current && !isEmergencyMode) {
      pointsRef.current.rotation.y += delta * 0.01;
      galaxyMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
        </bufferGeometry>
        <primitive object={galaxyMaterial} attach="material" />
      </points>
    </group>
  );
}
