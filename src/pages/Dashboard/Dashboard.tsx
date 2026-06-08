import React from 'react'
import styles from './Dashboard.module.scss'
import { useUsers } from '@/hooks/useUsers'
import { Skeleton } from '@/components/Loader'

interface StatCardProps {
  icon: React.ReactNode
  iconBg: string
  label: string
  value: string | number
  isLoading?: boolean
}

const StatCard = React.memo<StatCardProps>(({ icon, iconBg, label, value, isLoading }) => (
  <article className={styles.statCard}>
    <div className={styles.statIcon} style={{ background: iconBg }} aria-hidden="true">
      {icon}
    </div>
    <div className={styles.statBody}>
      {isLoading ? (
        <>
          <Skeleton height={14} width="60%" />
          <Skeleton height={28} width="40%" />
        </>
      ) : (
        <>
          <p className={styles.statLabel}>{label}</p>
          <p className={styles.statValue}>{typeof value === 'number' ? value.toLocaleString() : value}</p>
        </>
      )}
    </div>
  </article>
))
StatCard.displayName = 'StatCard'

const Dashboard: React.FC = () => {
  const { data: users, isLoading } = useUsers()

  const stats = React.useMemo(() => {
    if (!users) return { total: 0, active: 0, withLoans: 0, withSavings: 0 }
    const active = users.filter(u => u.status === 'active').length
    return {
      total: users.length,
      active,
      withLoans: Math.floor(users.length * 0.6),
      withSavings: Math.floor(users.length * 0.45),
    }
  }, [users])

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Users</h1>

      <section className={styles.statsGrid} aria-label="User statistics">
        <StatCard
          isLoading={isLoading}
          iconBg="rgba(223, 24, 255, 0.1)"
          icon={
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M15 7a4 4 0 11-8 0 4 4 0 018 0zM3 19a8 8 0 0116 0" stroke="#DF18FF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          }
          label="USERS"
          value={stats.total}
        />
        <StatCard
          isLoading={isLoading}
          iconBg="rgba(86, 204, 242, 0.1)"
          icon={
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M17 9a5 5 0 10-10 0M7 21a10 10 0 0015 0M7 9a5 5 0 0010 0" stroke="#56CCF2" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          }
          label="ACTIVE USERS"
          value={stats.active}
        />
        <StatCard
          isLoading={isLoading}
          iconBg="rgba(255, 84, 84, 0.1)"
          icon={
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <rect x="2" y="6" width="18" height="13" rx="2" stroke="#FF5454" strokeWidth="1.5"/>
              <path d="M2 10h18" stroke="#FF5454" strokeWidth="1.5"/>
              <path d="M6 14h3M6 17h6" stroke="#FF5454" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          }
          label="USERS WITH LOANS"
          value={stats.withLoans}
        />
        <StatCard
          isLoading={isLoading}
          iconBg="rgba(255, 140, 66, 0.1)"
          icon={
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="9" stroke="#FF8C42" strokeWidth="1.5"/>
              <path d="M11 7v4l3 3" stroke="#FF8C42" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
          label="USERS WITH SAVINGS"
          value={stats.withSavings}
        />
      </section>
    </div>
  )
}

export default Dashboard
