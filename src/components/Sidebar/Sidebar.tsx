import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import styles from './Sidebar.module.scss'
import { SIDEBAR_NAV_ITEMS } from '@/constants'

// SVG icons map
const SidebarIcons: Record<string, React.ReactNode> = {
  users: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 7a3 3 0 100-6 3 3 0 000 6zM5 9a3 3 0 100-6 3 3 0 000 6zM1 15a4 4 0 018 0M9 15a4 4 0 018 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  loans: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M1 6h14" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M4 10h2M4 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  savings: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 8A6 6 0 102 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M14 8c0 3.314-2.686 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  guarantors: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M2 15a6 6 0 0112 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  organization: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="5" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M5 5V3a1 1 0 011-1h4a1 1 0 011 1v2" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M6 9h4M6 12h2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  transactions: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 5h12M2 8h8M2 11h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M12 9l2 2-2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  preferences: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  reports: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="1" width="12" height="14" rx="1" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M5 5h6M5 8h6M5 11h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
}

const getIcon = (name: string): React.ReactNode => SidebarIcons[name] || (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
  </svg>
)

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const Sidebar = React.memo<SidebarProps>(({ isOpen, onClose }) => {
  const location = useLocation()

  return (
    <>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        id="sidebar"
        className={`${styles.sidebar} ${isOpen ? styles['sidebar--open'] : ''}`}
        aria-label="Main navigation"
      >
        <div className={styles.inner}>
          <div className={styles.orgSwitcher}>
            <button className={styles.orgBtn} aria-label="Switch organization" aria-haspopup="listbox">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="5" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M5 5V3a1 1 0 011-1h4a1 1 0 011 1v2" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
              <span>Switch Organization</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles['navItem--active'] : ''}`
            }
            onClick={onClose}
            aria-label="Dashboard"
          >
            <span className={styles.navIcon} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                <rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                <rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
            </span>
            <span>Dashboard</span>
          </NavLink>

          <nav className={styles.nav}>
            {SIDEBAR_NAV_ITEMS.map(section => (
              <div key={section.section} className={styles.section}>
                <p className={styles.sectionTitle}>{section.section}</p>
                <ul role="list">
                  {section.items.map(item => {
                    const isActive = location.pathname.startsWith(item.path)
                    return (
                      <li key={item.path} role="listitem">
                        <NavLink
                          to={item.path}
                          className={`${styles.navItem} ${isActive ? styles['navItem--active'] : ''}`}
                          onClick={onClose}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          <span className={styles.navIcon} aria-hidden="true">
                            {getIcon(item.icon)}
                          </span>
                          <span>{item.label}</span>
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className={styles.footer}>
            <button className={`${styles.navItem} ${styles['navItem--logout']}`} aria-label="Logout">
              <span className={styles.navIcon} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M14 8H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span>Logout</span>
            </button>
            <p className={styles.version}>v1.0.0</p>
          </div>
        </div>
      </aside>
    </>
  )
})

Sidebar.displayName = 'Sidebar'

export default Sidebar
