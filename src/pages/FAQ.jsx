
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, ChevronDown } from 'lucide-react'

import { faqCategories, faqData } from '../data/faqData'
import '../style/pages/faq.css'

export default function FAQ() {
  const { t, i18n } = useTranslation()

  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [openFaq, setOpenFaq] = useState(null)

  const currentLanguage = i18n.resolvedLanguage || i18n.language

  const translatedCategories = useMemo(() => {
    return faqCategories.map((category) => ({
      ...category,
      label: t(`faq.categories.${category.key}`, {
        defaultValue: '',
      }),
    }))
  }, [t, currentLanguage])

  const translatedFaqs = useMemo(() => {
    return faqData.map((item) => ({
      ...item,
      question: t(`faq.items.${item.key}.question`, {
        defaultValue: '',
      }),
      answer: t(`faq.items.${item.key}.answer`, {
        defaultValue: '',
      }),
    }))
  }, [t, currentLanguage])

  const filteredFaqs = useMemo(() => {
    const searchTerm = search.trim().toLocaleLowerCase()

    return translatedFaqs.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' ||
        item.category === activeCategory

      const question = String(item.question || '').toLocaleLowerCase()
      const answer = String(item.answer || '').toLocaleLowerCase()

      const matchesSearch =
        !searchTerm ||
        question.includes(searchTerm) ||
        answer.includes(searchTerm)

      return matchesCategory && matchesSearch
    })
  }, [translatedFaqs, activeCategory, search])

  const toggleFaq = (id) => {
    setOpenFaq((current) => (current === id ? null : id))
  }

  const clearSearch = () => {
    setSearch('')
    setActiveCategory('all')
    setOpenFaq(null)
  }

  return (
    <main className="faq-page">
      <div className="faq-container">

        <section className="faq-hero">
          <div className="faq-hero__content">

            <h1 className="faq-hero__title">
              {t('faq.pageTitle')}
            </h1>

            <p className="faq-hero__description">
              {t('faq.pageDescription')}
            </p>

            <div className="faq-search">
              <Search size={19} />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setOpenFaq(null)
                }}
                placeholder={t('faq.searchPlaceholder')}
                aria-label={t('faq.searchPlaceholder')}
              />

              {search && (
                <button
                  type="button"
                  className="faq-search__clear"
                  onClick={() => setSearch('')}
                  aria-label={t('faq.clearSearch')}
                >
                  ×
                </button>
              )}
            </div>

          </div>
        </section>

        <section className="faq-content">

          <div className="faq-categories">
            {translatedCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`faq-category ${
                  activeCategory === category.id ? 'active' : ''
                }`}
                onClick={() => {
                  setActiveCategory(category.id)
                  setOpenFaq(null)
                }}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((item) => {
                const isOpen = openFaq === item.id

                return (
                  <article
                    key={item.id}
                    className={`faq-item ${
                      isOpen ? 'faq-item--open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="faq-item__question"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-item__number">
                        {String(item.id).padStart(2, '0')}
                      </span>

                      <span className="faq-item__title">
                        {item.question}
                      </span>

                      <span className="faq-item__icon">
                        <ChevronDown size={18} />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-item__answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </article>
                )
              })
            ) : (
              <div className="faq-empty">
                <Search size={28} />

                <h3>{t('faq.emptyTitle')}</h3>

                <p>{t('faq.noResults')}</p>

                <button
                  type="button"
                  className="faq-empty__button"
                  onClick={clearSearch}
                >
                  {t('faq.clearFilters')}
                </button>
              </div>
            )}
          </div>

        </section>
      </div>
    </main>
  )
}
