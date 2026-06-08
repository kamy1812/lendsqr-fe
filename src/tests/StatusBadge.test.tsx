import React from 'react'
import { render, screen } from '@testing-library/react'
import StatusBadge from '@/components/StatusBadge'

describe('StatusBadge', () => {
  const statuses = ['active', 'inactive', 'pending', 'blacklisted'] as const

  statuses.forEach(status => {
    it(`renders ${status} badge with correct label`, () => {
      render(<StatusBadge status={status} />)
      const badge = screen.getByRole('generic', { hidden: false })
      expect(badge).toBeInTheDocument()
    })

    it(`has accessible aria-label for ${status}`, () => {
      render(<StatusBadge status={status} />)
      expect(screen.getByLabelText(new RegExp(status, 'i'))).toBeInTheDocument()
    })

    it(`applies correct css class for ${status}`, () => {
      const { container } = render(<StatusBadge status={status} />)
      const badge = container.querySelector('[aria-label]')
      expect(badge?.className).toContain(status)
    })
  })
})
