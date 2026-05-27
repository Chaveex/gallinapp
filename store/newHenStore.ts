import { create } from 'zustand';
import { CrestType, PatternType, HenAge } from '../types';
import { COLORS } from '../constants/tokens';

interface NewHenState {
  name: string;
  breed: string;
  color: string;
  crest: CrestType;
  beak: string;
  pattern: PatternType;
  accent: string;
  age: HenAge;
  position: { x: number; y: number } | null;

  setName: (v: string) => void;
  setBreed: (v: string) => void;
  setColor: (v: string) => void;
  setCrest: (v: CrestType) => void;
  setBeak: (v: string) => void;
  setPattern: (v: PatternType) => void;
  setAccent: (v: string) => void;
  setAge: (v: HenAge) => void;
  setPosition: (pos: { x: number; y: number }) => void;
  reset: () => void;
}

const DEFAULTS = {
  name: '',
  breed: 'Marans',
  color: '#ffffff',
  crest: 'simple' as CrestType,
  beak: COLORS.yellow,
  pattern: null as PatternType,
  accent: COLORS.pink,
  age: '1-2 ans' as HenAge,
  position: null,
};

export const useNewHenStore = create<NewHenState>()((set) => ({
  ...DEFAULTS,
  setName:     (v) => set({ name: v }),
  setBreed:    (v) => set({ breed: v }),
  setColor:    (v) => set({ color: v }),
  setCrest:    (v) => set({ crest: v }),
  setBeak:     (v) => set({ beak: v }),
  setPattern:  (v) => set({ pattern: v }),
  setAccent:   (v) => set({ accent: v }),
  setAge:      (v) => set({ age: v }),
  setPosition: (pos) => set({ position: pos }),
  reset:       () => set(DEFAULTS),
}));
