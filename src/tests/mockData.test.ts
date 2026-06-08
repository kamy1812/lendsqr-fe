import { generateMockUsers, getMockUsers } from '@/utils/mockData'

describe('generateMockUsers', () => {
  it('generates the requested number of users', () => {
    const users = generateMockUsers(100)
    expect(users).toHaveLength(100)
  })

  it('generates 500 users by default', () => {
    const users = generateMockUsers()
    expect(users).toHaveLength(500)
  })

  it('each user has a unique id', () => {
    const users = generateMockUsers(50)
    const ids = users.map(u => u.id)
    expect(new Set(ids).size).toBe(50)
  })

  it('users have valid status values', () => {
    const validStatuses = new Set(['active', 'inactive', 'pending', 'blacklisted'])
    const users = generateMockUsers(50)
    users.forEach(u => expect(validStatuses.has(u.status)).toBe(true))
  })

  it('users have required fields', () => {
    const users = generateMockUsers(10)
    users.forEach(user => {
      expect(user.id).toBeDefined()
      expect(user.organization).toBeDefined()
      expect(user.username).toBeDefined()
      expect(user.email).toBeDefined()
      expect(user.phoneNumber).toBeDefined()
      expect(user.dateJoined).toBeDefined()
      expect(user.status).toBeDefined()
      expect(user.profile).toBeDefined()
      expect(user.guarantor).toBeDefined()
      expect(user.education).toBeDefined()
      expect(user.socials).toBeDefined()
    })
  })

  it('user emails contain @ symbol', () => {
    const users = generateMockUsers(20)
    users.forEach(u => expect(u.email).toContain('@'))
  })

  it('dateJoined is a valid ISO string', () => {
    const users = generateMockUsers(10)
    users.forEach(u => {
      const d = new Date(u.dateJoined)
      expect(d.toString()).not.toBe('Invalid Date')
    })
  })
})

describe('getMockUsers', () => {
  it('returns the same reference (cached) on repeated calls', () => {
    const first = getMockUsers()
    const second = getMockUsers()
    expect(first).toBe(second)
  })

  it('always returns 500 users', () => {
    expect(getMockUsers()).toHaveLength(500)
  })
})
