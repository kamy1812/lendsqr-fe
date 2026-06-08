import type { User, UserFilters, PaginationMeta } from '@/types'

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-NG', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date)
  } catch {
    return dateString
  }
}

export function formatDateShort(dateString: string): string {
  try {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-NG', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date)
  } catch {
    return dateString
  }
}

export function filterUsers(users: User[], filters: UserFilters): User[] {
  return users.filter(user => {
    if (filters.organization && !user.organization.toLowerCase().includes(filters.organization.toLowerCase())) {
      return false
    }
    if (filters.username && !user.username.toLowerCase().includes(filters.username.toLowerCase())) {
      return false
    }
    if (filters.email && !user.email.toLowerCase().includes(filters.email.toLowerCase())) {
      return false
    }
    if (filters.phoneNumber && !user.phoneNumber.includes(filters.phoneNumber)) {
      return false
    }
    if (filters.dateJoined && filters.dateJoined.trim()) {
      const filterDate = new Date(filters.dateJoined).toDateString()
      const userDate = new Date(user.dateJoined).toDateString()
      if (filterDate !== userDate) return false
    }
    if (filters.status && user.status !== filters.status) {
      return false
    }
    return true
  })
}

export function paginateUsers<T>(
  items: T[],
  page: number,
  pageSize: number
): { data: T[]; meta: PaginationMeta } {
  const total = items.length
  const totalPages = Math.ceil(total / pageSize)
  const safePage = Math.max(1, Math.min(page, totalPages || 1))
  const start = (safePage - 1) * pageSize
  const data = items.slice(start, start + pageSize)

  return {
    data,
    meta: {
      page: safePage,
      pageSize,
      total,
      totalPages: totalPages || 1,
    },
  }
}

export function getUniqueOrganizations(users: User[]): string[] {
  return [...new Set(users.map(u => u.organization))].sort()
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}
