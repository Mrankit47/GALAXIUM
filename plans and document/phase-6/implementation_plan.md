# Implementation Plan: Phase 6 - Final Polish & Public Showcase

We are transforming Galaxium into a world-class cinematic showcase.

## User Review Required

> [!IMPORTANT]
> **Onboarding**: We will replace the current simple loading screen with a high-fidelity "Observatory Activation" sequence.
> **Auto-Pilot Mode**: We will implement a "Showcase Mode" that automatically navigates the camera if the user is idle for more than 2 minutes.

## Proposed Changes

### 1. Cinematic Onboarding & Identity
- **[MODIFY] `src/components/ui/LoadingScreen.tsx`**:
  - Transform into a premium "Observatory Activation" sequence.
  - Add subtle logo animations and audio cues.
- **[NEW] `src/components/ui/IntroSequence.tsx`**:
  - A 10-second cinematic reveal that transitions from a "void" into the full Milky Way.

### 2. Guided Discovery & Showcase Mode
- **[NEW] `src/store/showcaseStore.ts`**:
  - Manage "Autopilot" and "Tour" states.
  - Logic for sequential navigation through major landmarks (Sol -> Earth -> Sagittarius A*).
- **[MODIFY] `src/components/3d/CinematicCamera.tsx`**:
  - Support for "Autopilot" curves.
  - Refined easing for ultra-smooth movement.

### 3. Public Showcase & SEO
- **[MODIFY] `src/app/layout.tsx`**:
  - Inject Open Graph metadata, SEO tags, and favicon support.
  - Implement mobile-safe viewport settings.
- **[NEW] `public/og-image.png`**:
  - Generate a premium cinematic social preview (via `generate_image`).

### 4. Final Performance & UX Polish
- **[MODIFY] `src/store/renderStore.ts`**:
  - Add "Showcase Quality" preset for 4K/Ultra-wide.
  - Refine mobile thermal protection logic.
- **[MODIFY] `src/components/ui/HUDOverlay.tsx`**:
  - Add "Autopilot" toggle and "Tour" controls.
  - Refine touch gestures for mobile accessibility.

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure production readiness.
- Verify meta tags using local inspection.

### Manual Verification
- Test the "Idle Autopilot" trigger.
- Confirm "Skip Intro" works seamlessly.
- Verify mobile safe-area (notch) support on various device profiles.
