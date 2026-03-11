import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { PreferenceTone } from '../lib/recommender';

export type PrimarySpace = 'Dormitorio' | 'Trabajo' | 'Sala';

type AppState = {
  dob: string;
  lifePath: number | null;
  preferenceTone: PreferenceTone;
  primarySpace: PrimarySpace;
  history: string[];
  mapCompleted: string[];
  setDob: (value: string) => void;
  setLifePath: (value: number | null) => void;
  setPreferenceTone: (value: PreferenceTone) => void;
  setPrimarySpace: (value: PrimarySpace) => void;
  addHistory: (cardIds: string[]) => void;
  markMapComplete: (cardId: string) => void;
  resetMapProgress: () => void;
};

const MAX_HISTORY = 20; // Keep the history short so recommendations stay fresh.

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      dob: '',
      lifePath: null,
      preferenceTone: 'gentle',
      primarySpace: 'Dormitorio',
      history: [],
      mapCompleted: [],
      setDob: (value) => set({ dob: value }),
      setLifePath: (value) => set({ lifePath: value }),
      setPreferenceTone: (value) => set({ preferenceTone: value }),
      setPrimarySpace: (value) => set({ primarySpace: value }),
      addHistory: (cardIds) => {
        const current = get().history;
        let next = [...current];
        cardIds.forEach((id) => {
          next = next.filter((existing) => existing !== id);
          next.unshift(id);
        });
        set({ history: next.slice(0, MAX_HISTORY) });
      },
      markMapComplete: (cardId) => {
        const current = get().mapCompleted;
        if (current.includes(cardId)) {
          return;
        }
        set({ mapCompleted: [...current, cardId] });
      },
      resetMapProgress: () => set({ mapCompleted: [] }),
    }),
    {
      name: 'before-moving-anything',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
