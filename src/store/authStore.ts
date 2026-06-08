import { create } from 'zustand'
import type { AuthUser } from '@/types'
import { LOCAL_STORAGE_KEYS } from '@/constants'

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (user: AuthUser) => void
  logout: () => void
  init: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  init: () => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER)
      if (stored) {
        const user: AuthUser = JSON.parse(stored)
        set({ user, isAuthenticated: true })
      }
    } catch {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_USER)
    }
  },

  login: (user: AuthUser) => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(user))
    set({ user, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_USER)
    localStorage.removeItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
    set({ user: null, isAuthenticated: false })
  },
}))
