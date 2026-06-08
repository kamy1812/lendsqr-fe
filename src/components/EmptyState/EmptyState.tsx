import React from 'react'
import styles from './EmptyState.module.scss'

interface EmptyStateProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

const EmptyState = React.memo<EmptyStateProps>(({
  title = 'No data found',
  description = 'There are no records to display at this time.',
  icon,
  action,
}) => {
  return (
    <div className={styles.container} role="status" aria-label={title}>
      {icon && <div className={styles.icon} aria-hidden="true">{icon}</div>}
      {!icon && (
        <div className={styles.defaultIcon} aria-hidden="true">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="40" fill="#F0F4FF" />
            <path d="M24 28h32a2 2 0 012 2v20a2 2 0 01-2 2H24a2 2 0 01-2-2V30a2 2 0 012-2z" stroke="#C4CAD4" strokeWidth="2" fill="none"/>
            <path d="M22 34h36" stroke="#C4CAD4" strokeWidth="2"/>
            <rect x="28" y="40" width="8" height="2" rx="1" fill="#C4CAD4"/>
            <rect x="28" y="45" width="14" height="2" rx="1" fill="#C4CAD4"/>
          </svg>
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  )
})

EmptyState.displayName = 'EmptyState'

export default EmptyState
