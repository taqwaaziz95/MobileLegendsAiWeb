"use client";

import { create } from "zustand";
import type { Hero } from "@/types";

interface CounterStore {
  selectedEnemies: Hero[];
  addEnemy: (hero: Hero) => void;
  removeEnemy: (heroId: string) => void;
  clearEnemies: () => void;
  isAnalyzing: boolean;
  setAnalyzing: (v: boolean) => void;
}

export const useCounterStore = create<CounterStore>((set) => ({
  selectedEnemies: [],
  addEnemy: (hero) =>
    set((state) => {
      if (state.selectedEnemies.find((h) => h.id === hero.id)) return state;
      if (state.selectedEnemies.length >= 5) return state;
      return { selectedEnemies: [...state.selectedEnemies, hero] };
    }),
  removeEnemy: (heroId) =>
    set((state) => ({
      selectedEnemies: state.selectedEnemies.filter((h) => h.id !== heroId),
    })),
  clearEnemies: () => set({ selectedEnemies: [] }),
  isAnalyzing: false,
  setAnalyzing: (v) => set({ isAnalyzing: v }),
}));
