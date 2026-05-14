'use client';

/**
 * SpaceLighting
 * 
 * Provides the base ambient lighting for the universe.
 * In Phase 9, we remove all artificial blue directional lights.
 * The primary illumination comes from local stars (Sun).
 */
export function SpaceLighting() {
  return (
    <group>
      {/* Absolute minimum ambient to prevent pitch black non-lit sides */}
      {/* Uses a very dark blue-grey for subtle atmospheric shadows */}
      <ambientLight intensity={0.015} color="#04070D" />
    </group>
  );
}
