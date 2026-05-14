// Cinematic Timing System
// Standardizes easing and transition durations across the universe engine.

export const TIMING = {
  // Durations in seconds for Three.js interpolation
  TRAVEL_ACCELERATION: 2.5,
  TRAVEL_DECELERATION: 3.0,
  FOCUS_TRANSITION: 2.0,
  CAMERA_SETTLE: 1.5,
  UI_FADE: 0.5,
  
  // Framer Motion specific duration configs
  MOTION: {
    slow: { duration: 2.0, ease: [0.16, 1, 0.3, 1] }, // easeOutQuint
    medium: { duration: 1.0, ease: [0.25, 1, 0.5, 1] }, // easeOutQuart
    fast: { duration: 0.5, ease: 'easeOut' }
  }
} as const;

// Reusable math easing functions for useFrame interpolations
export const Easing = {
  easeOutQuart: (x: number): number => {
    return 1 - Math.pow(1 - x, 4);
  },
  easeInOutExpo: (x: number): number => {
    return x === 0
      ? 0
      : x === 1
      ? 1
      : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2
      : (2 - Math.pow(2, -20 * x + 10)) / 2;
  },
  easeOutExpo: (x: number): number => {
    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
  },
  easeInOutQuad: (x: number): number => {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  },
  easeInOutCubic: (x: number): number => {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
};
