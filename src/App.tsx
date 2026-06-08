import React, { useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import AppRouter from '@/routes'
import { useAuthStore } from '@/store/authStore'
import { useUserStore } from '@/store/userStore'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

const AppInit: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initAuth = useAuthStore(s => s.init)
  const initUser = useUserStore(s => s.initSelectedUser)

  useEffect(() => {
    initAuth()
    initUser()
  }, [initAuth, initUser])

  return <>{children}</>
}

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInit>
        <AppRouter />
      </AppInit>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  )
}

export default App
