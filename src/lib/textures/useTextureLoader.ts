import { useTexture } from '@react-three/drei';

export type TextureTier = 'low' | 'high';

export function useTextureLoader(path: string, tier: TextureTier = 'high') {
  // Architecture Prep: 
  // Future KTX2 / Basis loading logic can go here.
  // For now, we wrap default useTexture to allow seamless upgrades.
  
  // Simulated tier logic (if we had different URLs for low/high res)
  // const finalPath = tier === 'low' ? path.replace('.jpg', '_low.jpg') : path;
  
  const texture = useTexture(path);
  return texture;
}
