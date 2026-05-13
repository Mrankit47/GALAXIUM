# Galaxium Phase 2 — Procedural Universe & Cinematic Traversal

## Background & Context

With the Phase 1 foundation stable, Phase 2 evolves Galaxium into a living, procedural universe. The focus shifts to deep spatial immersion, scroll-based cinematic traversal along a spline path, procedural galaxy generation centered on one primary majestic galaxy, and AAA-quality interactive mechanics inspired by high-end documentaries.

---

## User Decisions & Directives

> [!NOTE]
> 1. **Scroll Mechanics**: Navigation will use a cinematic **spline-based path** through the universe, providing a curated documentary feel rather than simple Z-axis sliding.
> 2. **Galaxy Focus**: The generation will focus on **one primary cinematic galaxy** first, with additional distant galaxies acting as atmospheric background depth elements.

---

## Proposed Architecture Updates

### 1. Scroll-Based Cinematic Travel & Transition Orchestration
We will implement a custom scroll-driven navigation system that interpolates the camera along a cinematic path, preserving the existing multi-axis drift mechanics, while adding travel orchestration.

#### [NEW] `src/store/scrollStore.ts`
- Tracks normalized scroll progress (0 to 1).
- Includes inertia and damping for buttery-smooth stopping and starting.
- Exposes `scrollVelocity` to drive dynamic visual effects.
- **Transition Orchestration**: Manages travel state (accelerating, cruising, decelerating) to blend velocities smoothly and avoid abrupt jumps.

#### [MODIFY] `src/components/3d/CinematicCamera.tsx`
- **Spline Path Interpolation**: Evaluates position along a `THREE.CatmullRomCurve3`.
- **Dynamic Offsets & Banking**: Integrates sinusoidal drift and adds subtle camera banking (roll) during high-velocity curved traversal.
- **Focus Mode Blending**: When entering Focus Mode, the camera gracefully diverges from the scroll path to enter a stabilized, cinematic orbit around the target.

### 2. Procedural Galaxy System with Deterministic Seeding
A scalable, math-driven particle system capable of rendering massive spiral structures.

#### [NEW] `src/core/math/prng.ts`
- Implements a seeded pseudo-random number generator (e.g., mulberry32) ensuring reproducible galaxy layouts and future persistent universe regions.

#### [NEW] `src/components/3d/ProceduralGalaxy.tsx`
- **Core Mechanics**: Uses Golden Ratio / Logarithmic spiral math, fed by the seeded PRNG, to position thousands of `<Points>`.
- **LOD Preparation**: Implements adaptive particle counts based on camera distance to maintain performance. Distant galaxies render as simplified glowing volumes.
- **Visuals**: Dense glowing core, layered particle arms, and darker interpolating dust lanes.

### 3. Multi-Layer Star Depth & Velocity Effects
Upgrading the starfield into a dynamic deep-space environment.

#### [MODIFY] `src/components/3d/InstancedStarfield.tsx`
- **Stratification**: 3 distinct layers (Background, Midground, Foreground).
- **Parallax & Color Temp**: Background stars shift towards deep reds/blues with immense parallax depth.
- **Star Streak / Warp System**: Subtly elongates star scales along the velocity vector during faster scroll movement, creating a premium, non-arcade motion blur effect.

### 4. Celestial Object Interaction & Focus Mode Experience
Upgrading `CelestialBody` to feel highly interactive, tactile, and premium.

#### [MODIFY] `src/components/3d/base/CelestialBody.tsx`
- **Floating Labels**: Diegetic, holographic `<Html>` labels that track the object and gently drift with inertia.
- **Interaction Feedback**: Soft hover easing, subtle scale pulsing, and glow interpolation.
- **Solar System Prep**: Establishes parent-child transform architecture (e.g., moons orbiting planets) using `THREE.Group` hierarchies and orbital path math utilities.

#### [MODIFY] `src/store/universeStore.ts` (Focus Mode Upgrade)
- Triggers a true cinematic observation state: ambient motion slows down, travel velocity decelerates gracefully, and object reveals are timed perfectly.

### 5. Universe Atmosphere & Cinematic Color Grading
Deepening the volumetric feel of the cosmos.

#### [MODIFY] `src/components/3d/UniverseScene.tsx`
- **Scene Fog**: Add exponential Three.js fog (`<fogExp2>`) matching the deep space color to fade out distant objects realistically.

#### [MODIFY] `src/components/3d/CinematicPostProcessing.tsx`
- **Color Grading System**: Introduces subtle tone balancing using a custom LUT or Hue/Saturation effects to achieve deep space HDR contrast. Limits oversaturated sci-fi colors in favor of moody, atmospheric blue/purple grading.

#### [MODIFY] `src/components/3d/CosmicDust.tsx`
- Links shader movement speed to the `scrollVelocity` so dust rushes past the camera during fast traversal.

### 6. UI Experience Evolution
Upgrading the HUD into a more immersive futuristic interface.

#### [MODIFY] `src/components/ui/HUDOverlay.tsx`
- **Dynamic Reticles**: Animated, motion-reactive targeting UI that locks on when an object is focused.
- **Scroll Tracker**: A minimal progress bar tracking the documentary journey through the spline path.

### 7. Cinematic Timing System
A reusable timing library to ensure all transitions feel unified and intentional.

#### [NEW] `src/core/math/timing.ts`
- **Standardized Durations**: Defines `TRAVEL_ACCELERATION`, `FOCUS_TRANSITION`, and `CAMERA_SETTLE` timings.
- **Easing Curves**: Export reusable cinematic easing functions (e.g., `easeInOutExpo`, `easeOutQuart`) for use in both Framer Motion and Three.js `useFrame` interpolations.

### 8. Scene Layer Management Preparation
Architecture for future expansion into massive universe regions.

#### [NEW] `src/core/regionManager.ts`
- **Region Segmentation**: Establish interfaces for spatial partitioned zones (Octree or Grid prep).
- **Activation Zones**: Logic placeholders for activating/deactivating procedural generation based on camera proximity to support infinite expansion.

---

## Engineering & Performance Safety Rules

> [!CAUTION]
> To maintain the AAA smoothness during procedural rendering:
> - **Zero allocations in `useFrame`**: No instantiation of `new THREE.Vector3()` or `new THREE.Color()` inside the render loop. All vectors must be pre-allocated or module-scoped.
> - **Reusable Buffers**: Geometry attributes must be updated in place (`needsUpdate = true`).
> - **LOD Awareness**: Off-screen or distant procedural elements must pause updates or reduce complexity.

---

## Implementation Order

### Part 1: Core Engine & Deterministic Math
1. Create `prng.ts` and update `utils.ts` with spline/orbit math.
2. Implement `scrollStore.ts` with inertia and velocity tracking.

### Part 2: Procedural Galaxy & LOD
1. Build `ProceduralGalaxy.tsx` with seeded generation and LOD distance checks.
2. Integrate the primary galaxy into `UniverseScene.tsx`.

### Part 3: Navigation, Camera, & Atmosphere
1. Update `CinematicCamera.tsx` with spline interpolation, camera banking, and seamless focus-mode branching.
2. Refactor `InstancedStarfield.tsx` to include multi-layer depth, parallax, and velocity-based star streaking.
3. Enhance `CosmicDust.tsx` and scene fog.

### Part 4: Interaction, UI & Color Grading
1. Upgrade `CelestialBody.tsx` with parent-child orbital prep, tactile feedback, and holographic `<Html>` labels.
2. Update `HUDOverlay.tsx` with dynamic targeting reticles.
3. Tune `CinematicPostProcessing.tsx` for documentary-style color grading.

---

## Verification Plan

- **Performance Check**: FPS must remain stable at 60fps on high preset. Memory profiling to ensure zero leak allocations in `useFrame`.
- **Cinematic Feel**: Scrolling must trigger smooth camera movement along the spline, with velocity-based star streaks and correct camera banking.
- **Procedural Stability**: Refreshing the page must generate the exact same galaxy layout (verifying the seeded PRNG).

> [!NOTE]
> Please review this updated Phase 2 plan. If the architecture and production standards meet your requirements, approve the plan and we will begin execution!
