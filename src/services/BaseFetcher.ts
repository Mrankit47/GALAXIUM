/**
 * BaseFetcher
 * 
 * A production-grade resilient fetch wrapper providing:
 * - Request deduplication (In-flight tracking)
 * - Automatic retries with exponential backoff
 * - Hard timeouts via AbortController
 */
export class BaseFetcher {
  private static inflightRequests: Map<string, Promise<any>> = new Map();

  static async fetch<T>(
    url: string, 
    options: { timeout?: number; retries?: number } = {}
  ): Promise<T> {
    const { timeout = 8000, retries = 2 } = options;

    // 1. Deduplication: Return existing promise if already fetching
    if (this.inflightRequests.has(url)) {
      return this.inflightRequests.get(url)!;
    }

    const requestPromise = this.executeWithRetry<T>(url, retries, timeout);
    this.inflightRequests.set(url, requestPromise);

    try {
      return await requestPromise;
    } finally {
      this.inflightRequests.delete(url);
    }
  }

  private static async executeWithRetry<T>(
    url: string, 
    retries: number, 
    timeout: number
  ): Promise<T> {
    let attempt = 0;

    while (attempt <= retries) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeout);

      try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);

        if (!response.ok) {
          throw new Error(`API_ERROR: ${response.status}`);
        }

        return await response.json();
      } catch (err: any) {
        clearTimeout(timer);
        
        const isTimeout = err.name === 'AbortError';
        const canRetry = attempt < retries;

        if (canRetry) {
          attempt++;
          // Exponential backoff: 1s, 2s, 4s...
          const backoff = Math.pow(2, attempt) * 500;
          await new Promise(res => setTimeout(res, backoff));
          continue;
        }

        throw new Error(isTimeout ? 'REQUEST_TIMEOUT' : `FETCH_FAILED: ${err.message}`);
      }
    }

    throw new Error('RETRY_LIMIT_EXCEEDED');
  }
}
