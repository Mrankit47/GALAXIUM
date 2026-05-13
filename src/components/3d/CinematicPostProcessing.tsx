'use client';

import { useRenderStore } from '@/store/renderStore';
import { 
  EffectComposer, 
  Bloom, 
  Vignette, 
  ChromaticAberration, 
  Noise,
  ToneMapping,
  HueSaturation
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

export function CinematicPostProcessing() {
  const { bloomIntensity, qualityPreset, isEmergencyMode } = useRenderStore();

  if (qualityPreset === 'low') {
    return null; // Disable post-processing on low tier
  }

  const isHighQuality = (qualityPreset === 'high' || qualityPreset === 'ultra') && !isEmergencyMode;

  if (!isHighQuality) {
    // Medium quality: core HDR and Bloom only
    return (
      <EffectComposer>
        <Bloom 
          intensity={bloomIntensity} 
          luminanceThreshold={0.8} 
          luminanceSmoothing={0.1} 
          mipmapBlur 
        />
        <Vignette 
          eskil={false} 
          offset={0.1} 
          darkness={1.1} 
          blendFunction={BlendFunction.NORMAL} 
        />
        <ToneMapping 
          adaptive={true}
          resolution={128}
          middleGrey={0.6}
          maxLuminance={16.0}
          averageLuminance={1.0}
          adaptationRate={1.0}
        />
      </EffectComposer>
    );
  }

  // High/Ultra quality: Full cinematic stack
  return (
    <EffectComposer>
      <Bloom 
        intensity={bloomIntensity} 
        luminanceThreshold={0.8} 
        luminanceSmoothing={0.1} 
        mipmapBlur 
      />
      <Vignette 
        eskil={false} 
        offset={0.1} 
        darkness={1.1} 
        blendFunction={BlendFunction.NORMAL} 
      />
      <HueSaturation
        hue={0.05} // Slight shift to blues/purples
        saturation={0.1} // Very subtle saturation boost
      />
      <ToneMapping 
        adaptive={true}
        resolution={256}
        middleGrey={0.6}
        maxLuminance={16.0}
        averageLuminance={1.0}
        adaptationRate={1.0}
      />
      <ChromaticAberration 
        offset={[0.001, 0.001] as any}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0}
      />
      <Noise 
        opacity={0.015} // Less noisy, more cinematic grain
        blendFunction={BlendFunction.OVERLAY} 
      />
    </EffectComposer>
  );
}
