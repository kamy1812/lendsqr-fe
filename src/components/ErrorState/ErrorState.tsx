import React from 'react'
import styles from './ErrorState.module.scss'
import Button from '@/components/Button'

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

const ErrorState = React.memo<ErrorStateProps>(({
  title = 'Something went wrong',
  description = 'An error occurred while fetching data. Please try again.',
  onRetry,
}) => {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.icon} aria-hidden="true">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="32" fill="#FFF0F3" />
          <path d="M32 20l16 28H16L32 20z" stroke="#E4033B" strokeWidth="2" strokeLinejoin="round" fill="none"/>
          <path d="M32 30v6" stroke="#E4033B" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="32" cy="40" r="1.5" fill="#E4033B"/>
        </svg>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  )
})

ErrorState.displayName = 'ErrorState'

export default ErrorState
