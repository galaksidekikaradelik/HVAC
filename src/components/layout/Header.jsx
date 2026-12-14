
import { useRef, useState } from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import {
  Menu,
  X,
  Search,
  UserRound,
  ClipboardList,
  ShoppingCart,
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
} from 'lucide-react'

import logo from '../../assets/images/logo.webp'
import { PRODUCT_CATEGORIES } from '../../data/productCategories'
import QuoteRequestModal from '../modals/QuoteRequestModal'
import { useSearchContext } from '../../context/useSearchContext'

const NAV_LINKS = [
  { label: 'Brendlər', path: '/brands' },
  { label: 'Uyğunluq', path: '/compatibility' },
  {
    label: 'Qiymət sorğusu necə işləyir?',
    path: '/how-rfq-works',
  },
  { label: 'Tez-tez verilən suallar', path: '/faq' },
  { label: 'Əlaqə', path: '/contact' },
]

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

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [ setFinderOpen] = useState(false)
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
      {/* UTILITY BAR */}
      <div className="site-header__top">
        <div className="container site-header__top-inner">
          <span className="site-header__top-caption">
            HVAC ehtiyat hissələri üzrə etibarlı təchizat tərəfdaşınız
          </span>

          <div className="site-header__top-links">
            <span className="site-header__top-item">
              <Truck size={15} />
              Sorğunu izlə
            </span>

            <span className="site-header__top-divider" />

            <span className="site-header__top-item">
              <span className="is-current">AZ</span>
            </span>

            <span className="site-header__top-divider" />

            <span className="site-header__top-item">
              <span className="is-current">AZN</span>
            </span>
          </div>
        </div>
      </div>

      {/* STICKY HEADER */}
      <header
        className={`site-header ${
          heroPassed ? 'is-compact' : ''
        }`}
      >
        {/* MAIN HEADER */}
        <div className="site-header__main">
          <div className="container site-header__main-inner">
            <Link
              to="/"
              className="site-header__logo"
              aria-label="SpareHVAC ana səhifə"
              onClick={closeMenus}
            >
              <img src={logo} alt="SpareHVAC" />
            </Link>

            <form
              className={`site-header__search ${
                heroPassed ? 'site-header__search--compact' : ''
              }`}
              role="search"
              onSubmit={handleSearch}
            >
              <Search size={19} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="OEM kodu, model və ya məhsul axtarın..."
                aria-label="Məhsul axtarışı"
              />

              <button
                type="button"
                className="site-header__search-camera"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Şəkil seç"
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
                <UserRound size={21} />
                <span>Hesabım</span>
              </button>

              <button
                type="button"
                className="site-header__quick-action"
                onClick={openQuote}
              >
                <ClipboardList size={21} />
                <span>RFQ</span>
              </button>

              <button
                type="button"
                className="site-header__quick-action is-disabled"
                disabled
                title="Səbət hazırlanır"
              >
                <ShoppingCart size={21} />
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

        {/* SELECTED IMAGE */}
        {selectedFile && (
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
              className={`site-header__nav ${
                menuOpen ? 'is-open' : ''
              }`}
              aria-label="Əsas naviqasiya"
            >
              {/* CATEGORIES */}
              <div className="site-header__dropdown site-header__categories">
                <button
                  type="button"
                  className={`site-header__categories-button ${
                    productsActive ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setCategoriesOpen((prev) => !prev)
                    setFinderOpen(false)
                  }}
                  aria-expanded={categoriesOpen}
                  aria-controls="header-categories-menu"
                >
                  <Menu size={19} />

                  <span>Bütün kateqoriyalar</span>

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
                        <h3>Məhsul kateqoriyaları</h3>
                      </div>

                      
                    </div>

                    <div className="site-header__category-grid">
                      {PRODUCT_CATEGORIES.map((category) => (
                        <Link
                          key={category.id}
                          to={`/products/category/${category.slug}`}
                          className="site-header__category-item"
                          onClick={closeMenus}
                        >
                          <span className="site-header__category-icon">
                            {(() => {
                              const Icon =
                                CATEGORY_ICONS[
                                  PRODUCT_CATEGORIES.findIndex(
                                    (item) => item.id === category.id
                                  )
                                ] || Package

                              return <Icon size={19} strokeWidth={1.7} />
                            })()}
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

              {/* MAIN LINKS */}
              {NAV_LINKS.map((item) => {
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
                Qiymət təklifi al
                <ArrowUpRight size={18} />
              </button>
            </nav>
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
