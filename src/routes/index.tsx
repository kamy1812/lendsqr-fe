import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import Loader from '@/components/Loader'

// Lazy load pages for code splitting
const Login = React.lazy(() => import('@/pages/Login'))
const DashboardLayout = React.lazy(() =>
  import('@/pages/Dashboard').then(m => ({ default: m.DashboardLayout }))
)
const Dashboard = React.lazy(() => import('@/pages/Dashboard'))
const Users = React.lazy(() => import('@/pages/Users'))
const UserDetails = React.lazy(() => import('@/pages/UserDetails'))

const PageLoader = () => <Loader fullPage text="Loading page..." />

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="users/:id" element={<UserDetails />} />
            {/* Catch-all stubs for sidebar links */}
            <Route path="*" element={<ComingSoon />} />
          </Route>

          {/* Root redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

const ComingSoon: React.FC = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    gap: '12px',
  }}>
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="#F0F4FF" />
      <path d="M20 32h24M32 20v24" stroke="#213F7D" strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <h2 style={{ fontFamily: 'Work Sans, sans-serif', color: '#213F7D', fontSize: '18px' }}>Coming Soon</h2>
    <p style={{ fontFamily: 'Work Sans, sans-serif', color: '#8B9BB4', fontSize: '14px' }}>
      This page is under construction.
    </p>
  </div>
)

export default AppRouter
