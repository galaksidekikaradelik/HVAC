
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import heroBg from '../../assets/images/hero/hero-bg.png'
import { PRODUCT_CATEGORIES } from '../../data/productCategories'
import { useSearchContext } from '../../context/useSearchContext'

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
  Settings2,
} from 'lucide-react'

const normalizeSearch = (value = '') =>
  value
    .toLocaleLowerCase('az')
    .replace(/[\s._/-]/g, '')
    .trim()

const BRANDS = [
  'Daikin',
  'Midea',
  'Gree',
  'Mitsubishi Electric',
  'Carrier',
  'Trane',
  'LG',
  'Samsung',
  'Danfoss',
  'Copeland',
  'Systemair',
]

const EQUIPMENT_TYPES = [
  'Kondisioner',
  'VRF / VRV sistemi',
  'Çiller',
  'İstilik nasosu',
  'Soyuducu sistem',
  'Havalandırma sistemi',
  'Qazan',
  'Digər',
]

function PartsFinder() {
  const navigate = useNavigate()

  const [brand, setBrand] = useState('')
  const [equipment, setEquipment] = useState('')
  const [model, setModel] = useState('')
  const [serial, setSerial] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const searchInfo = [brand, equipment, model, serial]
      .filter(Boolean)
      .join(' ')

    if (!searchInfo) return

    navigate(`/contact?oem=${encodeURIComponent(searchInfo)}`)
  }

  return (
    <aside className="home-parts-finder">
      <div className="home-parts-finder__header">
        <div>
          <span className="home-parts-finder__eyebrow">
            <Settings2 size={14} />
            SMART PARTS FINDER
          </span>

          <h2>Hissəni necə tapmaq istəyirsiniz?</h2>

          <p>Avadanlığınız haqqında məlumatları daxil edin.</p>
        </div>

        <span className="home-parts-finder__badge">
          OEM Axtarış
        </span>
      </div>

      <form
        className="home-parts-finder__form"
        onSubmit={handleSubmit}
      >
        <label>
          İstehsalçı / Brend
          <select
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          >
            <option value="">Brend seçin</option>
            {BRANDS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Avadanlıq növü
          <select
            value={equipment}
            onChange={(event) => setEquipment(event.target.value)}
          >
            <option value="">Avadanlıq növünü seçin</option>
            {EQUIPMENT_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Model kodu
          <input
            type="text"
            value={model}
            onChange={(event) => setModel(event.target.value)}
            placeholder="Model kodunu daxil edin"
          />
        </label>

        <label>
          Serial nömrəsi
          <span className="home-parts-finder__optional">
            İstəyə bağlı
          </span>
          <input
            type="text"
            value={serial}
            onChange={(event) => setSerial(event.target.value)}
            placeholder="Serial nömrəsi"
          />
        </label>

        <button
          type="submit"
          disabled={!brand && !equipment && !model && !serial}
        >
          Hissəni tapmağa kömək edin
          <ArrowRight size={17} />
        </button>

        <p className="home-parts-finder__note">
          Məlumatlar texniki sorğuya əlavə edilir.
          Uyğunluq ayrıca yoxlanılır.
        </p>
      </form>
    </aside>
  )
}

export default function HomeHero() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const heroRef = useRef(null)

  const {
    search,
    setSearch,
    selectedFile,
    setSelectedFile,
    setHeroPassed,
  } = useSearchContext()

  const [searchFocused, setSearchFocused] = useState(false)

  const normalizedQuery = normalizeSearch(search)

  useEffect(() => {
    const section = heroRef.current

    if (!section) return

    const updateHeroState = () => {
      const rect = section.getBoundingClientRect()
      setHeroPassed(rect.bottom <= 115)
    }

    updateHeroState()

    window.addEventListener('scroll', updateHeroState, {
      passive: true,
    })

    window.addEventListener('resize', updateHeroState)

    return () => {
      window.removeEventListener('scroll', updateHeroState)
      window.removeEventListener('resize', updateHeroState)
      setHeroPassed(false)
    }
  }, [setHeroPassed])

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
    event.target.value = ''
  }

  const clearSearch = () => {
    setSearch('')
    setSearchFocused(false)
  }

  return (
    <section
      ref={heroRef}
      className="home-hero"
      aria-labelledby="home-hero-title"
    >
      <div className="container home-hero__container">
        <div className="home-hero__grid">
          <div
            className="home-hero__content"
            style={{ backgroundImage: `url(${heroBg})` }}
          >
            <div className="home-hero__overlay" />

            <div className="home-hero__eyebrow">
              <span className="home-hero__eyebrow-dot" />
              B2B HVAC SPARE PARTS PLATFORM
            </div>

            <h1
              id="home-hero-title"
              className="home-hero__title"
            >
              HVAC ehtiyat hissələrini
              <span>daha sürətli tapın.</span>
            </h1>

            <p className="home-hero__description">
              OEM kodu, cihaz modeli, brend və ya məhsul adı ilə
              axtarın. Ehtiyacınıza uyğun ehtiyat hissəsini
              asanlıqla tapın.
            </p>

            <div className="home-hero__search-wrapper">
              <form
                className="home-hero__search"
                role="search"
                onSubmit={handleSearch}
              >
                <Search
                  size={20}
                  className="home-hero__search-icon"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="OEM kodu, model, brend və ya məhsul adı..."
                  aria-label="Məhsul axtarışı"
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
                    <X size={16} />
                  </button>
                )}

                <button
                  type="submit"
                  className="home-hero__search-button"
                  disabled={!search.trim()}
                >
                  Axtar
                  <ArrowRight size={16} />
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
                            <Tag size={16} />
                          </span>

                          <span className="home-hero__result-content">
                            <strong>{category.title}</strong>
                            <small>{category.description}</small>
                          </span>

                          <ArrowUpRight size={16} />
                        </Link>
                      ))}
                    </>
                  ) : (
                    <div className="home-hero__no-results">
                      <strong>
                        Uyğun kateqoriya tapılmadı
                      </strong>
                      <p>
                        Kod üzrə texniki sorğu göndərə bilərsiniz.
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    className="home-hero__search-rfq"
                    onClick={handleQuoteRequest}
                  >
                    Bu kod üzrə qiymət təklifi istəyin
                    <ArrowUpRight size={16} />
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
                <Camera size={18} />
                <span>Foto ilə axtarış</span>
                <ArrowRight size={16} />
              </button>

              <Link
                to="/products"
                className="home-hero__action"
              >
                <ListFilter size={18} />
                <span>Kataloqa baxın</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="home-hero__file-input"
              tabIndex={-1}
              aria-label="Məhsul şəklini seç"
            />

            {selectedFile && (
              <div
                className="home-hero__file-message"
                role="status"
              >
                <CheckCircle2 size={16} />
                <span>
                  {selectedFile.name} seçildi. Foto axtarışı
                  backend inteqrasiyasından sonra aktiv olacaq.
                </span>
              </div>
            )}

            <div className="home-hero__trust">
              <div>
                <ShieldCheck size={16} />
                OEM / MPN üzrə axtarış
              </div>

              <div>
                <PackageCheck size={16} />
                RFQ ilə qiymət təklifi
              </div>
            </div>
          </div>

          <PartsFinder />
        </div>
      </div>
    </section>
  )
}
