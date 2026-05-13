# Galaxium — Cinematic 3D Universe Exploration Platform

## Background & Context

This plan defines the foundational architecture for **Galaxium**, a production-grade, cinematic 3D universe exploration engine. This is a fresh build in an empty workspace (`c:\Users\Ankit\OneDrive\Desktop\GALAXIUM`).

> [!IMPORTANT]
> A previous attempt to build Galaxium was made in a scratch directory. This plan incorporates all lessons learned from that attempt — including R3F TypeScript pitfalls (geometry vs mesh prop placement), SSR hydration issues with `'use client'` directives, and Vercel build compatibility. This build starts clean and avoids all previously encountered issues.

---

## User Decisions & Constraints

> [!NOTE]
> Based on your feedback:
> 1. **Package Manager**: `npm` will be used for all dependency management.
> 2. **NASA Data Integration**: Phase 1 will use structured mock scientific data. Real NASA/ESA integrations will be added once the foundation is stable.
> 3. **Deployment Target**: Vercel. All R3F components will be SSR-safe, and hydration mismatches will be strictly avoided.

---

## Proposed Architecture

### High-Level System Diagram

```mermaid
graph TB
    subgraph "Next.js App Router"
        A["layout.tsx<br/>(Fonts, Metadata, Global CSS)"]
        B["page.tsx<br/>('use client' — Canvas Host)"]
    end

    subgraph "UI Layer (Framer Motion)"
        C["LoadingScreen"]
        D["HUDOverlay"]
        E["EntryAnimation"]
    end

    subgraph "3D Engine (React Three Fiber)"
        F["UniverseScene<br/>(Master Compositor)"]
        G["CinematicCamera"]
        H["InstancedStarfield"]
        I["FloatingParticles"]
        J["SpaceNebula (×3)"]
        K["SpaceLighting"]
        L["CinematicPostProcessing"]
        M["DebugOverlay"]
        Z["BaseCelestialObject<br/>(Interactive Foundation)"]
    end

    subgraph "Core Engine"
        N["Universe Hierarchy Types"]
        O["Scale & Coordinate System"]
        P["Celestial Object Schemas (Zod)"]
    end

    subgraph "State (Zustand)"
        Q["universeStore"]
        R["renderStore"]
        S["cameraStore"]
    end

    subgraph "Shader Library (GLSL)"
        T["nebula.glsl.ts"]
        U["starGlow.glsl.ts"]
        V["atmosphere.glsl.ts"]
        W["cosmicDust.glsl.ts"]
    end

    subgraph "Audio & Assets (Prep)"
        X["audioEngine (Hooks)"]
        Y["texturePipeline (KTX2/Basis)"]
    end

    A --> B
    B --> C & D & F
    F --> G & H & I & J & K & L & M & Z
    F -.-> Q & R & S
    J -.-> T
    H -.-> U
    L -.-> V & W
    G -.-> S
    H -.-> R
```

---

## Directory Structure

```
GALAXIUM/
├── public/
│   ├── fonts/                      # Self-hosted font files (if needed)
│   ├── textures/                   # Future texture datasets (NASA)
│   │   ├── low-res/                # Initial load / mobile tier
│   │   └── high-res/               # Cinematic desktop tier
│   └── audio/                      # Future ambient/spatial audio
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout — fonts, metadata, global CSS
│   │   ├── page.tsx                # Main entry — Canvas host ('use client')
│   │   └── globals.css             # Design system tokens + base styles
│   │
│   ├── core/                       # Engine core — pure logic, no React
│   │   ├── types.ts                # Universe hierarchy interfaces
│   │   ├── schemas.ts              # Zod validation schemas
│   │   ├── constants.ts            # Scale factors, rendering constants
│   │   ├── utils.ts                # Math utilities (lerp, clamp, remap)
│   │   └── mockData.ts             # Phase 1 structured scientific data
│   │
│   ├── components/
│   │   ├── 3d/                     # All R3F scene components
│   │   │   ├── base/               # Reusable base components
│   │   │   │   └── CelestialBody.tsx # Base for all interactive objects
│   │   │   ├── UniverseScene.tsx   # Master scene compositor
│   │   │   ├── CinematicCamera.tsx # Smooth floating camera system
│   │   │   ├── InstancedStarfield.tsx # Millions-feeling starfield
│   │   │   ├── FloatingParticles.tsx  # Ambient dust/particles
│   │   │   ├── SpaceNebula.tsx     # Procedural nebula volumes
│   │   │   ├── SpaceLighting.tsx   # Multi-light cinematic rig
│   │   │   ├── CosmicDust.tsx      # Layered depth dust clouds
│   │   │   ├── CinematicPostProcessing.tsx # Bloom, vignette, grain
│   │   │   └── DebugOverlay.tsx    # Dev-only perf HUD
│   │   │
│   │   └── ui/                     # 2D overlay components
│   │       ├── LoadingScreen.tsx   # Cinematic entry sequence
│   │       ├── HUDOverlay.tsx      # Glassmorphic HUD
│   │       └── EntryAnimation.tsx  # Immersive fade-in transition
│   │
│   ├── lib/                        # Shared utilities & systems
│   │   ├── shaders/                # GLSL shader modules
│   │   │   ├── nebula.glsl.ts
│   │   │   ├── starGlow.glsl.ts
│   │   │   ├── atmosphere.glsl.ts
│   │   │   ├── cosmicDust.glsl.ts
│   │   │   └── index.ts            # Barrel export
│   │   │
│   │   ├── audio/                  # Audio engine architecture prep
│   │   │   ├── useAudioEngine.ts   # Future spatial/ambient audio hook
│   │   │   └── audioStore.ts       # Audio state management prep
│   │   │
│   │   ├── textures/               # Texture pipeline preparation
│   │   │   └── useTextureLoader.ts # Future KTX2/Basis aware loader
│   │   │
│   │   ├── hooks/                  # Custom React hooks
│   │   │   ├── useAnimationFrame.ts
│   │   │   └── useAdaptivePerformance.ts
│   │   │
│   │   └── motion/                 # GSAP + Framer Motion presets
│   │       └── presets.ts          # Reusable animation configs
│   │
│   └── store/                      # Zustand state management
│       ├── universeStore.ts        # Navigation, hierarchy state
│       ├── renderStore.ts          # Quality presets, adaptive DPR
│       └── cameraStore.ts          # Camera target, transition state
│
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── package.json
```

---

## Proposed Changes (New Architecture Systems)

### Phase 2: Core Engine Extensions (`src/core/`)

#### [NEW] [mockData.ts](file:///c:/Users/Ankit/OneDrive/Desktop/GALAXIUM/src/core/mockData.ts)
- Structured mock data mirroring future NASA/ESA API structures.
- Contains nested JSON schemas for Universe -> Galaxies -> Solar Systems -> Planets.
- Will be used to populate the UI and scene until real API integration.

### Phase 3: Texture Pipeline Prep (`src/lib/textures/`)

#### [NEW] [useTextureLoader.ts](file:///c:/Users/Ankit/OneDrive/Desktop/GALAXIUM/src/lib/textures/useTextureLoader.ts)
- Wrapper hook for `@react-three/drei`'s `useTexture` / `useKTX2`.
- Architecture will support quality tiers based on `renderStore` (loading low-res first, then swapping to high-res).
- Ready for future KTX2/Basis Universal compressed textures for optimized Vercel bandwidth.

### Phase 4: Audio Engine Prep (`src/lib/audio/`)

#### [NEW] [useAudioEngine.ts](file:///c:/Users/Ankit/OneDrive/Desktop/GALAXIUM/src/lib/audio/useAudioEngine.ts)
- Architecture placeholder for spatial audio and ambient cinematic score.
- Interfaces for managing categories: Ambient, UI (Hover/Click), Positional (Planetary glow hums).

#### [NEW] [audioStore.ts](file:///c:/Users/Ankit/OneDrive/Desktop/GALAXIUM/src/lib/audio/audioStore.ts)
- Zustand slice for global volume, muting, and active audio tracks.

### Phase 5: Reusable Celestial Component (`src/components/3d/base/`)

#### [NEW] [CelestialBody.tsx](file:///c:/Users/Ankit/OneDrive/Desktop/GALAXIUM/src/components/3d/base/CelestialBody.tsx)
- Reusable React Three Fiber component foundation for all celestial objects (Planets, Stars, Moons).
- Standardized implementation for:
  - **Hover Interactions**: Scale pulsing and glow intensity increase.
  - **Selection State**: Click to update `universeStore.currentFocus`.
  - **Metadata Attachment**: Passing `BaseCelestialObject` data to trigger UI updates.
  - **Transition Targets**: Stable world coordinates for the `CinematicCamera` to lerp towards.
  - **Visuals**: Wrapper for inner geometry, outer atmospheric glow (using `atmosphere.glsl.ts`), and placeholder shadow mapping.

*(The rest of the phases from the previous plan apply exactly as defined: Shader Library, 3D Scene Components, UI Overlay Components, Application Shell, Hooks & Presets.)*

---

## Engineering Standards

> [!IMPORTANT]
> These standards apply to EVERY file created in this project:

| Standard | Requirement |
|---|---|
| **TypeScript** | `strict: true`, no `any` types, all interfaces explicitly defined |
| **R3F Safety** | All `'use client'` directives, transformation props only on mesh/group/points |
| **SSR Compatibility** | No `window`/`document` access at module level, dynamic imports where needed, Vercel-ready |
| **Memory Management** | `useEffect` cleanup for all subscriptions, disposal of Three.js objects |
| **Performance** | `memo` on all scene components, `useMemo` for geometry/materials, zero per-frame allocation |
| **Modularity** | Each component is self-contained, configurable via props and/or store |
| **Naming** | PascalCase components, camelCase functions, SCREAMING_SNAKE constants |

---

## Verification Plan

### Automated Tests

```bash
# 1. TypeScript strict compilation
npx tsc --noEmit

# 2. ESLint compliance
npx next lint

# 3. Production build (Vercel compatibility)
npm run build
```

### Manual Verification (Browser)

| Check | Expected Result |
|---|---|
| Loading screen appears | Animated title, progress bar, smooth fade-out after ~3s |
| Starfield renders | Thousands of stars with color/size variation, slow rotation |
| Nebula visible | 2-3 colored nebula clouds at different depths, slowly drifting |
| Floating particles | Ambient dust particles creating atmospheric depth |
| Camera drift | Smooth, organic floating motion without any jitter |
| Postprocessing | Subtle bloom on bright stars, vignette at edges, film grain texture |
| HUD overlay | Glassmorphic elements visible over the 3D scene |
| Performance | Stable 60fps on modern hardware, no memory leaks |
| Console | No errors, no warnings, no hydration mismatches |

### Browser Recording

- I will use the browser tool to navigate to `localhost:3000`, wait for loading, and capture a recording of the complete entry sequence + scene rendering.

---

## Implementation Order

```mermaid
gantt
    title Galaxium Build Phases
    dateFormat X
    axisFormat %s

    section Init
    Create Next.js project          :a1, 0, 1
    Install dependencies            :a2, 1, 2
    Configure TS, Tailwind, ESLint  :a3, 2, 3

    section Core
    Types + Schemas + Constants     :b1, 3, 4
    Mock Data Generation            :b2, 3, 4

    section Architecture Prep
    Texture Pipeline Scaffolding    :c1, 4, 5
    Audio Engine Scaffolding        :c2, 4, 5

    section State
    Zustand stores (×4)             :d1, 5, 6

    section Shaders
    All GLSL modules                :e1, 5, 6

    section 3D Components
    Base CelestialComponent         :f0, 6, 7
    CinematicCamera                 :f1, 6, 7
    InstancedStarfield              :f2, 6, 7
    FloatingParticles               :f3, 6, 7
    SpaceNebula                     :f4, 6, 7
    CosmicDust                      :f5, 6, 7
    SpaceLighting                   :f6, 6, 7
    CinematicPostProcessing         :f7, 7, 8
    DebugOverlay                    :f8, 7, 8
    UniverseScene                   :f9, 8, 9

    section UI
    LoadingScreen                   :g1, 7, 8
    HUDOverlay                      :g2, 7, 8
    EntryAnimation                  :g3, 8, 9

    section App Shell
    globals.css                     :h1, 3, 4
    layout.tsx                      :h2, 9, 10
    page.tsx                        :h3, 9, 10

    section Hooks
    Custom hooks + presets          :i1, 6, 7

    section Verify
    TypeScript build                :j1, 10, 11
    Browser test + recording        :j2, 11, 12
```

---

> [!NOTE]
> Please review the updated plan with the final micro-architecture improvements added. If you are ready, approve the plan and I will begin the initialization process.
