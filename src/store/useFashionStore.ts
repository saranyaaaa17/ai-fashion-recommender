import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Outfit } from '../types';

interface FashionStore {
  favorites: string[];
  recentSearches: string[];
  isDarkMode: boolean;
  toggleFavorite: (id: string) => void;
  addRecentSearch: (query: string) => void;
  toggleDarkMode: () => void;
}

export const useFashionStore = create<FashionStore>()(
  persist(
    (set) => ({
      favorites: [],
      recentSearches: [],
      isDarkMode: false,
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((favId) => favId !== id)
            : [...state.favorites, id],
        })),
      addRecentSearch: (query) =>
        set((state) => ({
          recentSearches: [
            query,
            ...state.recentSearches.filter((q) => q !== query),
          ].slice(0, 5),
        })),
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
    }),
    {
      name: 'fashion-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        recentSearches: state.recentSearches,
        isDarkMode: state.isDarkMode,
      }),
    }
  )
);
