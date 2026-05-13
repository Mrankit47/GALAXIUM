import type { BaseCelestialObject } from './types';
import { SCALE_FACTORS } from './constants';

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
    id: 'solar_system',
    name: 'Solar System',
    type: 'StarSystem',
    parentId: 'milky_way',
    position: [0, 0, 0], // Reached via scale transition
    scale: SCALE_FACTORS.STAR_SYSTEM,
    metadata: {
      age: '4.571 billion years',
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
      radius: 10,
      mass: 333000,
      planetClass: 'star',
      axialTilt: 0.12,
      rotationSpeed: 0.05
    },
    loadState: 'loaded',
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0], // Position calculated by orbit
    scale: SCALE_FACTORS.PLANET,
    metadata: {
      mass: '1 Earth Mass',
      atmosphere: 'Nitrogen/Oxygen',
      temperature: '288 K',
      dayLength: '24 Hours'
    },
    orbital: {
      semiMajorAxis: 50, // Scaled for cinematic view
      eccentricity: 0.0167,
      inclination: 0.0,
      orbitalSpeed: 0.2,
      orbitalPhase: Math.PI / 4
    },
    physical: {
      radius: 1,
      mass: 1,
      planetClass: 'rock',
      axialTilt: 0.41, // 23.5 degrees in radians
      rotationSpeed: 1.0
    },
    loadState: 'loaded',
  },
  {
    id: 'luna',
    name: 'Moon',
    type: 'Moon',
    parentId: 'earth',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 0.27,
    metadata: {
      mass: '0.012 Earth Mass',
      atmosphere: 'None'
    },
    orbital: {
      semiMajorAxis: 5, // Scaled distance from earth
      eccentricity: 0.0549,
      inclination: 0.089,
      orbitalSpeed: 2.5,
      orbitalPhase: 0
    },
    physical: {
      radius: 0.27,
      mass: 0.012,
      planetClass: 'rock',
      axialTilt: 0.02,
      rotationSpeed: 0.08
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
      dayLength: '24.6 Hours'
    },
    orbital: {
      semiMajorAxis: 75,
      eccentricity: 0.0934,
      inclination: 0.032,
      orbitalSpeed: 0.16,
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
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Planet',
    parentId: 'sol',
    position: [0, 0, 0],
    scale: SCALE_FACTORS.PLANET * 3.0, 
    metadata: {
      mass: '317.8 Earth Mass',
      atmosphere: 'H/He',
      temperature: '165 K',
      type: 'Gas Giant'
    },
    orbital: {
      semiMajorAxis: 130,
      eccentricity: 0.0489,
      inclination: 0.023,
      orbitalSpeed: 0.08,
      orbitalPhase: Math.PI
    },
    physical: {
      radius: 3.0, 
      mass: 317.8,
      planetClass: 'gas',
      axialTilt: 0.05,
      rotationSpeed: 2.4
    },
    loadState: 'loaded',
  }
];
