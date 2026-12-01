import { create } from 'zustand';

export const useDashboardStore = create((set) => ({
  theme: 'light',
  search: '',
  minGdp: '0',
  sortBy: 'name_asc',
  favorites: [],
  chartType: 'bar',

  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  setSearch: (search) => set({ search }),
  setMinGdp: (minGdp) => set({ minGdp }),
  setSortBy: (sortBy) => set({ sortBy }),
  setChartType: (chartType) => set({ chartType }),
  
  toggleFavorite: (countryCode) => set((state) => ({
    favorites: state.favorites.includes(countryCode)
      ? state.favorites.filter(id => id !== countryCode)
      : [...state.favorites, countryCode]
  })),

  resetFilters: () => set({ search: '', minGdp: '0', sortBy: 'name_asc' }),
}));