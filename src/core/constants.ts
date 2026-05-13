export const SCALE_FACTORS = {
  UNIVERSE: 100000,
  GALAXY_CLUSTER: 10000,
  GALAXY: 1000,
  STAR_SYSTEM: 100,
  STAR: 10,
  PLANET: 1,
  MOON: 0.1,
} as const;

export const RENDER_CONSTANTS = {
  PRESETS: {
    ultra: {
      dpr: [1, 2] as [number, number],
      bloomIntensity: 1.5,
      particleCount: 5000,
      starCount: 25000,
      shadowQuality: 2048,
    },
    high: {
      dpr: [1, 1.5] as [number, number],
      bloomIntensity: 1.2,
      particleCount: 3000,
      starCount: 15000,
      shadowQuality: 1024,
    },
    medium: {
      dpr: [1, 1] as [number, number],
      bloomIntensity: 0.8,
      particleCount: 1000,
      starCount: 8000,
      shadowQuality: 512,
    },
    low: {
      dpr: [0.5, 1] as [number, number],
      bloomIntensity: 0.0, // Disabled on low
      particleCount: 200,
      starCount: 3000,
      shadowQuality: 0, // Disabled on low
    },
  },
} as const;

export const CAMERA_DEFAULTS = {
  DRIFT_SPEED_X: 0.05,
  DRIFT_SPEED_Y: 0.03,
  DRIFT_SPEED_Z: 0.02,
  LERP_FACTOR: 0.02,
  FOV: 60,
} as const;
