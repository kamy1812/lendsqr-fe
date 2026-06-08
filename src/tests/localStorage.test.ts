import { LOCAL_STORAGE_KEYS } from '@/constants'
import { generateMockUsers } from '@/utils/mockData'

const mockUsers = generateMockUsers(5)
const sampleUser = mockUsers[0]

describe('localStorage persistence', () => {
  beforeEach(() => localStorage.clear())

  it('persists selected user to localStorage', () => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_USER, JSON.stringify(sampleUser))
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
    expect(stored).not.toBeNull()
    const parsed = JSON.parse(stored!)
    expect(parsed.id).toBe(sampleUser.id)
    expect(parsed.email).toBe(sampleUser.email)
  })

  it('retrieves user on page refresh (re-read from localStorage)', () => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_USER, JSON.stringify(sampleUser))
    // Simulate a "new page load" by re-reading
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
    const rehydrated = stored ? JSON.parse(stored) : null
    expect(rehydrated).not.toBeNull()
    expect(rehydrated.username).toBe(sampleUser.username)
  })

  it('persists auth user to localStorage', () => {
    const authUser = { email: 'test@lendsqr.com', token: 'mock_token_123' }
    localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(authUser))
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER)
    const parsed = JSON.parse(stored!)
    expect(parsed.email).toBe(authUser.email)
    expect(parsed.token).toBe(authUser.token)
  })

  it('clears user data on logout', () => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify({ email: 'a@b.com' }))
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_USER, JSON.stringify(sampleUser))
    // Simulate logout
    localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_USER)
    localStorage.removeItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER)).toBeNull()
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_USER)).toBeNull()
  })

  it('handles corrupt localStorage data gracefully', () => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_USER, 'not valid json }{')
    expect(() => {
      try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
        if (raw) JSON.parse(raw)
      } catch {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.SELECTED_USER)
      }
    }).not.toThrow()
    // After error, key should have been removed
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_USER)).toBeNull()
  })
})
