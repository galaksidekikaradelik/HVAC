
import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ChevronRight,
  Search,
  X,
  ArrowUpRight,
  PackageSearch,
} from 'lucide-react'

import CategoryBentoGrid from '../components/products/CategoryBentoGrid'
import QuoteRequestModal from '../components/modals/QuoteRequestModal'
import { PRODUCT_CATEGORIES } from '../data/productCategories'

const normalizeSearch = (value = '') =>
  value
    .toLocaleLowerCase('az')
    .replace(/[\s._-]/g, '')
    .replaceAll('/', '')
    .trim()

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('search') || ''
  const shouldOpenRfq = searchParams.get('rfq') === 'true'

  const filteredCategories = useMemo(() => {
    const normalizedQuery = normalizeSearch(query)

    if (!normalizedQuery) return PRODUCT_CATEGORIES

    return PRODUCT_CATEGORIES.filter((category) => {
      const searchableText = normalizeSearch(
        `${category.title} ${category.description || ''} ${category.slug}`
      )

      return searchableText.includes(normalizedQuery)
    })
  }, [query])

  const handleSearchInputChange = (value) => {
    const nextParams = new URLSearchParams(searchParams)

    if (value.trim()) {
      nextParams.set('search', value)
    } else {
      nextParams.delete('search')
    }

    setSearchParams(nextParams, { replace: true })
  }

  const handleSearch = (event) => {
    event.preventDefault()
  }

  const clearSearch = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('search')
    setSearchParams(nextParams)
  }

  const openQuote = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('rfq', 'true')
    setSearchParams(nextParams)
  }

  const closeQuote = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('rfq')
    setSearchParams(nextParams, { replace: true })
  }

  return (
    <main className="products-page">
      <div className="container products-page__container">
        <nav
          className="products-page__breadcrumb"
          aria-label="Səhifə yolu"
        >
          
        </nav>

        <section className="products-page__intro">
          <div className="products-page__intro-copy">
            

            <h1>
              {query
                ? 'Axtardığınız hissəni tapın'
                : 'HVAC ehtiyat hissələri, bir məkanda.'}
            </h1>

            
          </div>

          
        </section>

        <form
          className="products-search"
          role="search"
          onSubmit={handleSearch}
        >
          <Search size={19} aria-hidden="true" />

          <input
            type="search"
            value={query}
            onChange={(event) =>
              handleSearchInputChange(event.target.value)
            }
            placeholder="OEM kodu, cihaz modeli, brend və ya məhsul adı..."
            aria-label="Məhsul kataloğunda axtar"
          />

          {query && (
            <button
              type="button"
              className="products-search__clear"
              onClick={clearSearch}
              aria-label="Axtarışı təmizlə"
            >
              <X size={17} />
            </button>
          )}

          <button
            type="submit"
            className="products-search__button"
            disabled={!query.trim()}
          >
            Axtar
            <ArrowUpRight size={17} />
          </button>
        </form>

        {query && (
          <div className="products-search-status">
            <div>
              <span>Axtarış nəticələri:</span>
              <strong>“{query}”</strong>
            </div>

            <button type="button" onClick={clearSearch}>
              Təmizlə
              <X size={14} />
            </button>
          </div>
        )}

        {filteredCategories.length > 0 ? (
          <>
            <div className="products-results-heading">
              <div>
                

                <h2>
                  {query ? 'Uyğun kateqoriyalar' : 'Kateqoriyalar üzrə kəşf edin'}
                </h2>
              </div>

              <span className="products-results-heading__count">
                {filteredCategories.length} kateqoriya
              </span>
            </div>

            <CategoryBentoGrid categories={filteredCategories} />
          </>
        ) : (
          <section className="products-no-results">
            <div className="products-no-results__icon">
              <PackageSearch size={29} />
            </div>

            <span className="products-page__section-label">
              AXTARIŞ NƏTİCƏSİ
            </span>

            <h2>Uyğun kateqoriya tapılmadı</h2>

            <p>
              “{query}” üzrə uyğun kateqoriya tapa bilmədik.
              Bu, ehtiyat hissəsinin mövcud olmadığı demək deyil.
              Kod və ya model üzrə texniki komandamızdan qiymət
              təklifi istəyə bilərsiniz.
            </p>

            <button
              type="button"
              className="products-no-results__button"
              onClick={openQuote}
            >
              Qiymət təklifi istəyin
              <ArrowUpRight size={18} />
            </button>

            <button
              type="button"
              className="products-no-results__back"
              onClick={clearSearch}
            >
              Bütün kateqoriyalara bax
            </button>
          </section>
        )}
      </div>

      <QuoteRequestModal
        isOpen={shouldOpenRfq}
        onClose={closeQuote}
      />
    </main>
  )
}
