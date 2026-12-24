
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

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
} from 'lucide-react'

const normalizeSearch = (value = '') =>
  value
    .toLocaleLowerCase()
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
  'airConditioner',
  'vrf',
  'chiller',
  'heatPump',
  'refrigeration',
  'ventilation',
  'boiler',
  'other',
]

function PartsFinder() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [brand, setBrand] = useState('')
  const [equipment, setEquipment] = useState('')
  const [model, setModel] = useState('')
  const [serial, setSerial] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const equipmentLabel = equipment
      ? t(`homeHero.partsFinder.equipmentTypes.${equipment}`)
      : ''

    const searchInfo = [brand, equipmentLabel, model, serial]
      .filter(Boolean)
      .join(' ')

    if (!searchInfo) return

    navigate(`/contact?oem=${encodeURIComponent(searchInfo)}`)
  }

  return (
    <aside className="home-parts-finder">
      <div className="home-parts-finder__header">
        <div>
          <h2>{t('homeHero.partsFinder.title')}</h2>

          <p>{t('homeHero.partsFinder.description')}</p>
        </div>

        <span className="home-parts-finder__badge">
          {t('homeHero.partsFinder.badge')}
        </span>
      </div>

      <form
        className="home-parts-finder__form"
        onSubmit={handleSubmit}
      >
        <label>
          {t('homeHero.partsFinder.brandLabel')}

          <select
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          >
            <option value="">
              {t('homeHero.partsFinder.brandPlaceholder')}
            </option>

            {BRANDS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          {t('homeHero.partsFinder.equipmentLabel')}

          <select
            value={equipment}
            onChange={(event) => setEquipment(event.target.value)}
          >
            <option value="">
              {t('homeHero.partsFinder.equipmentPlaceholder')}
            </option>

            {EQUIPMENT_TYPES.map((key) => (
              <option key={key} value={key}>
                {t(`homeHero.partsFinder.equipmentTypes.${key}`)}
              </option>
            ))}
          </select>
        </label>

        <label>
          {t('homeHero.partsFinder.modelLabel')}

          <input
            type="text"
            value={model}
            onChange={(event) => setModel(event.target.value)}
            placeholder={t('homeHero.partsFinder.modelPlaceholder')}
          />
        </label>

        <label>
          {t('homeHero.partsFinder.serialLabel')}

          <span className="home-parts-finder__optional">
            {t('homeHero.partsFinder.optional')}
          </span>

          <input
            type="text"
            value={serial}
            onChange={(event) => setSerial(event.target.value)}
            placeholder={t('homeHero.partsFinder.serialPlaceholder')}
          />
        </label>

        <button
          type="submit"
          disabled={!brand && !equipment && !model && !serial}
        >
          {t('homeHero.partsFinder.submit')}
          <ArrowRight size={17} />
        </button>

        <p className="home-parts-finder__note">
          {t('homeHero.partsFinder.note')}
        </p>
      </form>
    </aside>
  )
}

export default function HomeHero() {
  const { t } = useTranslation()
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

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroPassed(!entry.isIntersecting)
      },
      {
        threshold: 0,
        rootMargin: '-115px 0px 0px 0px',
      }
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
    }
  }, [setHeroPassed])

  const categoryResults = useMemo(() => {
    if (normalizedQuery.length < 2) return []

    return PRODUCT_CATEGORIES.filter((category) => {
      const categoryTitle = t(
        `homeCatalog.categories.${category.id}`,
        { defaultValue: category.title }
      )

      const searchableText = normalizeSearch(
        `${categoryTitle} ${category.slug}`
      )

      return searchableText.includes(normalizedQuery)
    }).slice(0, 5)
  }, [normalizedQuery, t])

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

            <h1
              id="home-hero-title"
              className="home-hero__title"
            >
              {t('homeHero.titleLine1')}
              <span>{t('homeHero.titleLine2')}</span>
            </h1>

            <p className="home-hero__description">
              {t('homeHero.description')}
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
                  placeholder={t('homeHero.searchPlaceholder')}
                  aria-label={t('homeHero.searchLabel')}
                  aria-expanded={showSearchPanel}
                  aria-controls="home-hero-search-results"
                  autoComplete="off"
                />

                {search && (
                  <button
                    type="button"
                    className="home-hero__search-clear"
                    onClick={clearSearch}
                    aria-label={t('homeHero.clearSearch')}
                  >
                    <X size={16} />
                  </button>
                )}

                <button
                  type="submit"
                  className="home-hero__search-button"
                  disabled={!search.trim()}
                >
                  {t('homeHero.searchButton')}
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
                        <span>
                          {t('homeHero.matchingCategories')}
                        </span>

                        <small>
                          {t('homeHero.resultCount', {
                            count: categoryResults.length,
                          })}
                        </small>
                      </div>

                      {categoryResults.map((category) => {
                        const categoryTitle = t(
                          `homeCatalog.categories.${category.id}`,
                          { defaultValue: category.title }
                        )

                        return (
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
                              <strong>{categoryTitle}</strong>
                              <small>
                                {t('homeHero.categoryResultDescription')}
                              </small>
                            </span>

                            <ArrowUpRight size={16} />
                          </Link>
                        )
                      })}
                    </>
                  ) : (
                    <div className="home-hero__no-results">
                      <strong>
                        {t('homeHero.noCategoryFound')}
                      </strong>

                      <p>
                        {t('homeHero.noResultsDescription')}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    className="home-hero__search-rfq"
                    onClick={handleQuoteRequest}
                  >
                    {t('homeHero.requestQuoteForCode')}
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="home-hero__search-hint">
              {t('homeHero.searchHint')}
            </div>

            <div className="home-hero__actions">
              <button
                type="button"
                className="home-hero__action home-hero__action--primary"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera size={18} />
                <span>{t('homeHero.photoSearch')}</span>
                <ArrowRight size={16} />
              </button>

              <Link
                to="/products"
                className="home-hero__action"
              >
                <ListFilter size={18} />
                <span>{t('homeHero.viewCatalog')}</span>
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
              aria-label={t('homeHero.selectProductImage')}
            />

            {selectedFile && (
              <div
                className="home-hero__file-message"
                role="status"
              >
                <CheckCircle2 size={16} />

                <span>
                  {t('homeHero.fileSelected', {
                    fileName: selectedFile.name,
                  })}
                </span>
              </div>
            )}

            <div className="home-hero__trust">
              <div>
                <ShieldCheck size={16} />
                {t('homeHero.trustOem')}
              </div>

              <div>
                <PackageCheck size={16} />
                {t('homeHero.trustRfq')}
              </div>
            </div>
          </div>

          <PartsFinder />
        </div>
      </div>
    </section>
  )
}
