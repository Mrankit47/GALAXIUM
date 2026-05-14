import { BaseFetcher } from '../BaseFetcher';
import { ExoplanetSchema, ExoplanetData } from '../schemas/exoplanet';
import { ScientificMetadataSchema, ScientificMetadata } from '../schemas/scientific';

/**
 * ExoplanetProvider
 * 
 * Fetches real-world exoplanet data from the NASA Exoplanet Archive.
 */
export class ExoplanetProvider {
  private static BASE_URL = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync';

  /**
   * Fetches a batch of confirmed exoplanets.
   */
  static async fetchExoplanets(limit: number = 20): Promise<ScientificMetadata[]> {
    const query = `select top ${limit} pl_name,hostname,pl_massj,pl_rade,discoverymethod,disc_year from ps where default_flag=1`;
    const url = `${this.BASE_URL}?query=${encodeURIComponent(query)}&format=json`;

    try {
      const rawData = await BaseFetcher.fetch<any[]>(url, { timeout: 15000 });
      
      return rawData.map(planet => {
        // Normalize to Galaxium schema
        return ScientificMetadataSchema.parse({
          id: planet.pl_name.toLowerCase().replace(/ /g, '-'),
          name: planet.pl_name,
          englishName: planet.pl_name,
          gravity: 0, // Not provided by simple query
          meanRadius: (planet.pl_rade || 1) * 6371, // Convert Earth Radii to km
          semimajorAxis: 0, // Placeholder
          eccentricity: 0,
          inclination: 0,
          discoveredBy: planet.discoverymethod,
          discoveryDate: planet.disc_year.toString(),
          provider: 'exoplanet',
          citation: 'NASA Exoplanet Archive'
        });
      });
    } catch (e) {
      console.warn('[ExoplanetProvider] Failed to fetch exoplanets', e);
      return [];
    }
  }
}
