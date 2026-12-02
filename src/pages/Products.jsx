
import { useMemo } from 'react'
import {
  Link,
  useSearchParams,
} from 'react-router-dom'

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

  // URL parametrləri
  const query = searchParams.get('search') || ''
  const shouldOpenRfq = searchParams.get('rfq') === 'true'

  // Axtarış inputu URL-dən idarə olunur
  const searchInput = query

  // Kateqoriyaların filtrasiyası
  const filteredCategories = useMemo(() => {
    const normalizedQuery = normalizeSearch(query)

    if (!normalizedQuery) {
      return PRODUCT_CATEGORIES
    }

    return PRODUCT_CATEGORIES.filter((category) => {
      const searchableText = normalizeSearch(
        `${category.title} ${category.description} ${category.slug}`
      )

      return searchableText.includes(normalizedQuery)
    })
  }, [query])

  // Axtarış inputu dəyişdikdə URL-i yenilə
  const handleSearchInputChange = (value) => {
    const nextParams = new URLSearchParams(searchParams)

    if (value.trim()) {
      nextParams.set('search', value)
    } else {
      nextParams.delete('search')
    }

    setSearchParams(nextParams, { replace: true })
  }

  // Axtarış formunun submit edilməsi
  const handleSearch = (event) => {
    event.preventDefault()
  }

  // Axtarışı təmizlə
  const clearSearch = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('search')

    setSearchParams(nextParams)
  }

  // RFQ modalını aç
  const openQuote = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('rfq', 'true')

    setSearchParams(nextParams)
  }

  // RFQ modalını bağla
  const closeQuote = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('rfq')

    setSearchParams(nextParams, { replace: true })
  }

  return (
    <main className="products-page">
      <div className="container">

        {/* BREADCRUMB */}
        <nav
          className="products-page__breadcrumb"
          aria-label="Səhifə yolu"
        >
          <Link to="/">Ana səhifə</Link>
          <ChevronRight size={14} />
          <span>Məhsul kataloqu</span>
        </nav>

        {/* INTRO */}
        <div className="products-page__intro">
          <div>
            <span className="products-page__eyebrow">
              SPAREHVAC KATALOQ
            </span>

            <h1>
              {query
                ? 'Axtarış nəticələri'
                : 'Bütün ehtiyat hissələri bir yerdə'}
            </h1>

            <p>
              {query
                ? `"${query}" üzrə məhsul kateqoriyalarında axtarış.`
                : 'HVAC sistemləri üçün ehtiyat hissələrini kateqoriyalar üzrə kəşf edin.'}
            </p>
          </div>
        </div>

        {/* SEARCH */}
        <form
          className="products-search"
          role="search"
          onSubmit={handleSearch}
        >
          <Search size={20} />

          <input
            type="search"
            value={searchInput}
            onChange={(event) =>
              handleSearchInputChange(event.target.value)
            }
            placeholder="OEM kodu, cihaz modeli, brend və ya məhsul adı..."
            aria-label="Məhsul kataloqunda axtar"
          />

          {searchInput && (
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
            disabled={!searchInput.trim()}
          >
            Axtar
            <Search size={17} />
          </button>
        </form>

        {/* SEARCH STATUS */}
        {query && (
          <div className="products-search-status">
            <div>
              <span>Axtarış:</span>
              <strong>{query}</strong>
            </div>

            <button
              type="button"
              onClick={clearSearch}
            >
              Axtarışı təmizlə
              <X size={14} />
            </button>
          </div>
        )}

        {/* RESULTS */}
        {filteredCategories.length > 0 ? (
          <>
            {query && (
              <div className="products-results-heading">
                <h2>Uyğun kateqoriyalar</h2>

                <span>
                  {filteredCategories.length} kateqoriya
                </span>
              </div>
            )}

            <CategoryBentoGrid categories={filteredCategories} />
          </>
        ) : (
          <section className="products-no-results">
            <div className="products-no-results__icon">
              <PackageSearch size={30} />
            </div>

            <h2>Uyğun kateqoriya tapılmadı</h2>

            <p>
              “{query}” üzrə kataloqda uyğun kateqoriya tapmadıq.
              Bu, ehtiyat hissəsinin mövcud olmadığı demək deyil.
              Kod və ya model üzrə texniki komandamızdan qiymət
              təklifi istəyə bilərsiniz.
            </p>

            <button
              type="button"
              className="products-no-results__button"
              onClick={openQuote}
            >
              Bu kod üzrə qiymət təklifi istəyin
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

      {/* RFQ MODAL */}
      <QuoteRequestModal
        isOpen={shouldOpenRfq}
        onClose={closeQuote}
      />
    </main>
  )
}
