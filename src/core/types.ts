export type CelestialType = 
  | 'Universe' 
  | 'GalaxyCluster' 
  | 'Galaxy' 
  | 'StarSystem' 
  | 'Star' 
  | 'Planet' 
  | 'Moon' 
  | 'Asteroid'
  | 'BlackHole'
  | 'Pulsar';

export type PlanetClass = 'gas' | 'rock' | 'ice' | 'star';

export interface OrbitalParameters {
  semiMajorAxis: number;
  eccentricity: number;
  inclination: number;
  orbitalSpeed: number;
  orbitalPhase: number;
}

export interface PhysicalParameters {
  radius: number;
  mass: number;
  planetClass: PlanetClass;
  axialTilt: number;
  rotationSpeed: number;
}

export interface BaseCelestialObject {
  id: string;
  name: string;
  type: CelestialType;
  parentId: string | null;
  position: [number, number, number];
  scale: number;
  metadata: Record<string, unknown>;
  loadState: 'unloaded' | 'loading' | 'loaded' | 'error';
  orbital?: OrbitalParameters;
  physical?: PhysicalParameters;
  scientificData?: {
    gravity?: number;
    discoveryDate?: string;
    discoveredBy?: string;
    massDisplay?: string;
    volumeDisplay?: string;
  };
}

export type ScaleLevel = 'universe' | 'system' | 'planet';

export interface UniverseState {
  currentFocus: BaseCelestialObject | null;
  navigationPath: string[];
  zoomLevel: number;
  isTransitioning: boolean;
  isObservationMode: boolean;
  currentScaleLevel: ScaleLevel;
}

export interface CameraState {
  target: [number, number, number];
  isAnimating: boolean;
  transitionDuration: number;
  driftEnabled: boolean;
}

export type QualityPreset = 'ultra' | 'high' | 'medium' | 'low';

export interface RenderState {
  dpr: [number, number];
  qualityPreset: QualityPreset;
  bloomIntensity: number;
  particleCount: number;
  starCount: number;
  shadowQuality: number;
  isEmergencyMode?: boolean;
}
