import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { UniverseState, BaseCelestialObject, ScaleLevel } from '@/core/types';
import { NasaService } from '@/lib/api/NasaService';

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
      
      // Auto-trigger scientific data load if it's a planet/star
      if (object && (object.type === 'Planet' || object.type === 'Star')) {
        get().loadScientificData(object.id);
      }
    },
    navigateTo: (path) => set({ navigationPath: path }),
    setZoomLevel: (level) => set({ zoomLevel: level }),
    setScaleLevel: (level) => set({ currentScaleLevel: level }),
    setTransitioning: (isTransitioning) => set({ isTransitioning }),
    setObservationMode: (isObserving) => set({ isObservationMode: isObserving }),

    loadScientificData: async (id: string) => {
      const data = await NasaService.getBodyData(id);
      if (!data) return;

      const current = get().currentFocus;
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
