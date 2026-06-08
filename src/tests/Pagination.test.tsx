import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Pagination from '@/components/Pagination'
import type { PaginationMeta } from '@/types'

const baseMeta: PaginationMeta = {
  page: 1,
  pageSize: 10,
  total: 100,
  totalPages: 10,
}

describe('Pagination', () => {
  it('renders total count', () => {
    render(
      <Pagination meta={baseMeta} onPageChange={jest.fn()} onPageSizeChange={jest.fn()} />
    )
    expect(screen.getByText(/100/)).toBeInTheDocument()
  })

  it('disables previous button on first page', () => {
    render(
      <Pagination meta={baseMeta} onPageChange={jest.fn()} onPageSizeChange={jest.fn()} />
    )
    expect(screen.getByLabelText(/previous page/i)).toBeDisabled()
  })

  it('disables next button on last page', () => {
    const meta = { ...baseMeta, page: 10 }
    render(
      <Pagination meta={meta} onPageChange={jest.fn()} onPageSizeChange={jest.fn()} />
    )
    expect(screen.getByLabelText(/next page/i)).toBeDisabled()
  })

  it('calls onPageChange with correct page on next', () => {
    const onPageChange = jest.fn()
    const meta = { ...baseMeta, page: 3 }
    render(
      <Pagination meta={meta} onPageChange={onPageChange} onPageSizeChange={jest.fn()} />
    )
    fireEvent.click(screen.getByLabelText(/next page/i))
    expect(onPageChange).toHaveBeenCalledWith(4)
  })

  it('calls onPageChange with correct page on previous', () => {
    const onPageChange = jest.fn()
    const meta = { ...baseMeta, page: 5 }
    render(
      <Pagination meta={meta} onPageChange={onPageChange} onPageSizeChange={jest.fn()} />
    )
    fireEvent.click(screen.getByLabelText(/previous page/i))
    expect(onPageChange).toHaveBeenCalledWith(4)
  })

  it('marks current page as active with aria-current', () => {
    const meta = { ...baseMeta, page: 3 }
    render(
      <Pagination meta={meta} onPageChange={jest.fn()} onPageSizeChange={jest.fn()} />
    )
    const currentPage = screen.getByLabelText(/page 3/i)
    expect(currentPage).toHaveAttribute('aria-current', 'page')
  })

  it('calls onPageSizeChange when dropdown changes', () => {
    const onPageSizeChange = jest.fn()
    render(
      <Pagination meta={baseMeta} onPageChange={jest.fn()} onPageSizeChange={onPageSizeChange} />
    )
    fireEvent.change(screen.getByLabelText(/rows per page/i), { target: { value: '20' } })
    expect(onPageSizeChange).toHaveBeenCalledWith(20)
  })

  it('has accessible navigation label', () => {
    render(
      <Pagination meta={baseMeta} onPageChange={jest.fn()} onPageSizeChange={jest.fn()} />
    )
    expect(screen.getByRole('navigation', { name: /pagination/i })).toBeInTheDocument()
  })
})
