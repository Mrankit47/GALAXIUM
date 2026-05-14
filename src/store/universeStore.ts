import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { UniverseState, BaseCelestialObject, ScaleLevel } from '@/core/types';
import { ScientificService } from '@/services/ScientificService';
import { useExplorationStore } from './explorationStore';
import { useCameraStore } from './cameraStore';

export interface UniverseActions {
  setCurrentFocus: (object: BaseCelestialObject | null) => void;
  navigateTo: (path: string[]) => void;
  setZoomLevel: (level: number) => void;
  setScaleLevel: (level: ScaleLevel) => void;
  setTransitioning: (isTransitioning: boolean) => void;
  setObservationMode: (isObserving: boolean) => void;
  loadScientificData: (id: string) => Promise<void>;
}

export const useUniverseStore = create<UniverseState & UniverseActions>()(
  subscribeWithSelector((set, get) => ({
    currentFocus: null,
    navigationPath: [],
    zoomLevel: 1,
    currentScaleLevel: 'universe',
    isTransitioning: false,
    isObservationMode: false,
    setCurrentFocus: (object) => {
      set({ 
        currentFocus: object, 
        isObservationMode: object !== null 
      });
      
      if (object) {
        // Persistent Discovery & History logic
        const exploration = useExplorationStore.getState();
        exploration.discover(object.id);
        exploration.addToHistory(object.id);

        // Sync Camera
        useCameraStore.getState().lookAt(object.position);

        if (object.type === 'Planet' || object.type === 'Star') {
          get().loadScientificData(object.id);
        }
      }
    },
    navigateTo: (path) => set({ navigationPath: path }),
    setZoomLevel: (level) => set({ zoomLevel: level }),
    setScaleLevel: (level) => set({ currentScaleLevel: level }),
    setTransitioning: (isTransitioning) => set({ isTransitioning }),
    setObservationMode: (isObserving) => set({ isObservationMode: isObserving }),

    loadScientificData: async (id: string) => {
      // Production-grade: ScientificService handles SWR and caching internally
      const data = await ScientificService.getBodyMetadata(id);
      if (!data) return;

      const current = get().currentFocus;
      // Ensure we only update if the user hasn't switched focus during the fetch
      if (current && current.id === id) {
        set({
          currentFocus: {
            ...current,
            scientificData: {
              gravity: data.gravity,
              discoveryDate: data.discoveryDate,
              discoveredBy: data.discoveredBy,
              massDisplay: data.mass ? `${data.mass.massValue}e${data.mass.massExponent} kg` : undefined,
              volumeDisplay: data.vol ? `${data.vol.volValue}e${data.vol.volExponent} km³` : undefined,
            }
          }
        });
      }
    }
  }))
);
