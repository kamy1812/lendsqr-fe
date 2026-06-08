import React from 'react'
import type { UserStatus } from '@/types'
import { STATUS_LABELS } from '@/constants'
import styles from './StatusBadge.module.scss'

interface StatusBadgeProps {
  status: UserStatus
}

const StatusBadge = React.memo<StatusBadgeProps>(({ status }) => {
  return (
<span
      className={`${styles.badge} ${styles[`badge--${status}`]}`}
      role="status"
      aria-label={`Status: ${STATUS_LABELS[status]}`}
    >
      <span className={styles.dot} aria-hidden="true" />
      {STATUS_LABELS[status]}
    </span>
  )
})

StatusBadge.displayName = 'StatusBadge'

export default StatusBadge
