import { useEffect } from 'react';
import { useAudioStore } from './audioStore';
import { AudioManager } from './AudioManager';

export type AudioCategory = 'ambient' | 'ui' | 'positional';

export function useAudioEngine() {
  const { isMuted, globalVolume } = useAudioStore();
  const manager = AudioManager.getInstance();

  useEffect(() => {
    // Initialize audio on first interaction or mount
    manager.init();
  }, [manager]);

  useEffect(() => {
    manager.setVolume(isMuted ? 0 : globalVolume * 0.3);
  }, [isMuted, globalVolume, manager]);

  const playSound = (id: string, category: AudioCategory, position?: [number, number, number]) => {
    if (isMuted) return;
    
    if (id === 'select') manager.playFocus();
    if (category === 'ambient') manager.playTransition();
    
    console.log(`[AudioEngine] Playing ${id} in category ${category} at`, position);
  };

  const stopSound = (id: string) => {
    // Architecture Prep: Stop playing track
  };

  return { playSound, stopSound };
}
