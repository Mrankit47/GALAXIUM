/**
 * CacheProvider
 * 
 * Provides production-grade in-memory caching with:
 * - TTL (Time-To-Live) expiration
 * - SWR (Stale-While-Revalidate) metadata
 * - Persistent session storage (Optional foundation)
 */

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

export class CacheProvider {
  private static storage: Map<string, CacheEntry<any>> = new Map();
  
  // Default TTL: 1 hour for scientific data
  private static DEFAULT_TTL = 1000 * 60 * 60;

  /**
   * Persists data to the in-memory cache.
   */
  static set<T>(key: string, data: T, ttl: number = this.DEFAULT_TTL): void {
    this.storage.set(key, {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl,
    });
  }

  /**
   * Retrieves data and status from cache.
   * Returns isStale: true if TTL has passed (SWR behavior).
   */
  static get<T>(key: string): { data: T | null; isStale: boolean } {
    const entry = this.storage.get(key);
    
    if (!entry) {
      return { data: null, isStale: false };
    }

    const isStale = Date.now() > entry.expiresAt;
    return { data: entry.data as T, isStale };
  }

  /**
   * Removes specific key or clears cache.
   */
  static invalidate(key?: string): void {
    if (key) {
      this.storage.delete(key);
    } else {
      this.storage.clear();
    }
  }
}
