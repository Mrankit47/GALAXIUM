// Seeded Pseudo-Random Number Generator (Mulberry32)
// Ensures reproducible procedural generation for galaxies and starfields.

export function createPRNG(seed: number) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

// Global seeded instance for stable procedural generation
const globalSeed = 1337; // In the future, this can be dynamic per universe region
export const seededRandom = createPRNG(globalSeed);

export function seededRandomInRange(min: number, max: number): number {
  return seededRandom() * (max - min) + min;
}

export function seededRandomOnSphere(radius: number): [number, number, number] {
  const u = seededRandom();
  const v = seededRandom();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta);
  const z = radius * Math.cos(phi);
  return [x, y, z];
}
