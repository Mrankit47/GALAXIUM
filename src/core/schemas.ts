import { z } from 'zod';
import type { CelestialType } from './types';

export const CelestialTypeSchema = z.enum([
  'Universe', 
  'GalaxyCluster', 
  'Galaxy', 
  'StarSystem', 
  'Star', 
  'Planet', 
  'Moon', 
  'Asteroid'
]);

export const BaseCelestialObjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: CelestialTypeSchema,
  parentId: z.string().nullable(),
  position: z.tuple([z.number(), z.number(), z.number()]),
  scale: z.number().positive(),
  metadata: z.record(z.string(), z.unknown()).default({}),
  loadState: z.enum(['unloaded', 'loading', 'loaded', 'error']).default('unloaded'),
});

// For NASA/ESA external data validation
export const PlanetDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  mass: z.number().optional(), // Earth masses
  radius: z.number().optional(), // Earth radii
  orbitalPeriod: z.number().optional(), // Days
  atmosphere: z.string().optional(),
  temperature: z.number().optional(), // Kelvin
});
