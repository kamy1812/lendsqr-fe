import React from 'react'
import styles from './Pagination.module.scss'
import { PAGE_SIZE_OPTIONS } from '@/constants'
import type { PaginationMeta } from '@/types'

interface PaginationProps {
  meta: PaginationMeta
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

const Pagination = React.memo<PaginationProps>(({
  meta,
  onPageChange,
  onPageSizeChange,
}) => {
  const { page, pageSize, total, totalPages } = meta

  const getPageNumbers = (): (number | '...')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    const pages: (number | '...')[] = []
    if (page <= 4) {
      pages.push(1, 2, 3, 4, 5, '...', totalPages)
    } else if (page >= totalPages - 3) {
      pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
    } else {
      pages.push(1, '...', page - 1, page, page + 1, '...', totalPages)
    }
    return pages
  }

  const pageNumbers = getPageNumbers()
  const startItem = (page - 1) * pageSize + 1
  const endItem = Math.min(page * pageSize, total)

  return (
    <nav className={styles.pagination} aria-label="Pagination navigation">
      <div className={styles.info}>
        <span>Showing</span>
        <select
          className={styles.pageSizeSelect}
          value={pageSize}
          onChange={(e) => {
            onPageSizeChange(Number(e.target.value))
            onPageChange(1)
          }}
          aria-label="Rows per page"
        >
          {PAGE_SIZE_OPTIONS.map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
        <span>out of <strong>{total.toLocaleString()}</strong></span>
        <span className={styles.itemRange}>({startItem}–{endItem})</span>
      </div>

      <div className={styles.controls}>
        <button
          className={`${styles.navBtn} ${styles['navBtn--arrow']}`}
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
            <path d="M7 1L2 6l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className={styles.pages} role="list">
          {pageNumbers.map((p, i) => (
            p === '...'
              ? <span key={`ellipsis-${i}`} className={styles.ellipsis} role="listitem" aria-hidden="true">...</span>
              : (
                <button
                  key={p}
                  role="listitem"
                  className={`${styles.pageBtn} ${p === page ? styles['pageBtn--active'] : ''}`}
                  onClick={() => onPageChange(p as number)}
                  aria-label={`Page ${p}`}
                  aria-current={p === page ? 'page' : undefined}
                >
                  {p}
                </button>
              )
          ))}
        </div>

        <button
          className={`${styles.navBtn} ${styles['navBtn--arrow']}`}
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
        >
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
            <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </nav>
  )
})

Pagination.displayName = 'Pagination'

export default Pagination
