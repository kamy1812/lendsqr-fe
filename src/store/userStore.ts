import { create } from 'zustand'
import type { User, UserFilters } from '@/types'
import { LOCAL_STORAGE_KEYS, DEFAULT_PAGE_SIZE } from '@/constants'

interface UserState {
  selectedUser: User | null
  filters: UserFilters
  page: number
  pageSize: number
  setSelectedUser: (user: User) => void
  clearSelectedUser: () => void
  setFilters: (filters: UserFilters) => void
  clearFilters: () => void
  setPage: (page: number) => void
  setPageSize: (size: number) => void
  initSelectedUser: () => void
}

export const useUserStore = create<UserState>((set) => ({
  selectedUser: null,
  filters: {},
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,

  initSelectedUser: () => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
      if (stored) {
        const user: User = JSON.parse(stored)
        set({ selectedUser: user })
      }
    } catch {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
    }
  },

  setSelectedUser: (user: User) => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_USER, JSON.stringify(user))
    set({ selectedUser: user })
  },

  clearSelectedUser: () => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
    set({ selectedUser: null })
  },

  setFilters: (filters: UserFilters) => {
    set({ filters, page: 1 })
  },

  clearFilters: () => {
    set({ filters: {}, page: 1 })
  },

  setPage: (page: number) => {
    set({ page })
  },

  setPageSize: (pageSize: number) => {
    set({ pageSize, page: 1 })
  },
}))
