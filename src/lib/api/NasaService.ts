import { z } from 'zod';

/**
 * Zod schema for scientific planet data validation.
 * Using Solar System OpenData API structure.
 */
export const PlanetDataSchema = z.object({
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
});

export type NasaPlanetData = z.infer<typeof PlanetDataSchema>;

/**
 * NasaService
 * 
 * Modular service for fetching real-world scientific datasets.
 * Includes caching and graceful fallback logic.
 */
export class NasaService {
  private static BASE_URL = 'https://api.le-systeme-solaire.net/rest/bodies';
  private static cache: Map<string, NasaPlanetData> = new Map();

  /**
   * Fetches data for a specific celestial body.
   */
  static async getBodyData(id: string): Promise<NasaPlanetData | null> {
    if (this.cache.has(id)) return this.cache.get(id)!;

    try {
      const response = await fetch(`${this.BASE_URL}/${id}`);
      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      
      const rawData = await response.json();
      const validatedData = PlanetDataSchema.parse(rawData);
      
      this.cache.set(id, validatedData);
      return validatedData;
    } catch (e) {
      console.warn(`[NasaService] Failed to fetch scientific data for ${id}. Falling back to mock data.`, e);
      return null;
    }
  }

  /**
   * Bulk fetch for solar system core bodies.
   */
  static async getSolarSystemData(): Promise<NasaPlanetData[]> {
    try {
      const response = await fetch(`${this.BASE_URL}?filter[]=isPlanet,eq,true`);
      if (!response.ok) throw new Error('API Error');
      
      const rawData = await response.json();
      const bodies = z.array(PlanetDataSchema).parse(rawData.bodies);
      
      bodies.forEach(b => this.cache.set(b.id, b));
      return bodies;
    } catch (e) {
      console.warn('[NasaService] Bulk fetch failed.', e);
      return [];
    }
  }
}
