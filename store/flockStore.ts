import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Hen, CoopElement, JournalEntry } from '../types';
import { MOCK_HENS, MOCK_COOP_ELEMENTS } from '../data/mockHens';

interface FlockState {
  // Données
  flockName: string;
  hens: Hen[];
  coopLayout: CoopElement[];
  onboardingDone: boolean;

  // Actions
  setFlockName: (name: string) => void;
  setCoopLayout: (layout: CoopElement[]) => void;
  markOnboardingDone: () => void;
  addHen: (hen: Hen) => void;
  updateHen: (id: string, partial: Partial<Hen>) => void;
  removeHen: (id: string) => void;
  addJournalEntry: (henId: string, entry: JournalEntry) => void;
  recordEgg: (henId: string) => void;
  resetToMock: () => void;
}

export const useFlockStore = create<FlockState>()(
  persist(
    (set) => ({
      flockName: 'Mon Poulailler',
      hens: MOCK_HENS,
      coopLayout: MOCK_COOP_ELEMENTS,
      onboardingDone: false,

      setFlockName: (name) => set({ flockName: name }),

      setCoopLayout: (layout) => set({ coopLayout: layout }),

      markOnboardingDone: () => set({ onboardingDone: true }),

      addHen: (hen) =>
        set((s) => ({ hens: [...s.hens, hen] })),

      updateHen: (id, partial) =>
        set((s) => ({
          hens: s.hens.map((h) => (h.id === id ? { ...h, ...partial } : h)),
        })),

      removeHen: (id) =>
        set((s) => ({ hens: s.hens.filter((h) => h.id !== id) })),

      addJournalEntry: (henId, entry) =>
        set((s) => ({
          hens: s.hens.map((h) =>
            h.id === henId
              ? { ...h, journalEntries: [entry, ...h.journalEntries] }
              : h
          ),
        })),

      recordEgg: (henId) =>
        set((s) => ({
          hens: s.hens.map((h) =>
            h.id === henId
              ? {
                  ...h,
                  eggs: h.eggs + 1,
                  status: 'a pondu' as const,
                  journalEntries: [
                    {
                      id: `je-${Date.now()}`,
                      date: new Date().toISOString().split('T')[0],
                      text: 'A pondu aujourd\'hui',
                      tag: 'ponte' as const,
                      henId,
                    },
                    ...h.journalEntries,
                  ],
                }
              : h
          ),
        })),

      resetToMock: () =>
        set({ hens: MOCK_HENS, coopLayout: MOCK_COOP_ELEMENTS, onboardingDone: false }),
    }),
    {
      name: 'gallinapp-flock',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
