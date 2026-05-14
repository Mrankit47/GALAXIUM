'use client';

import { useRenderStore } from '@/store/renderStore';
import { 
  EffectComposer, 
  Bloom, 
  Vignette, 
  ChromaticAberration, 
  Noise,
  ToneMapping,
  BrightnessContrast
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

/**
 * CinematicPostProcessing (Solar Rebirth Pass V2)
 * 
 * Reconfigured for deep space documentary realism.
 * - ACES Filmic Tone Mapping: Photorealistic highlight handling.
 * - Deep Exposure: 0.4 for rich blacks and high-contrast isolation.
 * - Sharp Bloom: Localized to extremely high luminance values.
 */
export function CinematicPostProcessing() {
  const { bloomIntensity, qualityPreset, isEmergencyMode } = useRenderStore();

  if (qualityPreset === 'low') {
    return null;
  }

  const isHighQuality = (qualityPreset === 'high' || qualityPreset === 'ultra') && !isEmergencyMode;

  const effects = (
    <>
      <Bloom 
        intensity={bloomIntensity * 0.7} 
        luminanceThreshold={0.97} // Only the Sun core and brightest stars bloom
        luminanceSmoothing={0.01} 
        mipmapBlur 
      />
      <BrightnessContrast 
        brightness={-0.08} // Crush mid-tones into blacks
        contrast={0.3} 
      />
      <ToneMapping 
        adaptive={true}
        resolution={256}
        middleGrey={0.6}
        maxLuminance={16.0}
        averageLuminance={1.0}
        adaptationRate={1.0}
      />
      <Vignette 
        eskil={false} 
        offset={0.35} 
        darkness={0.9} 
        blendFunction={BlendFunction.MULTIPLY} 
      />
      {isHighQuality && (
        <>
          <ChromaticAberration 
            offset={[0.0004, 0.0004] as any} 
            blendFunction={BlendFunction.NORMAL}
          />
          <Noise 
            opacity={0.03} 
            blendFunction={BlendFunction.OVERLAY} 
          />
        </>
      )}
    </>
  );

  return (
    <EffectComposer enableNormalPass={false} multisampling={0}>
      {effects}
    </EffectComposer>
  );
}
