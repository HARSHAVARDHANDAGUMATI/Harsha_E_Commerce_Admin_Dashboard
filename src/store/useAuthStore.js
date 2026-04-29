import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  profile: {
    name: 'Dagumati Harsha Vardhan',
    email: 'harsha@admincommerce.dev',
    role: 'Admin',
    phone: '+91 98765 43210',
    company: 'Admin Commerce',
  },
  updateProfile: (profile) =>
    set((state) => ({
      profile: { ...state.profile, ...profile },
    })),
}))
