import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { SubTable } from '@/components/tables/sub-table'
import { Product } from '@/types'
import * as nextIntl from 'next-intl'

const mockProduct: Product = {
  id: 1,
  name: "Test Laptop",
  category: "Electronics",
  brand: "BrandX",
  status: "in_stock",
  price: 999,
  rating: 4.5,
  reviewCount: 12,
  createdAt: "2026-05-14",
  description: "A premium laptop test data item.",
  variants: [
    { id: 101, sku: "LAP-123", color: "Silver", size: "16-inch", stock: 5, price: 999 }
  ]
}

describe('SubTable Component Localization & Render tests', () => {
  
  it('should render nested variants columns and matching SKU text values', () => {
    render(<SubTable product={mockProduct} />)
    
    // Verifies that headers and content render correctly
    expect(screen.getByText('sku')).toBeInTheDocument()
    expect(screen.getByText('LAP-123')).toBeInTheDocument()
    expect(screen.getByText('Silver')).toBeInTheDocument()
  })

  it('should apply the correct RTL layout direction attribute when the active locale is Arabic', () => {
    // Dynamic override for RTL testing
    vi.spyOn(nextIntl, 'useLocale').mockReturnValue('ar')
    
    const { container } = render(<SubTable product={mockProduct} />)
    const tableWrapper = container.firstChild as HTMLElement

    expect(tableWrapper).toHaveAttribute('dir', 'rtl')
  })
})
