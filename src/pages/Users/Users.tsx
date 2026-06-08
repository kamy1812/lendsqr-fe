import React, { useMemo, useRef, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Users.module.scss'
import { useUsers } from '@/hooks/useUsers'
import { useUserStore } from '@/store/userStore'
import { filterUsers, paginateUsers, getUniqueOrganizations, formatDate } from '@/utils'
import StatusBadge from '@/components/StatusBadge'
import Pagination from '@/components/Pagination'
import Loader, { TableSkeleton } from '@/components/Loader'
import EmptyState from '@/components/EmptyState'
import ErrorState from '@/components/ErrorState'
import FilterDropdown from '@/components/Table/FilterDropdown'
import type { User, UserFilters } from '@/types'

const Users: React.FC = () => {
  const navigate = useNavigate()
  const { data: allUsers = [], isLoading, isError, refetch } = useUsers()
  const {
    filters, page, pageSize,
    setSelectedUser, setFilters, clearFilters,
    setPage, setPageSize,
  } = useUserStore()

  const [filterOpen, setFilterOpen] = React.useState(false)
  const [activeFilterCol, setActiveFilterCol] = React.useState<string | null>(null)
  const filterBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const organizations = useMemo(() => getUniqueOrganizations(allUsers), [allUsers])
  const filtered = useMemo(() => filterUsers(allUsers, filters), [allUsers, filters])
  const { data: pageData, meta } = useMemo(
    () => paginateUsers(filtered, page, pageSize),
    [filtered, page, pageSize]
  )

  const hasActiveFilters = Object.keys(filters).length > 0

  const handleViewUser = useCallback((user: User) => {
    setSelectedUser(user)
    navigate(`/users/${user.id}`)
  }, [setSelectedUser, navigate])

  const handleOpenFilter = useCallback((col: string, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (filterOpen && activeFilterCol === col) {
      setFilterOpen(false)
      setActiveFilterCol(null)
    } else {
      setActiveFilterCol(col)
      setFilterOpen(true)
    }
  }, [filterOpen, activeFilterCol])

  const handleApplyFilter = useCallback((newFilters: UserFilters) => {
    setFilters(newFilters)
    setFilterOpen(false)
  }, [setFilters])

  const columns = [
    { key: 'organization', label: 'ORGANIZATION' },
    { key: 'username', label: 'USERNAME' },
    { key: 'email', label: 'EMAIL' },
    { key: 'phoneNumber', label: 'PHONE NUMBER' },
    { key: 'dateJoined', label: 'DATE JOINED' },
    { key: 'status', label: 'STATUS' },
  ]

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Users</h1>

      {!isLoading && allUsers.length > 0 && (
        <section className={styles.statsStrip} aria-label="User stats">
          {[
            { bg: 'rgba(223,24,255,0.1)', label: 'USERS', icon: userIcon('#DF18FF'), value: allUsers.length },
            { bg: 'rgba(86,204,242,0.1)', label: 'ACTIVE USERS', icon: activeIcon('#56CCF2'), value: allUsers.filter(u => u.status === 'active').length },
            { bg: 'rgba(255,84,84,0.1)', label: 'USERS WITH LOANS', icon: loanIcon('#FF5454'), value: Math.floor(allUsers.length * 0.6) },
            { bg: 'rgba(255,140,66,0.1)', label: 'USERS WITH SAVINGS', icon: savingsIcon('#FF8C42'), value: Math.floor(allUsers.length * 0.45) },
          ].map(s => (
            <article key={s.label} className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: s.bg }}>{s.icon}</div>
              <p className={styles.statLabel}>{s.label}</p>
              <p className={styles.statValue}>{s.value.toLocaleString()}</p>
            </article>
          ))}
        </section>
      )}

      <div className={styles.tableCard}>
        {hasActiveFilters && (
          <div className={styles.filterBanner}>
            <span>
              <strong>{filtered.length.toLocaleString()}</strong> of {allUsers.length.toLocaleString()} users match active filters
            </span>
            <button className={styles.clearFilters} onClick={clearFilters}>Clear filters</button>
          </div>
        )}

        <div className={styles.tableWrapper} role="region" aria-label="Users table" tabIndex={0}>
          <table className={styles.table} aria-label="Users list">
            <thead>
              <tr>
                {columns.map(col => (
                  <th key={col.key} scope="col">
                    <div className={styles.thInner}>
                      <span>{col.label}</span>
                      <button
                        ref={el => { filterBtnRefs.current[col.key] = el }}
                        className={`${styles.filterBtn} ${activeFilterCol === col.key && filterOpen ? styles['filterBtn--active'] : ''}`}
                        onClick={(e) => handleOpenFilter(col.key, e)}
                        aria-label={`Filter by ${col.label}`}
                        aria-expanded={activeFilterCol === col.key && filterOpen}
                        aria-haspopup="dialog"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </button>
                    </div>
                  </th>
                ))}
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <TableSkeleton rows={10} cols={7} />
              ) : !isError && pageData.length > 0 ? (
                pageData.map(user => (
                  <UserRow key={user.id} user={user} onView={handleViewUser} />
                ))
              ) : null}
            </tbody>
          </table>

          {!isLoading && isError && (
            <ErrorState
              title="Failed to load users"
              description="There was a problem fetching user data. Please try again."
              onRetry={() => refetch()}
            />
          )}

          {!isLoading && !isError && pageData.length === 0 && (
            <EmptyState
              title={hasActiveFilters ? 'No matching users' : 'No users found'}
              description={hasActiveFilters
                ? 'Try adjusting your filters to find users.'
                : 'No user records are available at this time.'}
              action={hasActiveFilters ? (
                <button className={styles.clearFilters} onClick={clearFilters}>Clear filters</button>
              ) : undefined}
            />
          )}
        </div>

        {!isLoading && !isError && pageData.length > 0 && (
          <Pagination meta={meta} onPageChange={setPage} onPageSizeChange={setPageSize} />
        )}
      </div>

      <FilterDropdown
        isOpen={filterOpen}
        onClose={() => { setFilterOpen(false); setActiveFilterCol(null) }}
        currentFilters={filters}
        organizations={organizations}
        onApply={handleApplyFilter}
        anchorRef={{ current: activeFilterCol ? filterBtnRefs.current[activeFilterCol] : null } as React.RefObject<HTMLElement>}
      />
    </div>
  )
}

interface UserRowProps {
  user: User
  onView: (user: User) => void
}

const UserRow = React.memo<UserRowProps>(({ user, onView }) => {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  return (
    <tr className={styles.row} onClick={() => onView(user)} style={{ cursor: 'pointer' }}>
      <td className={styles.td}>{user.organization}</td>
      <td className={styles.td}>{user.username}</td>
      <td className={styles.td}>{user.email}</td>
      <td className={styles.td}>{user.phoneNumber}</td>
      <td className={styles.td}>{formatDate(user.dateJoined)}</td>
      <td className={styles.td}><StatusBadge status={user.status} /></td>
      <td className={styles.tdAction} onClick={e => e.stopPropagation()}>
        <div className={styles.actionWrapper} ref={menuRef}>
          <button
            className={styles.actionBtn}
            onClick={() => setMenuOpen(v => !v)}
            aria-label={`Actions for ${user.username}`}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
          >
            <svg width="20" height="5" viewBox="0 0 20 5" fill="none" aria-hidden="true">
              <circle cx="2.5" cy="2.5" r="2.5" fill="#545F7D"/>
              <circle cx="10" cy="2.5" r="2.5" fill="#545F7D"/>
              <circle cx="17.5" cy="2.5" r="2.5" fill="#545F7D"/>
            </svg>
          </button>
          {menuOpen && (
            <div className={styles.actionMenu} role="menu">
              <button role="menuitem" className={styles.actionMenuItem} onClick={() => { onView(user); setMenuOpen(false) }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M1 8s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z" stroke="currentColor" strokeWidth="1.2"/>
                  <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                View Details
              </button>
              <button role="menuitem" className={styles.actionMenuItem}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M8 5v3M8 11v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                Blacklist User
              </button>
              <button role="menuitem" className={styles.actionMenuItem}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 1a7 7 0 100 14A7 7 0 008 1zM5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Activate User
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  )
})
UserRow.displayName = 'UserRow'

const userIcon = (c: string) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM3 17a7 7 0 0114 0" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
)
const activeIcon = (c: string) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15 8a5 5 0 10-10 0M5 18a9 9 0 0013 0" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
)
const loanIcon = (c: string) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="2" y="5" width="16" height="12" rx="2" stroke={c} strokeWidth="1.4"/>
    <path d="M2 9h16" stroke={c} strokeWidth="1.4"/>
    <path d="M6 13h3M6 16h5" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
)
const savingsIcon = (c: string) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="8" stroke={c} strokeWidth="1.4"/>
    <path d="M10 6v4l3 3" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default Users
