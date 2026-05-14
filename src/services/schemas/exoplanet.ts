import { z } from 'zod';

/**
 * NASA Exoplanet Archive Schema (Partial)
 */
export const ExoplanetSchema = z.object({
  pl_name: z.string(),       // Planet Name
  hostname: z.string(),      // Host Star Name
  pl_massj: z.number().nullable(), // Mass in Jupiters
  pl_rade: z.number().nullable(),  // Radius in Earth Radii
  discoverymethod: z.string(),
  disc_year: z.number(),
  st_teff: z.number().nullable().optional(), // Star Temp
});

export type ExoplanetData = z.infer<typeof ExoplanetSchema>;
