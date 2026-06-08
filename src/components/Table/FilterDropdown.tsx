import React, { useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import styles from './FilterDropdown.module.scss'
import Button from '@/components/Button'
import type { UserFilters } from '@/types'
import { USER_STATUS_OPTIONS } from '@/constants'

interface FilterDropdownProps {
  isOpen: boolean
  onClose: () => void
  currentFilters: UserFilters
  organizations: string[]
  onApply: (filters: UserFilters) => void
  anchorRef: React.RefObject<HTMLElement>
}

const FilterDropdown = React.memo<FilterDropdownProps>(({
  isOpen,
  onClose,
  currentFilters,
  organizations,
  onApply,
  anchorRef,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { register, handleSubmit, reset } = useForm<UserFilters>({
    defaultValues: currentFilters,
  })

  // Reposition dropdown relative to anchor
  useEffect(() => {
    if (isOpen && dropdownRef.current && anchorRef.current) {
      const anchor = anchorRef.current.getBoundingClientRect()
      const dropdown = dropdownRef.current
      dropdown.style.top = `${anchor.bottom + 8}px`
      dropdown.style.left = `${Math.max(8, anchor.left)}px`
    }
  }, [isOpen, anchorRef])

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
        anchorRef.current && !anchorRef.current.contains(e.target as Node)
      ) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen, onClose, anchorRef])

  if (!isOpen) return null

  const onSubmit = (data: UserFilters) => {
    // Remove empty string values
    const cleaned = Object.fromEntries(
      Object.entries(data).filter(([, v]) => v !== '' && v !== undefined)
    ) as UserFilters
    onApply(cleaned)
    onClose()
  }

  const handleReset = () => {
    reset({})
    onApply({})
    onClose()
  }

  return (
    <div
      ref={dropdownRef}
      className={styles.dropdown}
      role="dialog"
      aria-label="Filter users"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.fields}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="filter-org">Organization</label>
            <select id="filter-org" className={styles.select} {...register('organization')}>
              <option value="">Select</option>
              {organizations.map(org => (
                <option key={org} value={org}>{org}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="filter-username">Username</label>
            <input
              id="filter-username"
              type="text"
              className={styles.input}
              placeholder="User"
              {...register('username')}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="filter-email">Email</label>
            <input
              id="filter-email"
              type="email"
              className={styles.input}
              placeholder="Email"
              {...register('email')}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="filter-date">Date</label>
            <input
              id="filter-date"
              type="date"
              className={styles.input}
              {...register('dateJoined')}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="filter-phone">Phone Number</label>
            <input
              id="filter-phone"
              type="tel"
              className={styles.input}
              placeholder="Phone Number"
              {...register('phoneNumber')}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="filter-status">Status</label>
            <select id="filter-status" className={styles.select} {...register('status')}>
              {USER_STATUS_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleReset}
          >
            Reset
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
          >
            Filter
          </Button>
        </div>
      </form>
    </div>
  )
})

FilterDropdown.displayName = 'FilterDropdown'

export default FilterDropdown
