import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '../utils'

export const useDashboardStore = create(
  persist(
    (set) => ({
      mobileSidebarOpen: false,
      globalSearch: '',
      lastVisitedPage: '/',
      setMobileSidebarOpen: (mobileSidebarOpen) => set({ mobileSidebarOpen }),
      setGlobalSearch: (globalSearch) => set({ globalSearch }),
      setLastVisitedPage: (lastVisitedPage) => set({ lastVisitedPage }),
    }),
    {
      name: STORAGE_KEYS.lastVisitedPage,
      partialize: (state) => ({ lastVisitedPage: state.lastVisitedPage }),
    },
  ),
)
