'use client';

import * as THREE from 'three';
import { useTexture } from '@react-three/drei';

/**
 * TextureManager (Scaffold)
 * 
 * Future-proof architecture for handling:
 * - KTX2 / Basis compression
 * - Texture quality tiers (Low/Med/High)
 * - Mipmap-aware loading
 * - Adaptive texture disposal for memory safety
 */
export class TextureManager {
  private static instance: TextureManager;
  private cache: Map<string, THREE.Texture> = new Map();
  private loader: THREE.TextureLoader;

  private constructor() {
    this.loader = new THREE.TextureLoader();
  }

  public static getInstance(): TextureManager {
    if (!TextureManager.instance) {
      TextureManager.instance = new TextureManager();
    }
    return TextureManager.instance;
  }

  /**
   * Mock implementation of getting a texture with quality awareness.
   * In the future, this would point to different NASA dataset URLs based on qualityPreset.
   */
  public getTexture(url: string, quality: 'low' | 'medium' | 'high' = 'high'): THREE.Texture {
    const cached = this.cache.get(`${url}_${quality}`);
    if (cached) return cached;

    // Simulate texture tiering logic
    // const targetUrl = this.resolveUrl(url, quality);
    const texture = this.loader.load(url);
    
    // Default optimized settings for space textures
    texture.anisotropy = 8;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    
    this.cache.set(`${url}_${quality}`, texture);
    return texture;
  }

  public dispose(url: string) {
    const texture = this.cache.get(url);
    if (texture) {
      texture.dispose();
      this.cache.delete(url);
    }
  }

  public clearCache() {
    this.cache.forEach(texture => texture.dispose());
    this.cache.clear();
  }
}

/**
 * React hook for using the TextureManager
 */
export function useGalaxiumTexture(url: string, quality: 'low' | 'medium' | 'high' = 'high') {
  // Currently using Drei's useTexture for suspense support, 
  // but wrapping it for future manager logic
  const texture = useTexture(url);
  
  // Future logic for KTX2 detection and fallback would go here
  
  return texture;
}
