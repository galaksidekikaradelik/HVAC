
import { useRef, useState, useEffect } from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import {
  Menu,
  X,
  Search,
  UserRound,
  ClipboardList,
  ArrowUpRight,
  ChevronDown,
  Camera,
  Truck,
  Fan,
  Snowflake,
  Thermometer,
  Settings,
  Cog,
  CircuitBoard,
  Wrench,
  Wind,
  Flame,
  Droplets,
  Package,
  Scale,
} from 'lucide-react'

import logo from '../../assets/images/logo.webp'
import { PRODUCT_CATEGORIES } from '../../data/productCategories'
import QuoteRequestModal from '../modals/QuoteRequestModal'
import Auth from '../../pages/Auth'
import { useSearchContext } from '../../context/useSearchContext'

const CATEGORY_ICONS = [
  Fan,
  Snowflake,
  Thermometer,
  Settings,
  Cog,
  CircuitBoard,
  Wrench,
  Wind,
  Flame,
  Droplets,
  Package,
]

const LANGUAGES = [
  { code: 'az', label: 'Azərbaycan' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  const fileInputRef = useRef(null)

  const { t, i18n } = useTranslation()

  const currentLanguage = (
    i18n.resolvedLanguage || i18n.language || 'az'
  ).split('-')[0].toLowerCase()

  const {
    search,
    setSearch,
    selectedFile,
    setSelectedFile,
    heroPassed,
  } = useSearchContext()

  const location = useLocation()
  const navigate = useNavigate()

  const isHomePage = location.pathname === '/'
  const showHeaderSearch = !isHomePage || heroPassed

  const NAV_LINKS = [
    { label: t('header.brands'), path: '/brands' },
    { label: t('header.compatibility'), path: '/compatibility' },
    { label: t('header.process'), path: '/#home-process' },
    { label: t('header.faq'), path: '/faq' },
    { label: t('header.contact'), path: '/contact' },
  ]

  const closeMenus = () => {
    setMenuOpen(false)
    setCategoriesOpen(false)
    setLanguageOpen(false)
  }

  const changeLanguage = async (code) => {
    await i18n.changeLanguage(code)
    localStorage.setItem('language', code)
    setLanguageOpen(false)
  }

  const openQuote = () => {
    closeMenus()
    setQuoteOpen(true)
  }

  const openAuth = () => {
    closeMenus()
    setAuthOpen(true)
  }

  const closeAuth = () => {
    setAuthOpen(false)
  }

  const handleSearch = (event) => {
    event.preventDefault()

    const query = search.trim()

    if (!query) return

    closeMenus()
    navigate(`/products?search=${encodeURIComponent(query)}`)
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    setSelectedFile(file)
    event.target.value = ''
  }

  const handleProcessNavigation = (event) => {
    event.preventDefault()
    closeMenus()

    if (location.pathname !== '/') {
      navigate('/#home-process')
      return
    }

    document.getElementById('home-process')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    window.history.replaceState(null, '', '/#home-process')
  }

  useEffect(() => {
    if (location.pathname !== '/') return
    if (location.hash !== '#home-process') return

    const scrollToProcess = () => {
      document.getElementById('home-process')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }

    const timer = setTimeout(scrollToProcess, 150)

    return () => clearTimeout(timer)
  }, [location.pathname, location.hash])

  const productsActive =
    location.pathname === '/products' ||
    location.pathname.startsWith('/products/')

  return (
    <>
      {/* TOP BAR */}
      <div className="site-header__top">
        <div className="container site-header__top-inner">

          <span className="site-header__top-caption">
            {t('header.topCaption')}
          </span>

          <div className="site-header__top-links">

            <span className="site-header__top-item">
              <Truck size={15} />
              {t('header.trackRequest')}
            </span>

            <span className="site-header__top-divider" />

            <div className="site-header__language">

              <button
                type="button"
                className="site-header__language-button"
                onClick={() => setLanguageOpen((prev) => !prev)}
                aria-expanded={languageOpen}
                aria-haspopup="true"
              >
                <span className="is-current">
                  {currentLanguage.toUpperCase()}
                </span>

                <ChevronDown
                  size={14}
                  className={languageOpen ? 'is-rotated' : ''}
                />
              </button>

              {languageOpen && (
                <div className="site-header__language-menu">

                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      className={
                        currentLanguage === item.code ? 'is-active' : ''
                      }
                      onClick={() => changeLanguage(item.code)}
                    >
                      <span>{item.code.toUpperCase()}</span>
                      {item.label}
                    </button>
                  ))}

                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="site-header">

        <div className="site-header__main">
          <div className="container site-header__main-inner">

            {/* LOGO */}
            <Link
              to="/"
              className="site-header__logo"
              aria-label="SpareHVAC"
              onClick={closeMenus}
            >
              <img src={logo} alt="SpareHVAC" />
            </Link>

            {/* SEARCH */}
            <form
              className={`site-header__search ${
                showHeaderSearch ? 'site-header__search--compact' : ''
              }`}
              role="search"
              onSubmit={handleSearch}
            >
              <Search size={19} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('header.searchPlaceholder')}
                aria-label={t('header.searchLabel')}
              />

              <button
                type="button"
                className="site-header__search-camera"
                onClick={() => fileInputRef.current?.click()}
                aria-label={t('header.selectImage')}
              >
                <Camera size={17} />
              </button>

              <button
                type="submit"
                aria-label={t('common.search')}
                disabled={!search.trim()}
              >
                <ArrowUpRight size={18} />
              </button>
            </form>

            {/* COMPARE */}
            <Link
              to="/compare"
              className={`site-header__compare ${
                showHeaderSearch ? 'site-header__compare--visible' : ''
              }`}
              onClick={closeMenus}
              aria-label={t('header.compare')}
            >
              <Scale size={19} />
              <span>{t('header.compare')}</span>
            </Link>

            {/* FILE INPUT */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="site-header__file-input"
              onChange={handleFileChange}
            />

            {/* QUICK ACTIONS */}
            <div className="site-header__quick-actions">

              {/* ACCOUNT */}
              <button
                type="button"
                className="site-header__quick-action"
                onClick={openAuth}
                aria-label={t('header.account')}
              >
                <UserRound size={21} />
                <span>{t('header.account')}</span>
              </button>

              {/* RFQ */}
              <button
                type="button"
                className="site-header__quick-action"
                onClick={openQuote}
              >
                <ClipboardList size={21} />
                <span>RFQ</span>
              </button>

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="site-header__mobile-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen ? t('header.closeMenu') : t('header.openMenu')
              }
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>

        {/* SELECTED FILE */}
        {selectedFile && (
          <div className="site-header__file-status">

            <Camera size={14} />

            <span>
              {selectedFile.name} {t('header.fileSelected')}
            </span>

            <button
              type="button"
              onClick={() => setSelectedFile(null)}
              aria-label={t('header.removeFile')}
            >
              <X size={14} />
            </button>

          </div>
        )}

        {/* NAVIGATION */}
        <div className="site-header__navigation">

          <div className="container site-header__navigation-inner">

            <nav
              id="main-navigation"
              className={`site-header__nav ${
                menuOpen ? 'is-open' : ''
              }`}
              aria-label={t('header.navigation')}
            >

              {/* CATEGORIES */}
              <div className="site-header__dropdown site-header__categories">

                <button
                  type="button"
                  className={`site-header__categories-button ${
                    productsActive ? 'is-active' : ''
                  }`}
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  aria-expanded={categoriesOpen}
                  aria-controls="header-categories-menu"
                >
                  <Menu size={19} />

                  <span>{t('header.allCategories')}</span>

                  <ChevronDown
                    size={17}
                    className={categoriesOpen ? 'is-rotated' : ''}
                  />
                </button>

                {categoriesOpen && (
                  <div
                    className="site-header__dropdown-panel site-header__dropdown-panel--categories"
                    id="header-categories-menu"
                  >

                    <div className="site-header__category-menu-heading">
                      <div>
                        <h3>{t('header.productCategories')}</h3>
                      </div>
                    </div>

                    <div className="site-header__category-grid">

                      {PRODUCT_CATEGORIES.map((category, index) => {
                        const Icon = CATEGORY_ICONS[index] || Package

                        return (
                          <Link
                            key={category.id}
                            to={`/products/category/${category.slug}`}
                            className="site-header__category-item"
                            onClick={closeMenus}
                          >
                            <span className="site-header__category-icon">
                              <Icon size={19} strokeWidth={1.7} />
                            </span>

                            <span className="site-header__category-name">
                              {t(`header.categoryNames.${category.slug}`, {
                                defaultValue: category.title,
                              })}
                            </span>

                            <ArrowUpRight
                              size={15}
                              className="site-header__category-arrow"
                            />
                          </Link>
                        )
                      })}

                    </div>

                    <Link
                      to="/products"
                      className="site-header__category-footer"
                      onClick={closeMenus}
                    >
                      {t('header.viewAllParts')}
                      <ArrowUpRight size={16} />
                    </Link>

                  </div>
                )}

              </div>

              {/* NAV LINKS */}
              {NAV_LINKS.map((item) => {
                const isProcessLink =
                  item.path === '/#home-process'

                if (isProcessLink) {
                  return (
                    <a
                      key={item.path}
                      href="/#home-process"
                      onClick={handleProcessNavigation}
                      className="site-header__nav-link"
                    >
                      {item.label}
                    </a>
                  )
                }

                const active =
                  location.pathname === item.path ||
                  location.pathname.startsWith(`${item.path}/`)

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenus}
                    className={`site-header__nav-link ${
                      active ? 'is-active' : ''
                    }`}
                  >
                    {item.label}
                  </NavLink>
                )
              })}

              {/* MOBILE RFQ */}
              <button
                type="button"
                className="site-header__mobile-rfq"
                onClick={openQuote}
              >
                {t('header.getQuote')}
                <ArrowUpRight size={18} />
              </button>

            </nav>
          </div>
        </div>

      </header>

      {/* RFQ MODAL */}
      <QuoteRequestModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />

      {/* AUTH MODAL */}
      <Auth
        isOpen={authOpen}
        onClose={closeAuth}
      />

    </>
  )
}
