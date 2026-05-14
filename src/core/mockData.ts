import type { BaseCelestialObject } from './types';
import { SCALE_FACTORS } from './constants';

/**
 * Galaxium Cinematic Universe Registry
 * 
 * Rebuilt for Phase 9: The Cinematic Solar System.
 * Features:
 * - All 8 major planets with realistic relative scaling.
 * - Cinematic orbital spacing.
 * - Accurate physical metadata for scientific panels.
 */
export const mockUniverseData: BaseCelestialObject[] = [
  {
    id: 'milky_way',
    name: 'Milky Way Galaxy',
    type: 'Galaxy',
    parentId: 'universe',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.GALAXY,
    metadata: {
      stars: '100-400 Billion',
      type: 'Barred Spiral',
    },
    loadState: 'loaded',
  },
  {
    id: 'andromeda',
    name: 'Andromeda Galaxy',
    type: 'Galaxy',
    parentId: 'universe',
    position: [250000, 80000, -150000],
    scale: SCALE_FACTORS.GALAXY * 1.5,
    metadata: {
      stars: '1 Trillion',
      type: 'Spiral',
      distance: '2.5 million ly'
    },
    loadState: 'loaded',
  },
  {
    id: 'triangulum',
    name: 'Triangulum Galaxy',
    type: 'Galaxy',
    parentId: 'universe',
    position: [-200000, -100000, 250000],
    scale: SCALE_FACTORS.GALAXY * 0.6,
    metadata: {
      stars: '40 Billion',
      type: 'Spiral',
      distance: '2.73 million ly'
    },
    loadState: 'loaded',
  },
  {
    id: 'solar_system',
    name: 'Solar System',
    type: 'StarSystem',
    parentId: 'milky_way',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.STAR_SYSTEM,
    metadata: {
      age: '4.571 billion years',
    },
    loadState: 'loaded',
  },
  {
    id: 'sirius',
    name: 'Sirius A',
    type: 'Star',
    parentId: 'milky_way',
    position: [120, 40, -80],
    scale: SCALE_FACTORS.STAR * 1.5,
    metadata: {
      spectralType: 'A1V',
      distance: '8.6 ly',
    },
    physical: {
      radius: 10,
      mass: 400000,
      planetClass: 'star',
      axialTilt: 0.0,
      rotationSpeed: 0.1
    },
    loadState: 'loaded',
  },
  {
    id: 'alpha_centauri',
    name: 'Alpha Centauri',
    type: 'StarSystem',
    parentId: 'milky_way',
    position: [-80, -20, 150],
    scale: SCALE_FACTORS.STAR_SYSTEM,
    metadata: {
      distance: '4.37 ly',
      stars: '3'
    },
    loadState: 'loaded',
  },
  {
    id: 'sol',
    name: 'Sun',
    type: 'Star',
    parentId: 'solar_system',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.STAR,
    metadata: {
      spectralType: 'G2V',
      temperature: '5,778 K',
    },
    physical: {
      radius: 6,
      mass: 150000,
      planetClass: 'star',
      axialTilt: 0.12,
      rotationSpeed: 0.05
    },
    loadState: 'loaded',
  },
  // Inner Planets
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.38,
    metadata: { mass: '0.055 Earth Mass', atmosphere: 'Trace', temperature: '440 K' },
    orbital: { semiMajorAxis: 25, eccentricity: 0.2056, inclination: 0.12, orbitalSpeed: 0.45, orbitalPhase: 0 },
    physical: { radius: 0.38, mass: 0.055, planetClass: 'rock', axialTilt: 0.0, rotationSpeed: 0.02 },
    loadState: 'loaded',
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.95,
    metadata: { mass: '0.815 Earth Mass', atmosphere: 'CO2 (Thick)', temperature: '737 K' },
    orbital: { semiMajorAxis: 35, eccentricity: 0.0067, inclination: 0.06, orbitalSpeed: 0.35, orbitalPhase: Math.PI / 6 },
    physical: { radius: 0.95, mass: 0.815, planetClass: 'gas', axialTilt: 3.09, rotationSpeed: -0.01 },
    loadState: 'loaded',
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET,
    metadata: {
      mass: '1 Earth Mass',
      atmosphere: 'Nitrogen/Oxygen',
      temperature: '288 K',
    },
    orbital: {
      semiMajorAxis: 50,
      eccentricity: 0.0167,
      inclination: 0.0,
      orbitalSpeed: 0.25,
      orbitalPhase: Math.PI / 4
    },
    physical: {
      radius: 1,
      mass: 1,
      planetClass: 'rock',
      axialTilt: 0.41,
      rotationSpeed: 1.0
    },
    loadState: 'loaded',
  },
  {
    id: 'moon',
    name: 'Moon',
    type: 'Moon',
    parentId: 'earth',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.27,
    metadata: {
      mass: '0.0123 Earth Mass',
      atmosphere: 'None',
      temperature: '220 K',
    },
    orbital: {
      semiMajorAxis: 4,
      eccentricity: 0.0549,
      inclination: 0.09,
      orbitalSpeed: 2.0,
      orbitalPhase: 0
    },
    physical: {
      radius: 0.27,
      mass: 0.0123,
      planetClass: 'rock',
      axialTilt: 0.07,
      rotationSpeed: 0.03
    },
    loadState: 'loaded',
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.53,
    metadata: {
      mass: '0.107 Earth Mass',
      atmosphere: 'CO2',
      temperature: '210 K',
    },
    orbital: {
      semiMajorAxis: 70,
      eccentricity: 0.0934,
      inclination: 0.032,
      orbitalSpeed: 0.18,
      orbitalPhase: Math.PI / 2
    },
    physical: {
      radius: 0.53,
      mass: 0.107,
      planetClass: 'rock',
      axialTilt: 0.44,
      rotationSpeed: 0.97
    },
    loadState: 'loaded',
  },
  {
    id: 'phobos',
    name: 'Phobos',
    type: 'Moon',
    parentId: 'mars',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.05,
    metadata: {
      mass: '0.0000001 Earth Mass',
      atmosphere: 'None',
      temperature: '200 K',
    },
    orbital: {
      semiMajorAxis: 1.5,
      eccentricity: 0.0151,
      inclination: 0.01,
      orbitalSpeed: 4.0,
      orbitalPhase: 0
    },
    physical: {
      radius: 0.05,
      mass: 0.0000001,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 4.0
    },
    loadState: 'loaded',
  },
  {
    id: 'deimos',
    name: 'Deimos',
    type: 'Moon',
    parentId: 'mars',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.03,
    metadata: {
      mass: '0.00000002 Earth Mass',
      atmosphere: 'None',
      temperature: '200 K',
    },
    orbital: {
      semiMajorAxis: 2.5,
      eccentricity: 0.0003,
      inclination: 0.02,
      orbitalSpeed: 2.5,
      orbitalPhase: Math.PI
    },
    physical: {
      radius: 0.03,
      mass: 0.00000002,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 2.5
    },
    loadState: 'loaded',
  },
  // Outer Planets
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 4.0, 
    metadata: {
      mass: '317.8 Earth Mass',
      atmosphere: 'H/He',
      type: 'Gas Giant'
    },
    orbital: {
      semiMajorAxis: 110,
      eccentricity: 0.0489,
      inclination: 0.023,
      orbitalSpeed: 0.1,
      orbitalPhase: Math.PI
    },
    physical: {
      radius: 3.5, 
      mass: 317.8,
      planetClass: 'gas',
      axialTilt: 0.05,
      rotationSpeed: 2.4
    },
    loadState: 'loaded',
  },
  {
    id: 'io',
    name: 'Io',
    type: 'Moon',
    parentId: 'jupiter',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.15,
    metadata: {
      mass: '0.015 Earth Mass',
      atmosphere: 'Trace (SO2)',
      temperature: '110 K',
    },
    orbital: {
      semiMajorAxis: 6,
      eccentricity: 0.0041,
      inclination: 0.05,
      orbitalSpeed: 3.5,
      orbitalPhase: 0
    },
    physical: {
      radius: 0.15,
      mass: 0.015,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 3.5
    },
    loadState: 'loaded',
  },
  {
    id: 'europa',
    name: 'Europa',
    type: 'Moon',
    parentId: 'jupiter',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.12,
    metadata: {
      mass: '0.008 Earth Mass',
      atmosphere: 'Trace (O2)',
      temperature: '102 K',
    },
    orbital: {
      semiMajorAxis: 8,
      eccentricity: 0.009,
      inclination: 0.47,
      orbitalSpeed: 2.8,
      orbitalPhase: Math.PI / 2
    },
    physical: {
      radius: 0.12,
      mass: 0.008,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 2.8
    },
    loadState: 'loaded',
  },
  {
    id: 'ganymede',
    name: 'Ganymede',
    type: 'Moon',
    parentId: 'jupiter',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.2,
    metadata: {
      mass: '0.025 Earth Mass',
      atmosphere: 'Trace (O2)',
      temperature: '110 K',
    },
    orbital: {
      semiMajorAxis: 11,
      eccentricity: 0.0013,
      inclination: 0.2,
      orbitalSpeed: 2.0,
      orbitalPhase: Math.PI
    },
    physical: {
      radius: 0.2,
      mass: 0.025,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 2.0
    },
    loadState: 'loaded',
  },
  {
    id: 'callisto',
    name: 'Callisto',
    type: 'Moon',
    parentId: 'jupiter',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.18,
    metadata: {
      mass: '0.018 Earth Mass',
      atmosphere: 'Trace (CO2)',
      temperature: '134 K',
    },
    orbital: {
      semiMajorAxis: 15,
      eccentricity: 0.007,
      inclination: 0.19,
      orbitalSpeed: 1.5,
      orbitalPhase: 1.5
    },
    physical: {
      radius: 0.18,
      mass: 0.018,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 1.5
    },
    loadState: 'loaded',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 3.5, 
    metadata: { mass: '95 Earth Mass', atmosphere: 'H/He', type: 'Gas Giant' },
    orbital: { semiMajorAxis: 150, eccentricity: 0.0565, inclination: 0.04, orbitalSpeed: 0.07, orbitalPhase: 1.2 },
    physical: { radius: 3.0, mass: 95.2, planetClass: 'gas', axialTilt: 0.46, rotationSpeed: 2.2 },
    loadState: 'loaded',
  },
  {
    id: 'titan',
    name: 'Titan',
    type: 'Moon',
    parentId: 'saturn',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.2,
    metadata: {
      mass: '0.023 Earth Mass',
      atmosphere: 'Nitrogen/Methane',
      temperature: '94 K',
    },
    orbital: {
      semiMajorAxis: 8,
      eccentricity: 0.0288,
      inclination: 0.35,
      orbitalSpeed: 2.2,
      orbitalPhase: 0
    },
    physical: {
      radius: 0.2,
      mass: 0.023,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 2.2
    },
    loadState: 'loaded',
  },
  {
    id: 'enceladus',
    name: 'Enceladus',
    type: 'Moon',
    parentId: 'saturn',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.04,
    metadata: {
      mass: '0.00002 Earth Mass',
      atmosphere: 'Trace (Water Vapor)',
      temperature: '75 K',
    },
    orbital: {
      semiMajorAxis: 4,
      eccentricity: 0.0047,
      inclination: 0.0,
      orbitalSpeed: 3.5,
      orbitalPhase: Math.PI
    },
    physical: {
      radius: 0.04,
      mass: 0.00002,
      planetClass: 'rock',
      axialTilt: 0.0,
      rotationSpeed: 3.5
    },
    loadState: 'loaded',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 2.0, 
    metadata: { mass: '14.5 Earth Mass', atmosphere: 'H/He/CH4', type: 'Ice Giant' },
    orbital: { semiMajorAxis: 190, eccentricity: 0.0457, inclination: 0.013, orbitalSpeed: 0.05, orbitalPhase: 2.5 },
    physical: { radius: 1.8, mass: 14.5, planetClass: 'gas', axialTilt: 1.71, rotationSpeed: 1.4 },
    loadState: 'loaded',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 1.9, 
    metadata: { mass: '17.1 Earth Mass', atmosphere: 'H/He/CH4', type: 'Ice Giant' },
    orbital: { semiMajorAxis: 230, eccentricity: 0.0113, inclination: 0.03, orbitalSpeed: 0.04, orbitalPhase: 4.1 },
    physical: { radius: 1.7, mass: 17.1, planetClass: 'gas', axialTilt: 0.49, rotationSpeed: 1.3 },
    loadState: 'loaded',
  },
  // Deep Space Phenomena
  {
    id: 'sagittarius-a',
    name: 'Sagittarius A*',
    type: 'BlackHole',
    parentId: 'universe',
    position: [0, 0, -1000],
    scale: 5,
    loadState: 'loaded',
    metadata: { mass: '4.1 million solar masses', location: 'Galactic Center' },
    orbital: { semiMajorAxis: 0, eccentricity: 0, orbitalSpeed: 0, orbitalPhase: 0, inclination: 0 }
  },
  {
    id: 'crab-pulsar',
    name: 'Crab Pulsar',
    type: 'Pulsar',
    parentId: 'universe',
    position: [500, 150, -400],
    scale: 1,
    loadState: 'loaded',
    metadata: { remnant: 'Crab Nebula', distance: '6,500 ly' },
    orbital: { semiMajorAxis: 500, eccentricity: 0.2, orbitalSpeed: 0.005, orbitalPhase: 1.5, inclination: 0.3 }
  }
];
