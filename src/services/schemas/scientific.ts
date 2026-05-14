import { z } from 'zod';

/**
 * Universal Scientific Metadata Schema
 * 
 * Scalable structure designed to accommodate NASA, ESA, 
 * and future Exoplanet datasets.
 */
export const ScientificMetadataSchema = z.object({
  id: z.string(),
  name: z.string(),
  englishName: z.string(),
  mass: z.object({
    massValue: z.number(),
    massExponent: z.number(),
  }).optional(),
  vol: z.object({
    volValue: z.number(),
    volExponent: z.number(),
  }).optional(),
  gravity: z.number().optional(),
  meanRadius: z.number(),
  semimajorAxis: z.number(),
  eccentricity: z.number(),
  inclination: z.number(),
  discoveredBy: z.string().optional().or(z.literal('')),
  discoveryDate: z.string().optional().or(z.literal('')),
  // Scalable extensions
  provider: z.enum(['nasa', 'esa', 'exoplanet', 'solarSystem', 'mock']).default('mock'),
  citation: z.string().optional(),
});

export type ScientificMetadata = z.infer<typeof ScientificMetadataSchema>;
