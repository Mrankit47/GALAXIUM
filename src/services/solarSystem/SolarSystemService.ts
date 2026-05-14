import { BaseFetcher } from '../BaseFetcher';
import { CacheProvider } from '../cache/CacheProvider';
import { ScientificMetadataSchema, ScientificMetadata } from '../schemas/scientific';

/**
 * SolarSystemService
 * 
 * Integrates the "Le Systeme Solaire" API for high-fidelity 
 * planetary and orbital metadata.
 */
export class SolarSystemService {
  private static API_KEY = 'dc19bbee-8994-4e52-b995-3fdafaa5043b';
  private static BASE_URL = 'https://api.le-systeme-solaire.net/rest/bodies';

  /**
   * Fetches metadata for a celestial body.
   * Normalizes external API responses into Galaxium's internal engine format.
   */
  static async getBody(id: string): Promise<ScientificMetadata | null> {
    const cached = CacheProvider.get<ScientificMetadata>(id);
    
    // Immediate return if fresh cache exists
    if (cached.data && !cached.isStale) {
      return cached.data;
    }

    try {
      // Fetch fresh data
      // Note: We use the rest/bodies endpoint which is the standard data source
      const data = await BaseFetcher.fetch<any>(`${this.BASE_URL}/${id}?apiKey=${this.API_KEY}`, {
        timeout: 10000,
        retries: 2
      });

      // Transform and Validate via Zod
      const validated = ScientificMetadataSchema.parse({
        ...data,
        provider: 'solarSystem',
        citation: 'Le Systeme Solaire API'
      });

      CacheProvider.set(id, validated);
      return validated;
    } catch (e) {
      console.warn(`[SolarSystemService] Pipeline failed for ${id}. Using fallbacks.`, e);
      return cached.data || null;
    }
  }

  /**
   * Bulk fetch for major system bodies.
   */
  static async getAllPlanets(): Promise<ScientificMetadata[]> {
    try {
      const data = await BaseFetcher.fetch<any>(`${this.BASE_URL}?filter[]=isPlanet,eq,true`);
      const validated = data.bodies.map((b: any) => 
        ScientificMetadataSchema.parse({ ...b, provider: 'solarSystem' })
      );
      return validated;
    } catch (e) {
      console.warn('[SolarSystemService] Bulk fetch failed', e);
      return [];
    }
  }
}
