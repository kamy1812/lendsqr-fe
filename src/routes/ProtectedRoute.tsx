import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import Loader from '@/components/Loader'

interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore()
  const location = useLocation()
  const [checking, setChecking] = React.useState(true)

  React.useEffect(() => {
    // Give zustand a tick to rehydrate from localStorage
    const t = setTimeout(() => setChecking(false), 50)
    return () => clearTimeout(t)
  }, [])

  if (checking) {
    return <Loader fullPage text="Loading..." />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
