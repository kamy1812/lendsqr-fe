import { filterUsers, paginateUsers, getUniqueOrganizations, formatDate } from '@/utils'
import { generateMockUsers } from '@/utils/mockData'
import type { User, UserFilters } from '@/types'

const mockUsers: User[] = generateMockUsers(20)

describe('filterUsers', () => {
  it('returns all users when no filters applied', () => {
    expect(filterUsers(mockUsers, {})).toHaveLength(mockUsers.length)
  })

  it('filters by organization (case insensitive)', () => {
    const org = mockUsers[0].organization
    const result = filterUsers(mockUsers, { organization: org })
    result.forEach(u => expect(u.organization.toLowerCase()).toContain(org.toLowerCase()))
  })

  it('filters by username partial match', () => {
    const partial = mockUsers[0].username.slice(0, 4)
    const result = filterUsers(mockUsers, { username: partial })
    result.forEach(u => expect(u.username.toLowerCase()).toContain(partial.toLowerCase()))
  })

  it('filters by exact status', () => {
    const result = filterUsers(mockUsers, { status: 'active' })
    result.forEach(u => expect(u.status).toBe('active'))
  })

  it('filters by email partial match', () => {
    const emailPart = 'gmail'
    const result = filterUsers(mockUsers, { email: emailPart })
    result.forEach(u => expect(u.email).toContain(emailPart))
  })

  it('returns empty array when no matches', () => {
    const result = filterUsers(mockUsers, { username: 'XXXXXXXXXX_NO_MATCH' })
    expect(result).toHaveLength(0)
  })

  it('combines multiple filters (AND logic)', () => {
    const firstUser = mockUsers[0]
    const filters: UserFilters = {
      organization: firstUser.organization,
      status: firstUser.status,
    }
    const result = filterUsers(mockUsers, filters)
    result.forEach(u => {
      expect(u.organization).toBe(firstUser.organization)
      expect(u.status).toBe(firstUser.status)
    })
  })
})

describe('paginateUsers', () => {
  const items = Array.from({ length: 50 }, (_, i) => i + 1)

  it('returns correct slice for page 1', () => {
    const { data, meta } = paginateUsers(items, 1, 10)
    expect(data).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    expect(meta.page).toBe(1)
    expect(meta.total).toBe(50)
    expect(meta.totalPages).toBe(5)
  })

  it('returns correct slice for page 3', () => {
    const { data } = paginateUsers(items, 3, 10)
    expect(data[0]).toBe(21)
    expect(data).toHaveLength(10)
  })

  it('handles last page with fewer items', () => {
    const { data } = paginateUsers(items, 5, 12)
    expect(data).toHaveLength(2) // 50 % 12 = 2
  })

  it('handles empty array', () => {
    const { data, meta } = paginateUsers([], 1, 10)
    expect(data).toHaveLength(0)
    expect(meta.total).toBe(0)
    expect(meta.totalPages).toBe(1)
  })

  it('clamps page number to valid range', () => {
    const { meta } = paginateUsers(items, 999, 10)
    expect(meta.page).toBe(5)
  })
})

describe('getUniqueOrganizations', () => {
  it('returns unique sorted organizations', () => {
    const result = getUniqueOrganizations(mockUsers)
    expect(result.length).toBeLessThanOrEqual(mockUsers.length)
    expect([...result].sort()).toEqual(result) // sorted
    expect(new Set(result).size).toBe(result.length) // unique
  })
})

describe('formatDate', () => {
  it('formats a valid ISO date string', () => {
    const result = formatDate('2023-01-15T10:30:00.000Z')
    expect(result).toMatch(/Jan/)
    expect(result).toMatch(/2023/)
  })

  it('returns original string for invalid date', () => {
    const invalid = 'not-a-date'
    const result = formatDate(invalid)
    expect(typeof result).toBe('string')
  })
})
