import { BaseFetcher } from '../BaseFetcher';
import { CacheProvider } from '../cache/CacheProvider';
import { ApodSchema, ApodData } from '../schemas/nasa';

/**
 * ApodService
 * 
 * Fetches the Astronomy Picture of the Day from NASA.
 * Used for observatory hero panels and cinematic loading.
 */
export class ApodService {
  private static API_KEY = 'DEMO_KEY';
  private static BASE_URL = 'https://api.nasa.gov/planetary/apod';

  /**
   * Retrieves the current APOD data.
   * Implements SWR caching for seamless UI transitions.
   */
  static async getApod(): Promise<ApodData | null> {
    const cacheKey = 'nasa_apod_today';
    const cached = CacheProvider.get<ApodData>(cacheKey);
    
    // If we have fresh data, return it
    if (cached.data && !cached.isStale) {
      return cached.data;
    }

    try {
      // Fetch fresh data with the resilient BaseFetcher
      const data = await BaseFetcher.fetch<any>(`${this.BASE_URL}?api_key=${this.API_KEY}`, {
        timeout: 10000,
        retries: 2
      });

      const validated = ApodSchema.parse(data);
      
      // Cache for 12 hours (APOD updates daily)
      CacheProvider.set(cacheKey, validated, 1000 * 60 * 60 * 12);
      
      return validated;
    } catch (e) {
      console.warn('[ApodService] Fetch failed. Using stale cache or fallback.', e);
      // Graceful fallback to stale data if available
      return cached.data || null;
    }
  }
}
