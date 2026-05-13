# Galaxium Phase 2 Tasks

- [ ] **Part 1: Core Engine & Deterministic Math**
  - [ ] Create `src/core/math/prng.ts` (Seeded Generator)
  - [ ] Create `src/core/math/timing.ts` (Cinematic Timing System)
  - [ ] Create `src/core/regionManager.ts` (Scene Layer Management)
  - [ ] Implement `src/store/scrollStore.ts` (Scroll & Inertia tracking)
  - [ ] Update `universeStore.ts` for Focus Mode observation states.

- [ ] **Part 2: Procedural Galaxy & LOD**
  - [ ] Create `ProceduralGalaxy.tsx` (Spiral Math, LOD, Instanced Points)
  - [ ] Integrate primary galaxy into `UniverseScene.tsx`
  - [ ] Update `SpaceNebula.tsx` and `CosmicDust.tsx` (Velocity/Scroll reactive)
  - [ ] Add `fogExp2` to `UniverseScene.tsx`

- [ ] **Part 3: Navigation, Camera & Environment**
  - [ ] Refactor `CinematicCamera.tsx` (Spline path, banking, focus transitions)
  - [ ] Refactor `InstancedStarfield.tsx` (Multi-layer depth, Parallax, Star Streaking)
  - [ ] Tune `CinematicPostProcessing.tsx` (Cinematic Color Grading)

- [ ] **Part 4: Interaction & UI Evolution**
  - [ ] Upgrade `CelestialBody.tsx` (Html labels, tactile hover, orbit prep)
  - [ ] Upgrade `HUDOverlay.tsx` (Dynamic targeting reticles, scroll tracker)

- [ ] **Part 5: Verification**
  - [ ] Build and Typescript strict check
  - [ ] Manual performance and visual review
