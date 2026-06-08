import { useQuery } from '@tanstack/react-query'
import { getMockUsers } from '@/utils/mockData'
import type { User } from '@/types'

export const USERS_QUERY_KEY = ['users'] as const

export function useUsers() {
  return useQuery<User[], Error>({
    queryKey: USERS_QUERY_KEY,
    queryFn: async () => {
      // Simulate network latency
      await new Promise(resolve => setTimeout(resolve, 800))
      return getMockUsers()
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000,   // 10 minutes
    retry: 2,
  })
}

export function useUser(id: string | undefined) {
  const usersQuery = useUsers()

  const user = id
    ? usersQuery.data?.find(u => u.id === id) ?? null
    : null

  return {
    user,
    isLoading: usersQuery.isLoading,
    isError: usersQuery.isError,
    error: usersQuery.error,
    refetch: usersQuery.refetch,
  }
}
