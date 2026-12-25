
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import App from '../App'

import { vi } from 'vitest'

// Layout və digər komponentləri test üçün sadələşdiririk.
vi.mock('../components/layout/SiteLayout', async () => {
  const { Outlet } = await import('react-router-dom')

  return {
    default: () => (
      <main>
        <Outlet />
      </main>
    ),
  }
})

vi.mock('../context/SearchProvider', () => ({
  SearchProvider: ({ children }) => <>{children}</>,
}))

vi.mock('../components/ui/PagePlaceholder', () => ({
  default: ({ title }) => <div>{title}</div>,
}))

vi.mock('../pages/Home', () => ({
  default: () => <div>Home test page</div>,
}))

vi.mock('../pages/Products', () => ({
  default: () => <div>Products test page</div>,
}))

vi.mock('../pages/ProductDetail', () => ({
  default: () => <div>Product detail test page</div>,
}))

vi.mock('../pages/ProductCategory', () => ({
  default: () => <div>Product category test page</div>,
}))

vi.mock('../pages/Brands', () => ({
  default: () => <div>Brands test page</div>,
}))

vi.mock('../pages/FAQ', () => ({
  default: () => <div>FAQ test page</div>,
}))

vi.mock('../pages/Contact', () => ({
  default: () => <div>Contact test page</div>,
}))

describe('SpareHVAC App Routing', () => {
  beforeEach(() => {
    cleanup()
    window.history.pushState({}, '', '/')
  })

  it('Home səhifəsi açılmalıdır', () => {
    render(<App />)

    expect(screen.getByText('Home test page')).toBeInTheDocument()
  })

  it('Products səhifəsi açılmalıdır', () => {
    window.history.pushState({}, '', '/products')

    render(<App />)

    expect(screen.getByText('Products test page')).toBeInTheDocument()
  })

  it('Product Detail səhifəsi açılmalıdır', () => {
    window.history.pushState({}, '', '/products/test-product')

    render(<App />)

    expect(screen.getByText('Product detail test page')).toBeInTheDocument()
  })

  it('Product Category səhifəsi açılmalıdır', () => {
    window.history.pushState(
      {},
      '',
      '/products/category/compressors'
    )

    render(<App />)

    expect(screen.getByText('Product category test page')).toBeInTheDocument()
  })

  it('Brands səhifəsi açılmalıdır', () => {
    window.history.pushState({}, '', '/brands')

    render(<App />)

    expect(screen.getByText('Brands test page')).toBeInTheDocument()
  })

  it('FAQ səhifəsi açılmalıdır', () => {
    window.history.pushState({}, '', '/faq')

    render(<App />)

    expect(screen.getByText('FAQ test page')).toBeInTheDocument()
  })

  it('Contact səhifəsi açılmalıdır', () => {
    window.history.pushState({}, '', '/contact')

    render(<App />)

    expect(screen.getByText('Contact test page')).toBeInTheDocument()
  })

  it('Mövcud olmayan səhifədə 404 göstərilməlidir', () => {
    window.history.pushState({}, '', '/unknown-page')

    render(<App />)

    expect(
      screen.getByText('404 — Səhifə tapılmadı')
    ).toBeInTheDocument()
  })
})
