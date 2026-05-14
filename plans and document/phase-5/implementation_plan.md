# Implementation Plan: Phase 5 - Discovery & Archive

We are evolving Galaxium into a living cosmic observatory with persistent discovery and deep-space phenomena.

## User Review Required

> [!IMPORTANT]
> **Persistence**: We will use `localStorage` to save your exploration history. This means your "discovered" planets will persist across browser refreshes.
> **Visual Intensity**: Gravitational lensing for black holes is GPU-intensive. We will integrate it with our adaptive performance system to ensure 60FPS.

## Proposed Changes

### 1. Exploration & Discovery Layer
- **[NEW] `src/store/explorationStore.ts`**:
  - Persistent state for `discoveredBodies`, `visitedHistory`, and `bookmarks`.
  - Logic for "First Discovery" reveal sequences.
- **[MODIFY] `src/store/universeStore.ts`**:
  - Integrate with `explorationStore` to trigger discovery logic on focus.

### 2. Deep Space Phenomena Engine
- **[NEW] `src/components/3d/bodies/BlackHole.tsx`**:
  - Custom shader-based gravitational lensing.
  - Volumetric accretion disk.
- **[NEW] `src/components/3d/bodies/Pulsar.tsx`**:
  - High-intensity beam particles and periodic light pulses.

### 3. Procedural Exoplanet System
- **[NEW] `src/services/nasa/ExoplanetProvider.ts`**:
  - Integration with NASA Exoplanet Archive.
- **[MODIFY] `src/components/3d/bodies/Planet.tsx`**:
  - Support for exotic planetary classes (Ice Giants, Super-Earths, Lava Worlds).

### 4. Observatory Archive UI
- **[NEW] `src/components/ui/ArchiveOverlay.tsx`**:
  - Searchable database of all celestial objects.
  - "Discovery Milestones" dashboard.
- **[NEW] `src/components/ui/DiscoveryNotification.tsx`**:
  - Premium, minimal notification for new object reveals.

### 5. Advanced Navigation
- **[MODIFY] `src/components/3d/CinematicCamera.tsx`**:
  - Support for "Travel History" jumps.
  - Smooth transitions between exoplanet systems.

## Verification Plan

### Automated Tests
- Verify `localStorage` persistence by simulating focus events and checking storage state.
- Test NASA Exoplanet API integration with fallback behavior.

### Manual Verification
- Confirm that "First Visit" cinematic triggers only once per object.
- Verify gravitational lensing distortion quality on various screen sizes.
- Test Archive search responsiveness with >50 objects.
