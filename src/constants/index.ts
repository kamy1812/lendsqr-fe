export const APP_NAME = 'Lendsqr'

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  USER_DETAILS: '/users/:id',
} as const

export const LOCAL_STORAGE_KEYS = {
  AUTH_USER: 'lendsqr_auth_user',
  SELECTED_USER: 'lendsqr_selected_user',
  USER_CACHE: 'lendsqr_user_cache',
} as const

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const

export const DEFAULT_PAGE_SIZE = 10

export const STATUS_LABELS = {
  active: 'Active',
  inactive: 'Inactive',
  pending: 'Pending',
  blacklisted: 'Blacklisted',
} as const

export const USER_STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'pending', label: 'Pending' },
  { value: 'blacklisted', label: 'Blacklisted' },
]

// MockAPI base URL - replace with actual endpoint
// MockAPI base URL
// NOTE: Jest currently can't parse `import.meta`, so we keep this value static.
export const API_BASE_URL = 'https://run.mocky.io/v3/b79df513-ef44-4f42-8e96-88d5aeedac22'





export const MOCK_API_URL = 'https://6270020422c706a0ae70b72c.mockapi.io/lendsqr/api/v1'

export const SIDEBAR_NAV_ITEMS = [
  {
    section: 'CUSTOMERS',
    items: [
      { label: 'Users', path: '/users', icon: 'users' },
      { label: 'Guarantors', path: '/guarantors', icon: 'guarantors' },
      { label: 'Loans', path: '/loans', icon: 'loans' },
      { label: 'Decision Models', path: '/decision-models', icon: 'decision-models' },
      { label: 'Savings', path: '/savings', icon: 'savings' },
      { label: 'Loan Requests', path: '/loan-requests', icon: 'loan-requests' },
      { label: 'Whitelist', path: '/whitelist', icon: 'whitelist' },
      { label: 'Karma', path: '/karma', icon: 'karma' },
    ],
  },
  {
    section: 'BUSINESSES',
    items: [
      { label: 'Organization', path: '/organization', icon: 'organization' },
      { label: 'Loan Products', path: '/loan-products', icon: 'loan-products' },
      { label: 'Savings Products', path: '/savings-products', icon: 'savings-products' },
      { label: 'Fees and Charges', path: '/fees', icon: 'fees' },
      { label: 'Transactions', path: '/transactions', icon: 'transactions' },
      { label: 'Services', path: '/services', icon: 'services' },
      { label: 'Service Account', path: '/service-account', icon: 'service-account' },
      { label: 'Settlements', path: '/settlements', icon: 'settlements' },
      { label: 'Reports', path: '/reports', icon: 'reports' },
    ],
  },
  {
    section: 'SETTINGS',
    items: [
      { label: 'Preferences', path: '/preferences', icon: 'preferences' },
      { label: 'Fees and Pricing', path: '/fees-pricing', icon: 'fees-pricing' },
      { label: 'Audit Logs', path: '/audit-logs', icon: 'audit-logs' },
    ],
  },
]
