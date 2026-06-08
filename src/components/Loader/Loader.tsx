import React from 'react'
import styles from './Loader.module.scss'

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg'
  fullPage?: boolean
  text?: string
}

const Loader = React.memo<LoaderProps>(({
  size = 'md',
  fullPage = false,
  text,
}) => {
  const content = (
    <div className={`${styles.container} ${fullPage ? styles['container--fullPage'] : ''}`} role="status" aria-live="polite">
      <div className={`${styles.spinner} ${styles[`spinner--${size}`]}`} aria-hidden="true" />
      {text && <p className={styles.text}>{text}</p>}
      <span className="sr-only">{text || 'Loading...'}</span>
    </div>
  )

  return content
})

Loader.displayName = 'Loader'

// Skeleton loader component
interface SkeletonProps {
  width?: string | number
  height?: string | number
  borderRadius?: string | number
  className?: string
}

export const Skeleton = React.memo<SkeletonProps>(({
  width = '100%',
  height = 16,
  borderRadius = 4,
  className = '',
}) => {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{ width, height, borderRadius }}
      aria-hidden="true"
    />
  )
})

Skeleton.displayName = 'Skeleton'

// Table skeleton rows
export const TableSkeleton = React.memo<{ rows?: number; cols?: number }>(({
  rows = 5,
  cols = 6,
}) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} aria-hidden="true">
          {Array.from({ length: cols }).map((_, j) => (
            <td key={j} style={{ padding: '16px 20px' }}>
              <Skeleton height={14} width={j === 0 ? '60%' : j === cols - 1 ? 80 : '80%'} />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
})

TableSkeleton.displayName = 'TableSkeleton'

export default Loader
