# Galaxium Architecture & Implementation Walkthrough

> [!TIP]
> **Phase 1 & Phase 2 are Complete and Production-Ready**. The engine compiles perfectly via `npm run build` with zero TypeScript errors or SSR warnings. You can run `npm run dev` to experience the live universe.

## Phase 2: Procedural Universe & Cinematic Traversal (Latest)

Phase 2 evolved the engine from a static sandbox into a curated, documentary-style space exploration experience.

### 1. Scroll-Based Traversal & Transition Orchestration
We replaced static camera controls with a **Cinematic Spline Path** (`CatmullRomCurve3`). 
- As you scroll down the page, `useScrollStore` tracking smoothly interpolates your camera across a pre-defined path through deep space.
- The camera dynamically **banks (rolls)** into curves based on scroll velocity, providing a highly immersive drone-like flight feel.

### 2. Procedural Galaxy with Deterministic Seeding
Introduced `ProceduralGalaxy.tsx`, a massive math-driven particle system.
- Powered by a custom **Mulberry32 PRNG seed** (`src/core/math/prng.ts`). This guarantees that if you reload the page, the galaxies look identical—crucial for future persistent universe navigation.
- Uses Golden Ratio / Logarithmic spiral math to cluster tens of thousands of stars dynamically into core bulges, luminous arms, and subtle dust lanes.

### 3. Deep-Space Stratification & Star Streaking
The `InstancedStarfield` was upgraded into a true multi-layer volume.
- **Parallax Layers**: Stars are sorted into Foreground, Midground, and Background. Background stars are redshifted (deep purples/blues) simulating immense distances.
- **Warp/Streak Effect**: Scrolling rapidly stretches the foreground stars along the Z-axis dynamically based on velocity, giving a premium non-arcade sense of speed.

### 4. Observatory Focus Mode & UI Evolution
- **Holographic Labels**: `<Html>` elements from `@react-three/drei` now float next to celestial bodies. They feature a minimal, tracking-line aesthetic.
- **Focus Mode Blending**: Clicking a planet seamlessly interrupts the scroll path, slows ambient velocity, and pulls the camera into a stabilized orbit.
- **Scroll Tracker**: A sleek, vertical progress bar on the right side of the HUD tracks your absolute coordinate progress through the universe.

### 5. Cinematic Timing & Color Grading
- Introduced `timing.ts` to standardize acceleration/deceleration durations across Framer Motion and R3F components.
- Adjusted `@react-three/postprocessing` with **Adaptive Tone Mapping** and slight **Hue/Saturation** shifts, pulling away from saturated arcade colors to achieve a moody, HDR documentary feel.

---

## Phase 1: Foundation (Recap)

- **Engine Structure**: Next.js App Router, Tailwind v4, Zustand with `subscribeWithSelector`.
- **Base Components**: Standardized `CelestialBody` wrapper for hover pulses and interactions.
- **Shaders**: Procedural FBM nebulas, atmospheric rim-scattering, and volumetric cosmic fog.

## Next Steps

With the procedural pipeline, scroll traversal, and cinematic orchestration fully integrated, the engine is incredibly robust. Future phases could involve:
1. Connecting the `mockData.ts` to live NASA / ESA APIs to generate real star systems.
2. Building an interactive "Solar System / Orbit" layer where planets revolve around their local stars.
3. Implementing spatial KTX2 compressed high-res planetary textures.
