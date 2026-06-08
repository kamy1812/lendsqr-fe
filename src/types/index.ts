// User types
export type UserStatus = 'active' | 'inactive' | 'pending' | 'blacklisted'

export interface UserProfile {
  firstName: string
  lastName: string
  phoneNumber: string
  avatar: string
  gender: string
  bvn: string
  address: string
  currency: string
}

export interface UserGuarantor {
  firstName: string
  lastName: string
  phoneNumber: string
  gender: string
  address: string
  relationship: string
}

export interface UserEducation {
  level: string
  employmentStatus: string
  sector: string
  duration: string
  officeEmail: string
  monthlyIncome: [string, string]
  loanRepayment: string
}

export interface UserSocials {
  twitter: string
  facebook: string
  instagram: string
}

export interface User {
  id: string
  organization: string
  username: string
  email: string
  phoneNumber: string
  dateJoined: string
  status: UserStatus
  profile: UserProfile
  guarantor: UserGuarantor
  education: UserEducation
  socials: UserSocials
  accountBalance: string
  accountNumber: string
  tier: number
}

// Pagination types
export interface PaginationMeta {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

// Filter types
export interface UserFilters {
  organization?: string
  username?: string
  email?: string
  phoneNumber?: string
  dateJoined?: string
  status?: UserStatus | ''
}

// Auth types
export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthUser {
  email: string
  token: string
}

// Component props types
export interface TableColumn<T> {
  key: keyof T | string
  label: string
  render?: (value: unknown, row: T) => React.ReactNode
  sortable?: boolean
}

export interface SelectOption {
  value: string
  label: string
}

// API types
export interface ApiError {
  message: string
  status?: number
}
