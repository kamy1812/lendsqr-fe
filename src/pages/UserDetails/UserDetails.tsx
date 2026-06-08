import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import styles from './UserDetails.module.scss'
import { useUser } from '@/hooks/useUsers'
import { useUserStore } from '@/store/userStore'
import Loader from '@/components/Loader'
import ErrorState from '@/components/ErrorState'
import StatusBadge from '@/components/StatusBadge'
import { formatDateShort, getInitials } from '@/utils'

type TabKey = 'general' | 'documents' | 'bank' | 'loans' | 'savings' | 'app'

const TABS: { key: TabKey; label: string }[] = [
  { key: 'general', label: 'General Details' },
  { key: 'documents', label: 'Documents' },
  { key: 'bank', label: 'Bank Details' },
  { key: 'loans', label: 'Loans' },
  { key: 'savings', label: 'Savings' },
  { key: 'app', label: 'App and System' },
]

const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { selectedUser, setSelectedUser } = useUserStore()
  const { user: fetchedUser, isLoading, isError, refetch } = useUser(id)
  const [activeTab, setActiveTab] = React.useState<TabKey>('general')

  // Hydrate from fetched data or keep from store (persisted)
  const user = fetchedUser ?? selectedUser

  useEffect(() => {
    if (fetchedUser) {
      setSelectedUser(fetchedUser)
    }
  }, [fetchedUser, setSelectedUser])

  if (isLoading && !user) {
    return (
      <div className={styles.page}>
        <Loader fullPage text="Loading user details..." />
      </div>
    )
  }

  if (isError && !user) {
    return (
      <div className={styles.page}>
        <div className={styles.backRow}>
          <Link to="/users" className={styles.backLink}>
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
              <path d="M7 1L1 7l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Users
          </Link>
        </div>
        <ErrorState onRetry={() => refetch()} />
      </div>
    )
  }

  if (!user) {
    return (
      <div className={styles.page}>
        <div className={styles.backRow}>
          <Link to="/users" className={styles.backLink}>
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
              <path d="M7 1L1 7l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Users
          </Link>
        </div>
        <ErrorState title="User not found" description="We couldn't find this user. They may have been removed." />
      </div>
    )
  }

  return (
    <div className={styles.page}>
      {/* Back navigation */}
      <div className={styles.backRow}>
        <button className={styles.backLink} onClick={() => navigate('/users')}>
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
            <path d="M7 1L1 7l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to Users
        </button>
      </div>

      {/* Page header */}
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>User Details</h1>
        <div className={styles.headerActions}>
          <button className={styles.blacklistBtn} aria-label="Blacklist user">
            BLACKLIST USER
          </button>
          <button className={styles.activateBtn} aria-label="Activate user">
            ACTIVATE USER
          </button>
        </div>
      </div>

      {/* Profile summary card */}
      <section className={styles.profileCard} aria-label="User profile summary">
        <div className={styles.profileTop}>
          <div className={styles.avatarSection}>
            <div className={styles.avatar} aria-hidden="true">
              <span>{getInitials(user.profile.firstName, user.profile.lastName)}</span>
            </div>
            <div className={styles.identityInfo}>
              <h2 className={styles.fullName}>
                {user.profile.firstName} {user.profile.lastName}
              </h2>
              <p className={styles.userId}>{user.id}</p>
            </div>
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div className={styles.tierSection}>
            <p className={styles.tierLabel}>User's Tier</p>
            <div className={styles.tierStars} aria-label={`Tier ${user.tier} of 3`}>
              {[1, 2, 3].map(n => (
                <svg key={n} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 1l1.8 3.6L14 5.6l-3 2.9.7 4.1L8 10.4l-3.7 2.2.7-4.1-3-2.9 4.2-.6L8 1z"
                    fill={n <= user.tier ? '#E9B200' : 'none'}
                    stroke={n <= user.tier ? '#E9B200' : '#C4CAD4'}
                    strokeWidth="1"
                  />
                </svg>
              ))}
            </div>
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div className={styles.balanceSection}>
            <p className={styles.balance}>{user.accountBalance}</p>
            <p className={styles.accountNumber}>
              {user.accountNumber}/{user.bank ?? user.organization}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <nav className={styles.tabs} aria-label="User detail sections">
          <div className={styles.tabList} role="tablist">
            {TABS.map(tab => (
              <button
                key={tab.key}
                role="tab"
                className={`${styles.tab} ${activeTab === tab.key ? styles['tab--active'] : ''}`}
                aria-selected={activeTab === tab.key}
                aria-controls={`tabpanel-${tab.key}`}
                id={`tab-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </section>

      {/* Tab panels */}
      <section
        className={styles.detailCard}
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
      >
        {activeTab === 'general' && (
          <GeneralDetailsTab user={user} />
        )}
        {activeTab !== 'general' && (
          <div className={styles.comingSoon}>
            <p>This section is under construction.</p>
          </div>
        )}
      </section>
    </div>
  )
}

// ─── General Details Tab ────────────────────────────────────────────────────

const GeneralDetailsTab: React.FC<{ user: import('@/types').User }> = ({ user }) => (
  <div className={styles.generalDetails}>
    {/* Personal Info */}
    <section className={styles.infoSection} aria-labelledby="personal-info-heading">
      <h3 id="personal-info-heading" className={styles.sectionTitle}>Personal Information</h3>
      <dl className={styles.infoGrid}>
        <InfoItem label="Full Name" value={`${user.profile.firstName} ${user.profile.lastName}`} />
        <InfoItem label="Phone Number" value={user.profile.phoneNumber} />
        <InfoItem label="Email Address" value={user.email} />
        <InfoItem label="BVN" value={user.profile.bvn} />
        <InfoItem label="Gender" value={user.profile.gender} />
        <InfoItem label="Marital Status" value="Single" />
        <InfoItem label="Children" value="None" />
        <InfoItem label="Type of Residence" value={user.profile.address.includes('Apartment') ? 'Apartment' : "Parent's Apartment"} />
      </dl>
    </section>

    <div className={styles.sectionDivider} aria-hidden="true" />

    {/* Education & Employment */}
    <section className={styles.infoSection} aria-labelledby="edu-heading">
      <h3 id="edu-heading" className={styles.sectionTitle}>Education and Employment</h3>
      <dl className={styles.infoGrid}>
        <InfoItem label="Level of Education" value={user.education.level} />
        <InfoItem label="Employment Status" value={user.education.employmentStatus} />
        <InfoItem label="Sector of Employment" value={user.education.sector} />
        <InfoItem label="Duration of Employment" value={user.education.duration} />
        <InfoItem label="Office Email" value={user.education.officeEmail} />
        <InfoItem
          label="Monthly Income"
          value={`${user.education.monthlyIncome[0]} - ${user.education.monthlyIncome[1]}`}
        />
        <InfoItem label="Loan Repayment" value={user.education.loanRepayment} />
      </dl>
    </section>

    <div className={styles.sectionDivider} aria-hidden="true" />

    {/* Socials */}
    <section className={styles.infoSection} aria-labelledby="socials-heading">
      <h3 id="socials-heading" className={styles.sectionTitle}>Socials</h3>
      <dl className={styles.infoGrid}>
        <InfoItem label="Twitter" value={user.socials.twitter} />
        <InfoItem label="Facebook" value={user.socials.facebook} />
        <InfoItem label="Instagram" value={user.socials.instagram} />
      </dl>
    </section>

    <div className={styles.sectionDivider} aria-hidden="true" />

    {/* Guarantor */}
    <section className={styles.infoSection} aria-labelledby="guarantor-heading">
      <h3 id="guarantor-heading" className={styles.sectionTitle}>Guarantor</h3>
      <dl className={styles.infoGrid}>
        <InfoItem label="Full Name" value={`${user.guarantor.firstName} ${user.guarantor.lastName}`} />
        <InfoItem label="Phone Number" value={user.guarantor.phoneNumber} />
        <InfoItem label="Email Address" value={`${user.guarantor.firstName.toLowerCase()}@gmail.com`} />
        <InfoItem label="Relationship" value={user.guarantor.relationship} />
      </dl>
    </section>
  </div>
)

// ─── Info Item ──────────────────────────────────────────────────────────────

const InfoItem: React.FC<{ label: string; value: string }> = React.memo(({ label, value }) => (
  <div className={styles.infoItem}>
    <dt className={styles.infoLabel}>{label}</dt>
    <dd className={styles.infoValue}>{value}</dd>
  </div>
))
InfoItem.displayName = 'InfoItem'

export default UserDetails
