import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.scss'
import { useAuthStore } from '@/store/authStore'

interface NavbarProps {
  onMenuToggle: () => void
  isMobileMenuOpen: boolean
}

const Navbar = React.memo<NavbarProps>(({ onMenuToggle, isMobileMenuOpen }) => {
  const { user, logout } = useAuthStore()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className={styles.navbar} role="banner">
      <div className={styles.left}>
        <button
          className={styles.menuToggle}
          onClick={onMenuToggle}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="sidebar"
        >
          <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles['hamburger--open'] : ''}`}>
            <span /><span /><span />
          </span>
        </button>

        <Link to="/dashboard" className={styles.logo} aria-label="Lendsqr Home">
          <svg width="144" height="30" viewBox="0 0 144 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <text x="0" y="24" fontFamily="Work Sans, sans-serif" fontSize="22" fontWeight="700" fill="#213F7D">lend</text>
            <text x="52" y="24" fontFamily="Work Sans, sans-serif" fontSize="22" fontWeight="700" fill="#39CDCC">sqr</text>
          </svg>
        </Link>
      </div>

      <div className={styles.center}>
        <div className={styles.searchWrapper} role="search">
          <label htmlFor="global-search" className="sr-only">Search</label>
          <input
            id="global-search"
            type="search"
            className={styles.searchInput}
            placeholder="Search for anything"
            aria-label="Search"
          />
          <button className={styles.searchBtn} aria-label="Submit search">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="6" cy="6" r="5" stroke="white" strokeWidth="1.5"/>
              <path d="M10 10l2.5 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <a href="#" className={styles.docsLink} aria-label="Documentation">
          Docs
        </a>

        <button
          className={styles.iconBtn}
          onClick={() => setNotifOpen(v => !v)}
          aria-label="Notifications"
          aria-expanded={notifOpen}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M10 2a6 6 0 016 6v3l1.5 2.5H2.5L4 11V8a6 6 0 016-6z" stroke="#213F7D" strokeWidth="1.5" fill="none"/>
            <path d="M8 16a2 2 0 004 0" stroke="#213F7D" strokeWidth="1.5" fill="none"/>
          </svg>
          <span className={styles.badge} aria-label="3 notifications">3</span>
        </button>

        <div className={styles.userMenu} ref={userMenuRef}>
          <button
            className={styles.userTrigger}
            onClick={() => setUserMenuOpen(v => !v)}
            aria-expanded={userMenuOpen}
            aria-haspopup="true"
            aria-label="User menu"
          >
            <div className={styles.avatar} aria-hidden="true">
              <span>{user?.email?.[0]?.toUpperCase() ?? 'A'}</span>
            </div>
            <span className={styles.userName}>{user?.email?.split('@')[0] ?? 'Admin'}</span>
            <svg className={`${styles.chevron} ${userMenuOpen ? styles['chevron--open'] : ''}`} width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1l4 4 4-4" stroke="#213F7D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {userMenuOpen && (
            <div className={styles.dropdown} role="menu">
              <button
                className={styles.dropdownItem}
                role="menuitem"
                onClick={() => { logout(); setUserMenuOpen(false) }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M14 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
})

Navbar.displayName = 'Navbar'

export default Navbar
