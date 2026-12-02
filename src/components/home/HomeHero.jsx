
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import heroBg from '../../assets/images/hero/hero-bg.png'
import { PRODUCT_CATEGORIES } from '../../data/productCategories'

import {
  Search,
  ArrowRight,
  Camera,
  ListFilter,
  CheckCircle2,
  ShieldCheck,
  PackageCheck,
  ArrowUpRight,
  X,
  Tag,
} from 'lucide-react'

const normalizeSearch = (value = '') =>
  value
    .toLocaleLowerCase('az')
    .replace(/[\s._/-]/g, '')
    .trim()

export default function HomeHero() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [search, setSearch] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [searchFocused, setSearchFocused] = useState(false)

  const normalizedQuery = normalizeSearch(search)

  const categoryResults = useMemo(() => {
    if (normalizedQuery.length < 2) return []

    return PRODUCT_CATEGORIES.filter((category) => {
      const searchableText = normalizeSearch(
        `${category.title} ${category.description} ${category.slug}`
      )

      return searchableText.includes(normalizedQuery)
    }).slice(0, 5)
  }, [normalizedQuery])

  const showSearchPanel =
    searchFocused && normalizedQuery.length >= 2

  const handleSearch = (event) => {
    event.preventDefault()

    const query = search.trim()

    if (!query) return

    setSearchFocused(false)

    navigate(`/products?search=${encodeURIComponent(query)}`)
  }

  const handleQuoteRequest = () => {
    const query = search.trim()

    if (!query) return

    setSearchFocused(false)

    navigate(
      `/products?search=${encodeURIComponent(query)}&rfq=true`
    )
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    setSelectedFile(file)
  }

  const clearSearch = () => {
    setSearch('')
    setSearchFocused(false)
  }

  return (
    <section
      className="home-hero"
      aria-labelledby="home-hero-title"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="home-hero__overlay" />

      <div className="container home-hero__container">
        <div className="home-hero__content">

          <div className="home-hero__eyebrow">
            <span className="home-hero__eyebrow-dot" />
            HVAC SPARE PARTS & COMPONENTS
          </div>

          <h1
            id="home-hero-title"
            className="home-hero__title"
          >
            HVAC ehtiyat hissələrini
            <span> daha sürətli tapın.</span>
          </h1>

          <p className="home-hero__description">
            OEM kodu, cihaz modeli, brend və ya məhsul adı ilə
            axtarın. Ehtiyacınıza uyğun ehtiyat hissəsini
            asanlıqla tapın.
          </p>

          {/* SMART SEARCH */}
          <div className="home-hero__search-wrapper">

            <form
              className="home-hero__search"
              role="search"
              onSubmit={handleSearch}
            >
              <Search
                size={23}
                strokeWidth={1.8}
                className="home-hero__search-icon"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onFocus={() => setSearchFocused(true)}
                placeholder="OEM kodu, cihaz modeli, brend və ya məhsul adı..."
                aria-label="OEM kodu, cihaz modeli və ya məhsul axtarışı"
                aria-expanded={showSearchPanel}
                aria-controls="home-hero-search-results"
                autoComplete="off"
              />

              {search && (
                <button
                  type="button"
                  className="home-hero__search-clear"
                  onClick={clearSearch}
                  aria-label="Axtarışı təmizlə"
                >
                  <X size={17} />
                </button>
              )}

              <button
                type="submit"
                className="home-hero__search-button"
                disabled={!search.trim()}
              >
                <span>Axtar</span>
                <ArrowRight size={19} />
              </button>
            </form>

            {showSearchPanel && (
              <div
                className="home-hero__search-results"
                id="home-hero-search-results"
              >

                {categoryResults.length > 0 ? (
                  <>
                    <div className="home-hero__results-heading">
                      <span>Uyğun kateqoriyalar</span>
                      <small>
                        {categoryResults.length} nəticə
                      </small>
                    </div>

                    {categoryResults.map((category) => (
                      <Link
                        key={category.id}
                        to={`/products/category/${category.slug}`}
                        className="home-hero__result-item"
                        onClick={() => setSearchFocused(false)}
                      >
                        <span className="home-hero__result-icon">
                          <Tag size={17} />
                        </span>

                        <span className="home-hero__result-content">
                          <strong>{category.title}</strong>
                          <small>{category.description}</small>
                        </span>

                        <ArrowUpRight
                          size={17}
                          className="home-hero__result-arrow"
                        />
                      </Link>
                    ))}
                  </>
                ) : (
                  <div className="home-hero__no-results">
                    <span className="home-hero__no-results-icon">
                      <Search size={20} />
                    </span>

                    <div>
                      <strong>Hazırda uyğun nəticə tapılmadı</strong>
                      <p>
                        Bu kod və ya məhsul üçün qiymət təklifi
                        sorğusu göndərə bilərsiniz.
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="home-hero__search-rfq"
                  onClick={handleQuoteRequest}
                >
                  Bu kod üzrə qiymət təklifi istəyin
                  <ArrowUpRight size={17} />
                </button>

              </div>
            )}

          </div>

          <div className="home-hero__search-hint">
            Məsələn: kompressor, fan motoru, sensor, OEM kodu
          </div>

          <div className="home-hero__actions">

            <button
              type="button"
              className="home-hero__action home-hero__action--primary"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="home-hero__action-icon">
                <Camera size={22} />
              </span>

              <span className="home-hero__action-content">
                <strong>Foto ilə axtarış</strong>
                <small>Komponentin şəklini seçin</small>
              </span>

              <ArrowRight
                size={19}
                className="home-hero__action-arrow"
              />
            </button>

            <Link
              to="/products"
              className="home-hero__action"
            >
              <span className="home-hero__action-icon">
                <ListFilter size={22} />
              </span>

              <span className="home-hero__action-content">
                <strong>Kataloqa baxın</strong>
                <small>Bütün məhsul kateqoriyaları</small>
              </span>

              <ArrowRight
                size={19}
                className="home-hero__action-arrow"
              />
            </Link>

          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="home-hero__file-input"
            aria-label="Məhsul şəklini seç"
            tabIndex={-1}
          />

          {selectedFile && (
            <div className="home-hero__file-message" role="status">
              <CheckCircle2 size={18} />
              <span>
                {selectedFile.name} seçildi. Foto ilə sorğu
                funksiyası backend inteqrasiyası zamanı aktivləşdiriləcək.
              </span>
            </div>
          )}

          <div className="home-hero__trust">

            <div className="home-hero__trust-item">
              <ShieldCheck size={19} />
              <span>OEM və MPN üzrə axtarış</span>
            </div>

            <div className="home-hero__trust-item">
              <PackageCheck size={19} />
              <span>RFQ ilə qiymət təklifi</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
