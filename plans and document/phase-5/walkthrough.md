# Walkthrough: Phase 5 - Discovery & Archive

Galaxium has evolved from a cinematic viewer into a persistent interactive discovery platform. This phase adds depth, memory, and high-fidelity deep-space phenomena.

## 1. Persistent Discovery System
Your exploration now has consequence and memory.
- **`explorationStore`**: Uses `localStorage` to persist your journey.
- **Discovery Notifications**: When you encounter a celestial body for the first time, a cinematic holographic reveal is triggered.
- **History & Bookmarks**: Track your 50 most recent locations and save your favorite cosmic landmarks for instant return.

## 2. Deep Space Phenomena
We've introduced advanced cosmic anomalies with specialized rendering:
- **Sagittarius A* (Black Hole)**: Features real-time **Gravitational Lensing** using `MeshTransmissionMaterial` to distort the background starfield. Includes a procedural, animated accretion disk.
- **Crab Pulsar**: A high-intensity neutron star with rapid rotation, periodic light pulses, and volumetric relativistic jets (beams).

## 3. NASA Exoplanet Archive
The scientific data layer now extends beyond our solar system.
- **`ExoplanetProvider`**: Integrates with the NASA Exoplanet Archive (TAP) to fetch real confirmed exoplanets.
- **Normalized Mapping**: Real-world data like discovery year, mass, and radius are injected into the engine's data cards.

## 4. Observatory Archive UI
A new, high-fidelity searchable database accessible via the "Database" icon in the HUD.
- **Unified Catalog**: Search and filter through all discovered and unknown celestial bodies.
- **Milestone Tracking**: Review your discovery logs and travel history in a futuristic console interface.
- **Scientific Depth**: Direct access to scientific archives for every cataloged object.

---

**Galaxium is now a living, persistent universe explorer.**
Discovery and scientific authenticity are now at the heart of the experience.
