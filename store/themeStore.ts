import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeType } from '../types';

interface ThemeState {
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'memphis',
      setTheme: (t) => set({ theme: t }),
    }),
    {
      name: 'gallinapp-theme',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
