import { SolarSystemService } from './solarSystem/SolarSystemService';
import { ApodService } from './nasa/ApodService';
import { ScientificMetadata, ApodData } from './types';

/**
 * ScientificService
 * 
 * The master orchestration layer for the Galaxium scientific data ecosystem.
 * This class provides a unified, production-grade interface for all
 * external scientific APIs.
 */
export class ScientificService {
  /**
   * Fetches high-fidelity planetary and orbital metadata.
   */
  static async getBodyMetadata(id: string): Promise<ScientificMetadata | null> {
    return await SolarSystemService.getBody(id);
  }

  /**
   * Fetches the NASA Astronomy Picture of the Day.
   */
  static async getAstronomyHero(): Promise<ApodData | null> {
    return await ApodService.getApod();
  }

  /**
   * Adaptive loading for mobile devices.
   * If memory/bandwidth is constrained, we can skip heavy imagery fetches.
   */
  static async getDiscoveryFeed(isLowPower: boolean = false): Promise<any[]> {
    if (isLowPower) return [];
    
    // Future: Aggregate discovery news from NASA/ESA
    return [];
  }
}
