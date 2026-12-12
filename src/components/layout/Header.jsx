
import { useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Menu,
  X,
  Search,
  UserRound,
  ClipboardList,
  ShoppingCart,
  ArrowUpRight,
  ChevronDown,
  PackageSearch,
  Wrench,
  Truck,
  Camera,
} from 'lucide-react'

import logo from '../../assets/images/logo.webp'
import { PRODUCT_CATEGORIES } from '../../data/productCategories'
import QuoteRequestModal from '../modals/QuoteRequestModal'
import { useSearchContext } from '../../context/useSearchContext'

const MAIN_LINKS = [
  { label: 'Brendlər', path: '/brands' },
  { label: 'Texniki mərkəz', path: '/technical-center' },
  { label: 'Korporativ müştərilər', path: '/contact' },
  { label: 'TVS', path: '/faq' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [finderOpen, setFinderOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)

  const fileInputRef = useRef(null)

  const {
    search,
    setSearch,
    selectedFile,
    setSelectedFile,
    heroPassed,
  } = useSearchContext()

  const location = useLocation()
  const navigate = useNavigate()

  const closeMenus = () => {
    setMenuOpen(false)
    setCategoriesOpen(false)
    setFinderOpen(false)
  }

  const openQuote = () => {
    closeMenus()
    setQuoteOpen(true)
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

  const productsActive =
    location.pathname === '/products' ||
    location.pathname.startsWith('/products/')

  return (
    <>
      {/* UTILITY BAR - sticky deyil */}
      <div className="site-header__top">
        <div className="container site-header__top-inner">
          <span className="site-header__top-caption">
            Aeroclima ilə peşəkar HVAC ehtiyat hissələri təchizatı
          </span>

          <div className="site-header__top-links">
            <span className="site-header__top-item site-header__tracking">
              <Truck size={14} />
              Sorğunu izlə
            </span>

            <span className="site-header__top-divider" />

            <span className="site-header__top-item">
              <span className="is-current">AZ</span> / EN / RU
            </span>

            <span className="site-header__top-divider" />

            <span className="site-header__top-item">
              <span className="is-current">AZN</span> / USD / EUR
            </span>
          </div>
        </div>
      </div>

      {/* STICKY HEADER */}
      <header className={`site-header ${heroPassed ? 'is-compact' : ''}`}>
        {/* MAIN BAR */}
        <div className="site-header__main">
          <div
            className={`container site-header__main-inner ${
              heroPassed ? 'has-compact-search' : ''
            }`}
          >
            <Link
              to="/"
              className="site-header__logo"
              aria-label="SpareHVAC ana səhifə"
              onClick={closeMenus}
            >
              <img src={logo} alt="SpareHVAC" />
            </Link>

            {heroPassed && (
              <form
                className="site-header__search site-header__search--compact"
                role="search"
                onSubmit={handleSearch}
              >
                <Search size={19} />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="OEM kodu, model və ya məhsul..."
                  aria-label="Məhsul axtarışı"
                />

                <button
                  type="button"
                  className="site-header__search-camera"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Foto seç"
                >
                  <Camera size={17} />
                </button>

                <button
                  type="submit"
                  aria-label="Axtar"
                  disabled={!search.trim()}
                >
                  <ArrowUpRight size={18} />
                </button>
              </form>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="site-header__file-input"
              onChange={handleFileChange}
            />

            <div className="site-header__quick-actions">
              <button
                type="button"
                className="site-header__quick-action is-disabled"
                disabled
                title="Hesab bölməsi hazırlanır"
              >
                <UserRound size={22} />
                <span>Hesabım</span>
              </button>

              <button
                type="button"
                className="site-header__quick-action"
                onClick={openQuote}
              >
                <ClipboardList size={22} />
                <span>RFQ</span>
              </button>

              <button
                type="button"
                className="site-header__quick-action is-disabled"
                disabled
                title="Səbət hazırlanır"
              >
                <ShoppingCart size={23} />
                <span>Səbət</span>
              </button>
            </div>

            <button
              type="button"
              className="site-header__mobile-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* SELECTED FILE STATUS */}
        {selectedFile && heroPassed && (
          <div className="site-header__file-status">
            <Camera size={14} />
            <span>{selectedFile.name} seçildi</span>
            <button
              type="button"
              onClick={() => setSelectedFile(null)}
              aria-label="Seçilmiş faylı sil"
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
              className={`site-header__nav ${menuOpen ? 'is-open' : ''}`}
              aria-label="Əsas naviqasiya"
            >
              {/* CATEGORIES */}
              <div className="site-header__dropdown">
                <button
                  type="button"
                  className={`site-header__nav-link ${
                    productsActive ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setCategoriesOpen((prev) => !prev)
                    setFinderOpen(false)
                  }}
                  aria-expanded={categoriesOpen}
                  aria-controls="header-categories-menu"
                >
                  <Menu size={17} />
                  Kateqoriyalar
                  <ChevronDown
                    size={15}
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
                        <span>SPAREHVAC KATALOQ</span>
                        <h3>Məhsul kateqoriyaları</h3>
                      </div>

                      <Link
                        to="/products"
                        onClick={closeMenus}
                        className="site-header__all-categories"
                      >
                        Hamısına bax
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>

                    <div className="site-header__category-grid">
                      {PRODUCT_CATEGORIES.map((category) => (
                        <Link
                          key={category.id}
                          to={`/products/category/${category.slug}`}
                          className="site-header__category-item"
                          onClick={closeMenus}
                        >
                          <span className="site-header__category-number">
                            {String(category.id).padStart(2, '0')}
                          </span>

                          <span className="site-header__category-name">
                            {category.title}
                          </span>

                          <ArrowUpRight
                            size={15}
                            className="site-header__category-arrow"
                          />
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/products"
                      className="site-header__category-footer"
                      onClick={closeMenus}
                    >
                      Bütün HVAC ehtiyat hissələrinə bax
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                )}
              </div>

              {/* FINDER */}
              <div className="site-header__dropdown">
                <button
                  type="button"
                  className="site-header__nav-link"
                  onClick={() => {
                    setFinderOpen((prev) => !prev)
                    setCategoriesOpen(false)
                  }}
                  aria-expanded={finderOpen}
                >
                  Ehtiyat hissəsini tap
                  <ChevronDown
                    size={15}
                    className={finderOpen ? 'is-rotated' : ''}
                  />
                </button>

                {finderOpen && (
                  <div className="site-header__dropdown-panel site-header__dropdown-panel--finder">
                    <Link to="/products" onClick={closeMenus}>
                      <PackageSearch size={17} />
                      OEM kodu ilə axtarış
                    </Link>

                    <Link to="/products" onClick={closeMenus}>
                      <Wrench size={17} />
                      Məhsul kataloqu
                    </Link>

                    <Link to="/technical-center" onClick={closeMenus}>
                      <ClipboardList size={17} />
                      Texniki sənədlər
                    </Link>
                  </div>
                )}
              </div>

              {/* MAIN LINKS */}
              {MAIN_LINKS.map((item) => {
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

              <button
                type="button"
                className="site-header__mobile-rfq"
                onClick={openQuote}
              >
                Qiymət təklifi al
                <ArrowUpRight size={18} />
              </button>
            </nav>

            <button
              type="button"
              className="site-header__cta"
              onClick={openQuote}
            >
              Qiymət təklifi al
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </header>

      <QuoteRequestModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />
    </>
  )
}
