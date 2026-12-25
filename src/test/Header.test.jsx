import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, act, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'

import Header from '../components/layout/Header'

const mockSearchContext = {
  search: '',
  setSearch: vi.fn(),
  selectedFile: null,
  setSelectedFile: vi.fn(),
  heroPassed: false,
}

const mockChangeLanguage = vi.fn()


vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key, options) => options?.defaultValue || key,
    i18n: {
      language: 'az',
      resolvedLanguage: 'az',
      changeLanguage: mockChangeLanguage,
    },
  }),
}))

vi.mock('../context/useSearchContext', () => ({
  useSearchContext: () => mockSearchContext,
}))

vi.mock('../components/modals/QuoteRequestModal', () => ({
  default: ({ isOpen, onClose }) =>
    isOpen ? (
      <div role="dialog" aria-label="RFQ modal">
        <button type="button" onClick={onClose}>
          Modal close
        </button>
      </div>
    ) : null,
}))

function LocationDisplay() {
  const location = useLocation()

  return (
    <div data-testid="current-location">
      {location.pathname}
      {location.search}
      {location.hash}
    </div>
  )
}

function renderHeader(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Header />
      <LocationDisplay />
    </MemoryRouter>,
  )
}

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    mockSearchContext.search = ''
    mockSearchContext.selectedFile = null
    mockSearchContext.heroPassed = false

    mockChangeLanguage.mockResolvedValue(undefined)

    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  it('Header düzgün render olunmalıdır', () => {
    renderHeader()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByAltText('SpareHVAC')).toBeInTheDocument()
  })

  it('Loqo ana səhifəyə yönləndirməlidir', async () => {
    const user = userEvent.setup()

    renderHeader('/products')

    await user.click(screen.getByRole('link', { name: 'SpareHVAC' }))

    expect(screen.getByTestId('current-location')).toHaveTextContent('/')
  })

  it('Naviqasiya menyusu görünməlidir', () => {
    renderHeader()

    expect(
      screen.getByRole('navigation', { name: 'header.navigation' }),
    ).toBeInTheDocument()
  })

  // --------------------------------------------------
  // LANGUAGE
  // --------------------------------------------------

  it('Cari dil göstərilməlidir', () => {
    renderHeader()

    expect(screen.getByText('AZ')).toBeInTheDocument()
  })

  it('Dil menyusu açılıb bağlanmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    const languageButton = screen.getByRole('button', {
      name: /AZ/,
    })

    expect(languageButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(languageButton)

    expect(languageButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Azərbaycan')).toBeInTheDocument()
    expect(screen.getByText('English')).toBeInTheDocument()
    expect(screen.getByText('Русский')).toBeInTheDocument()

    await user.click(languageButton)

    expect(languageButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('Dil seçildikdə changeLanguage çağırılmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByRole('button', { name: /AZ/ }))
    await user.click(screen.getByRole('button', { name: /EN.*English/i }))

    await waitFor(() => {
      expect(mockChangeLanguage).toHaveBeenCalledWith('en')
    })

    expect(localStorage.getItem('language')).toBe('en')
  })

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------

  it('Axtarış inputu görünməlidir', () => {
    renderHeader('/products')

    expect(
      screen.getByRole('searchbox', { name: 'header.searchLabel' }),
    ).toBeInTheDocument()
  })

  it('Axtarış dəyəri dəyişdikdə setSearch çağırılmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader('/products')

    const input = screen.getByRole('searchbox', {
      name: 'header.searchLabel',
    })

    await user.type(input, 'Compressor')

    expect(mockSearchContext.setSearch).toHaveBeenCalled()
  })

  it('Boş axtarış göndərilməməlidir', async () => {
    const user = userEvent.setup()

    renderHeader('/products')

    const submitButton = screen.getByRole('button', {
      name: 'common.search',
    })

    expect(submitButton).toBeDisabled()

    await user.click(submitButton)

    expect(screen.getByTestId('current-location')).toHaveTextContent('/products')
  })

  it('Axtarış sorğusu məhsullar səhifəsinə göndərilməlidir', () => {
    mockSearchContext.search = '  Compressor  '

    renderHeader('/')

    fireEvent.submit(screen.getByRole('search'))

    expect(screen.getByTestId('current-location')).toHaveTextContent(
      '/products?search=Compressor',
    )
  })

  it('Axtarış sorğusunda xüsusi simvollar encode edilməlidir', () => {
    mockSearchContext.search = 'AC motor & fan'

    renderHeader('/')

    fireEvent.submit(screen.getByRole('search'))

    expect(screen.getByTestId('current-location')).toHaveTextContent(
      '/products?search=AC%20motor%20%26%20fan',
    )
  })

  // --------------------------------------------------
  // IMAGE UPLOAD
  // --------------------------------------------------

  it('Şəkil seçmə düyməsi file input-u açmalıdır', async () => {
    const user = userEvent.setup()

    const clickSpy = vi
      .spyOn(HTMLInputElement.prototype, 'click')
      .mockImplementation(() => {})

    renderHeader('/products')

    await user.click(
      screen.getByRole('button', { name: 'header.selectImage' }),
    )

    expect(clickSpy).toHaveBeenCalled()
  })

  it('Şəkil seçildikdə setSelectedFile çağırılmalıdır', () => {
    renderHeader('/products')

    const fileInput = document.querySelector('input[type="file"]')
    const file = new File(['image content'], 'compressor.png', {
      type: 'image/png',
    })

    fireEvent.change(fileInput, {
      target: {
        files: [file],
      },
    })

    expect(mockSearchContext.setSelectedFile).toHaveBeenCalledWith(file)
    expect(fileInput.value).toBe('')
  })

  it('Şəkil seçilmədikdə setSelectedFile çağırılmamalıdır', () => {
    renderHeader('/products')

    const fileInput = document.querySelector('input[type="file"]')

    fireEvent.change(fileInput, {
      target: {
        files: [],
      },
    })

    expect(mockSearchContext.setSelectedFile).not.toHaveBeenCalled()
  })

  it('Seçilmiş faylın məlumatı göstərilməlidir', () => {
    mockSearchContext.selectedFile = {
        name: 'compressor.png',
    }

    renderHeader('/products')

    expect(
        screen.getByText('compressor.png header.fileSelected'),
    ).toBeInTheDocument()
    })

  it('Seçilmiş fayl silinməlidir', async () => {
    const user = userEvent.setup()

    mockSearchContext.selectedFile = {
      name: 'compressor.png',
    }

    renderHeader('/products')

    await user.click(
      screen.getByRole('button', { name: 'header.removeFile' }),
    )

    expect(mockSearchContext.setSelectedFile).toHaveBeenCalledWith(null)
  })

  // --------------------------------------------------
  // QUOTE MODAL
  // --------------------------------------------------

  it('RFQ düyməsi modalı açmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByText('RFQ'))

    expect(screen.getByRole('dialog', { name: 'RFQ modal' })).toBeInTheDocument()
  })

  it('Modal bağlandıqda gizlənməlidir', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByText('RFQ'))
    await user.click(screen.getByText('Modal close'))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('Mobil RFQ düyməsi modalı açmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByText('header.getQuote'))

    expect(screen.getByRole('dialog', { name: 'RFQ modal' })).toBeInTheDocument()
  })

  // --------------------------------------------------
  // MOBILE MENU
  // --------------------------------------------------

  it('Mobil menyu açılıb bağlanmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    const toggle = screen.getByRole('button', {
      name: 'header.openMenu',
    })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)

    expect(
      screen.getByRole('button', { name: 'header.closeMenu' }),
    ).toHaveAttribute('aria-expanded', 'true')

    await user.click(
      screen.getByRole('button', { name: 'header.closeMenu' }),
    )

    expect(
      screen.getByRole('button', { name: 'header.openMenu' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('Mobil menyu açıldıqda navigation is-open class almalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(
      screen.getByRole('button', { name: 'header.openMenu' }),
    )

    expect(
      screen.getByRole('navigation', { name: 'header.navigation' }),
    ).toHaveClass('is-open')
  })

  // --------------------------------------------------
  // CATEGORIES
  // --------------------------------------------------

  it('Kateqoriya menyusu açılıb bağlanmalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    const button = screen.getByRole('button', {
      name: /header.allCategories/,
    })

    expect(button).toHaveAttribute('aria-expanded', 'false')

    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByRole('heading', { name: 'header.productCategories' }),
    ).toBeInTheDocument()

    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('Kateqoriyalar menyusunda kateqoriya linkləri göstərilməlidir', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(
      screen.getByRole('button', { name: /header.allCategories/ }),
    )

    const categoryLinks = document.querySelectorAll(
      '.site-header__category-item',
    )

    expect(categoryLinks.length).toBeGreaterThan(0)
  })

  it('Kateqoriya seçildikdə uyğun səhifəyə keçilməlidir', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(
      screen.getByRole('button', { name: /header.allCategories/ }),
    )

    const categoryLink = document.querySelector(
      '.site-header__category-item',
    )

    expect(categoryLink).toBeInTheDocument()

    await user.click(categoryLink)

    expect(screen.getByTestId('current-location')).toHaveTextContent(
      '/products/category/',
    )
  })

  it('Bütün məhsullara keçid kateqoriya menyusunu bağlamalıdır', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(
      screen.getByRole('button', { name: /header.allCategories/ }),
    )

    await user.click(screen.getByText('header.viewAllParts'))

    expect(screen.getByTestId('current-location')).toHaveTextContent('/products')
    expect(
      screen.getByRole('button', { name: /header.allCategories/ }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  it('Brands linki düzgün səhifəyə yönləndirməlidir', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByRole('link', { name: 'header.brands' }))

    expect(screen.getByTestId('current-location')).toHaveTextContent('/brands')
  })

  it('FAQ linki düzgün səhifəyə yönləndirməlidir', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByRole('link', { name: 'header.faq' }))

    expect(screen.getByTestId('current-location')).toHaveTextContent('/faq')
  })

  it('Contact linki düzgün səhifəyə yönləndirməlidir', async () => {
    const user = userEvent.setup()

    renderHeader()

    await user.click(screen.getByRole('link', { name: 'header.contact' }))

    expect(screen.getByTestId('current-location')).toHaveTextContent('/contact')
  })

  it('Məhsul səhifəsində kateqoriya düyməsi aktiv olmalıdır', () => {
    renderHeader('/products/compressor')

    expect(
      screen.getByRole('button', { name: /header.allCategories/ }),
    ).toHaveClass('is-active')
  })

  it('Compare linki düzgün göstərilməlidir', () => {
    renderHeader('/products')

    expect(
      screen.getByRole('link', { name: 'header.compare' }),
    ).toHaveAttribute('href', '/compare')
  })

  // --------------------------------------------------
  // PROCESS NAVIGATION
  // --------------------------------------------------

  it('Başqa səhifədən process linkinə klik ana səhifəyə yönləndirməlidir', async () => {
    const user = userEvent.setup()

    renderHeader('/products')

    await user.click(screen.getByRole('link', { name: 'header.process' }))

    expect(screen.getByTestId('current-location')).toHaveTextContent(
      '/#home-process',
    )
  })

  it('Ana səhifədə process linkinə klik bölməni scroll etməlidir', async () => {
    const user = userEvent.setup()

    const scrollIntoView = vi.fn()

    const processSection = document.createElement('div')
    processSection.id = 'home-process'
    processSection.scrollIntoView = scrollIntoView

    document.body.appendChild(processSection)

    try {
      renderHeader('/')

      await user.click(screen.getByRole('link', { name: 'header.process' }))

      expect(scrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      })

      expect(window.location.hash).toBe('#home-process')
    } finally {
      processSection.remove()
    }
  })

  it('Ana səhifədə #home-process hash olduqda avtomatik scroll etməlidir', async () => {
    vi.useFakeTimers()

    const scrollIntoView = vi.fn()

    const processSection = document.createElement('div')
    processSection.id = 'home-process'
    processSection.scrollIntoView = scrollIntoView

    document.body.appendChild(processSection)

    try {
      renderHeader('/#home-process')

      expect(scrollIntoView).not.toHaveBeenCalled()

      act(() => {
        vi.advanceTimersByTime(150)
      })

      expect(scrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      })
    } finally {
      processSection.remove()
      vi.useRealTimers()
    }
  })

  it('Ana səhifədə fərqli hash olduqda avtomatik scroll etməməlidir', () => {
    vi.useFakeTimers()

    const scrollIntoView = vi.fn()

    const processSection = document.createElement('div')
    processSection.id = 'home-process'
    processSection.scrollIntoView = scrollIntoView

    document.body.appendChild(processSection)

    try {
      renderHeader('/#other-section')

      act(() => {
        vi.advanceTimersByTime(200)
      })

      expect(scrollIntoView).not.toHaveBeenCalled()
    } finally {
      processSection.remove()
      vi.useRealTimers()
    }
  })

  it('Ana səhifədən kənarda avtomatik scroll etməməlidir', () => {
    vi.useFakeTimers()

    const scrollIntoView = vi.fn()

    const processSection = document.createElement('div')
    processSection.id = 'home-process'
    processSection.scrollIntoView = scrollIntoView

    document.body.appendChild(processSection)

    try {
      renderHeader('/products#home-process')

      act(() => {
        vi.advanceTimersByTime(200)
      })

      expect(scrollIntoView).not.toHaveBeenCalled()
    } finally {
      processSection.remove()
      vi.useRealTimers()
    }
  })

  // --------------------------------------------------
  // HEADER SEARCH VISIBILITY
  // --------------------------------------------------

  it('Ana səhifədə hero keçilməyibsə kompakt axtarış görünməməlidir', () => {
    mockSearchContext.heroPassed = false

    renderHeader('/')

    expect(
      document.querySelector('.site-header__search'),
    ).not.toHaveClass('site-header__search--compact')
  })

  it('Ana səhifədə hero keçildikdə kompakt axtarış görünməlidir', () => {
    mockSearchContext.heroPassed = true

    renderHeader('/')

    expect(
      document.querySelector('.site-header__search'),
    ).toHaveClass('site-header__search--compact')
  })

  it('Digər səhifələrdə kompakt axtarış görünməlidir', () => {
    mockSearchContext.heroPassed = false

    renderHeader('/products')

    expect(
      document.querySelector('.site-header__search'),
    ).toHaveClass('site-header__search--compact')
  })
})
