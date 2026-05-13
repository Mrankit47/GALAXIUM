'use client';

/**
 * AudioManager (Scaffold)
 * 
 * Handles Web Audio API lifecycle and cinematic soundscapes.
 * Provides foundations for:
 * - Ambient procedural hums (using oscillators)
 * - Positional audio spatialization
 * - Cinematic transition whooshes
 */
export class AudioManager {
  private static instance: AudioManager;
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientOscillator: OscillatorNode | null = null;

  private constructor() {}

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public init() {
    if (typeof window === 'undefined' || this.audioContext) return;

    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.connect(this.audioContext.destination);
      this.masterGain.gain.value = 0.1; // Low default for safety

      this.startAmbientHum();
    } catch (e) {
      console.warn('[AudioManager] Failed to initialize AudioContext', e);
    }
  }

  private startAmbientHum() {
    if (!this.audioContext || !this.masterGain) return;

    // Layer 1: Deep Base Hum
    const osc1 = this.audioContext.createOscillator();
    const filter1 = this.audioContext.createBiquadFilter();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(55, this.audioContext.currentTime);
    filter1.type = 'lowpass';
    filter1.frequency.setValueAtTime(120, this.audioContext.currentTime);
    osc1.connect(filter1);
    filter1.connect(this.masterGain);

    // Layer 2: Harmonic "Living" Tone
    const osc2 = this.audioContext.createOscillator();
    const filter2 = this.audioContext.createBiquadFilter();
    const lfo = this.audioContext.createOscillator();
    const lfoGain = this.audioContext.createGain();

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(110, this.audioContext.currentTime);
    filter2.type = 'bandpass';
    filter2.frequency.setValueAtTime(200, this.audioContext.currentTime);
    filter2.Q.value = 5;

    lfo.frequency.value = 0.2;
    lfoGain.gain.value = 5;
    lfo.connect(lfoGain);
    lfoGain.connect(osc2.frequency);

    osc2.connect(filter2);
    filter2.connect(this.masterGain);

    lfo.start();
    osc1.start();
    osc2.start();
    
    this.ambientOscillator = osc1; // Reference for disposal
  }

  public setVolume(volume: number) {
    if (this.masterGain && this.audioContext) {
      this.masterGain.gain.setTargetAtTime(volume, this.audioContext.currentTime, 0.5);
    }
  }

  public playTransition() {
    if (!this.audioContext || !this.masterGain) return;
    
    // Procedural "Whoosh"
    const noise = this.audioContext.createBufferSource();
    const bufferSize = this.audioContext.sampleRate * 2;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    
    noise.buffer = buffer;
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(10, this.audioContext.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2000, this.audioContext.currentTime + 1);
    filter.frequency.exponentialRampToValueAtTime(10, this.audioContext.currentTime + 2);

    const gain = this.audioContext.createGain();
    gain.gain.setValueAtTime(0, this.audioContext.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 1);
    gain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 2);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }

  public playFocus() {
    if (!this.audioContext || !this.masterGain) return;

    // High-pitched scientific "Ping"
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, this.audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, this.audioContext.currentTime + 0.1);

    gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.5);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.audioContext.currentTime + 0.5);
  }
}
