
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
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
  const { t } = useTranslation()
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
          aria-label={t('products.breadcrumb.aria')}
        >
        </nav>

        <section className="products-page__intro">
          <div className="products-page__intro-copy">
            <h1>
              {query
                ? t('products.intro.searchTitle')
                : t('products.intro.title')}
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
            placeholder={t('products.search.placeholder')}
            aria-label={t('products.search.aria')}
          />

          {query && (
            <button
              type="button"
              className="products-search__clear"
              onClick={clearSearch}
              aria-label={t('products.search.clear')}
            >
              <X size={17} />
            </button>
          )}

          <button
            type="submit"
            className="products-search__button"
            disabled={!query.trim()}
          >
            {t('products.search.button')}
            <ArrowUpRight size={17} />
          </button>
        </form>

        {query && (
          <div className="products-search-status">
            <div>
              <span>{t('products.search.resultsFor')}</span>
              <strong>“{query}”</strong>
            </div>

            <button type="button" onClick={clearSearch}>
              {t('products.search.clearButton')}
              <X size={14} />
            </button>
          </div>
        )}

        {filteredCategories.length > 0 ? (
          <>
            <div className="products-results-heading">
              <div>
                <h2>
                  {query
                    ? t('products.results.matchingCategories')
                    : t('products.results.exploreCategories')}
                </h2>
              </div>

              <span className="products-results-heading__count">
                {t('products.results.categoryCount', {
                  count: filteredCategories.length,
                })}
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
              {t('products.noResults.eyebrow')}
            </span>

            <h2>{t('products.noResults.title')}</h2>

            <p>
              {t('products.noResults.description', { query })}
            </p>

            <button
              type="button"
              className="products-no-results__button"
              onClick={openQuote}
            >
              {t('products.noResults.requestQuote')}
              <ArrowUpRight size={18} />
            </button>

            <button
              type="button"
              className="products-no-results__back"
              onClick={clearSearch}
            >
              {t('products.noResults.viewAll')}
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
