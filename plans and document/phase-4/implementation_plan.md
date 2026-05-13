# Phase 4 Implementation Plan: Living Universe & Scientific Integration

We are evolving Galaxium into a fully responsive, data-driven cinematic experience.

## Proposed Changes

### 1. Data & Infrastructure Layer
- **NASA/ESA API Service**: Implement `src/lib/api/NasaService.ts` to fetch real celestial data (planetary characteristics, discovery history).
- **Zod Validation**: Ensure all external data is strictly typed.
- **Audio Engine Finalization**: Transition the `AudioManager` from a scaffold to a full procedural soundscape engine.

### 2. Living Planet System
- **Cloud Layers**: Add a secondary, rotating cloud mesh to planets with atmospheric data.
- **City Lights**: Implement emissive "Night Side" textures for Earth and inhabited worlds.
- **Gas Giant Storms**: Add animated texture offset logic for Jupiter-class planets.
- **Advanced Atmosphere**: Implement volumetric-style scattering using multi-pass Fresnel rendering.

### 3. Space Phenomena
- **Asteroid Belt**: Create a GPU-instanced asteroid system using `InstancedMesh` for performance.
- **Cinematic Lighting**: Add solar flares (lens flare foundation) and HDR-inspired exposure adaptation in the `CinematicCamera`.

### 4. Responsive UI & HUD
- **Adaptive HUD**: Refactor `HUDOverlay.tsx` with Tailwind's responsive utilities and Framer Motion for intelligent layout shifting.
- **Touch Support**: Implement gesture-based orbit controls for mobile users.

### 5. Performance Optimization
- **Dynamic LOD**: Refine the distance-based geometry scaling.
- **Mobile Tiering**: Auto-disable heavy post-processing on mobile GPUs via the `renderStore`.

## Verification Plan
- **Build Verification**: Run `npm run build`.
- **Responsive Testing**: Verify UI layout across multiple viewport sizes.
- **API Reliability**: Ensure graceful fallback to mock data if API limits are reached.
