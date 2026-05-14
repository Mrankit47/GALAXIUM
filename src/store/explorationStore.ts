import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

/**
 * ExplorationState
 * 
 * Manages persistent discovery and traversal history.
 * Tracks visited celestial bodies and user bookmarks.
 */
interface ExplorationState {
  discoveredIds: string[];
  bookmarks: string[];
  history: string[];
  lastDiscovery: string | null;
  
  // Actions
  discover: (id: string) => boolean; // Returns true if it was a new discovery
  toggleBookmark: (id: string) => void;
  addToHistory: (id: string) => void;
  clearHistory: () => void;
  navigateToBookmark: (id: string) => void;
}

export const useExplorationStore = create<ExplorationState>()(
  persist(
    (set, get) => ({
      discoveredIds: [],
      bookmarks: [],
      history: [],
      lastDiscovery: null,

      /**
       * Marks a body as discovered.
       * Triggers cinematic reveal logic if it's the first visit.
       */
      discover: (id) => {
        const isNew = !get().discoveredIds.includes(id);
        if (isNew) {
          set((state) => ({
            discoveredIds: [...state.discoveredIds, id],
            lastDiscovery: id
          }));
        }
        return isNew;
      },

      /**
       * Toggles bookmark status for a location.
       */
      toggleBookmark: (id) => {
        set((state) => ({
          bookmarks: state.bookmarks.includes(id)
            ? state.bookmarks.filter((b) => b !== id)
            : [...state.bookmarks, id],
        }));
      },

      /**
       * Adds a location to the chronological exploration history.
       */
      addToHistory: (id) => {
        set((state) => ({
          history: [id, ...state.history.filter((h) => h !== id)].slice(0, 50),
        }));
      },

      /**
       * Wipes the local travel log.
       */
      clearHistory: () => set({ history: [] }),

      /**
       * Navigates to a bookmarked location.
       * This will trigger the universe store to focus on the celestial body.
       */
      navigateToBookmark: (id) => {
        // Import dynamically to avoid circular dependency
        Promise.all([
          import('@/store/universeStore'),
          import('@/core/mockData')
        ]).then(([{ useUniverseStore }, { mockUniverseData }]) => {
          const store = useUniverseStore.getState();
          const celestialObject = mockUniverseData.find(obj => obj.id === id);
          if (celestialObject) {
            store.setCurrentFocus(celestialObject);
          }
        });
      },
    }),
    {
      name: 'galaxium-exploration-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
