
import { useState } from 'react'
import {
  Search,
  ChevronDown,
  Headphones,
  X,
} from 'lucide-react'

import CtaBanner from '../components/ui/CtaBanner'
import { faqCategories, faqData } from '../data/faqData'

import '../style/pages/faq.css'

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [openQuestion, setOpenQuestion] = useState(null)

  const filteredFAQs = faqData.filter((faq) => {
    const matchesCategory =
      activeCategory === 'all' ||
      faq.category === activeCategory

    const query = searchQuery.toLowerCase().trim()

    const matchesSearch =
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setOpenQuestion(null)
  }

  const handleSearch = (value) => {
    setSearchQuery(value)
    setOpenQuestion(null)
  }

  return (
    <main className="faq-page">
      <div className="faq-container">

        <section className="faq-hero">
          <div className="faq-hero__content">


            <h1 className="faq-hero__title">
              Tez-tez verilən <span>suallar</span>
            </h1>

            <p className="faq-hero__description">
              SpareHVAC məhsulları, sifariş prosesi və texniki
              dəstək haqqında ən çox verilən suallara cavab tapın.
            </p>

            <div className="faq-search">
              <Search size={21} />

              <input
                type="text"
                placeholder="Sualınızı axtarın..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                aria-label="FAQ suallarında axtarış"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="faq-search__clear"
                  onClick={() => handleSearch('')}
                  aria-label="Axtarışı təmizlə"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="faq-content">
          <div className="faq-categories">
            {faqCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`faq-category ${
                  activeCategory === category.id ? 'active' : ''
                }`}
                onClick={() => handleCategoryChange(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, index) => {
                const isOpen = openQuestion === faq.id

                return (
                  <article
                    className={`faq-item ${
                      isOpen ? 'faq-item--open' : ''
                    }`}
                    key={faq.id}
                  >
                    <button
                      type="button"
                      className="faq-item__question"
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : faq.id)
                      }
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${faq.id}`}
                    >
                      <span className="faq-item__number">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="faq-item__title">
                        {faq.question}
                      </span>

                      <span className="faq-item__icon">
                        <ChevronDown size={21} />
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        className="faq-item__answer"
                        id={`faq-answer-${faq.id}`}
                      >
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </article>
                )
              })
            ) : (
              <div className="faq-empty">
                <Search size={32} />

                <h3>Heç bir nəticə tapılmadı</h3>

                <p>
                  Axtarış sözünü dəyişdirin və ya başqa
                  kateqoriya seçin.
                </p>

                <button
                  type="button"
                  className="faq-empty__button"
                  onClick={() => {
                    handleSearch('')
                    handleCategoryChange('all')
                  }}
                >
                  Bütün sualları göstər
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="faq-cta">
          <CtaBanner
            icon={Headphones}
            title="Sualınıza cavab tapa bilmədiniz?"
            text="Komandamızla əlaqə saxlayın. Sizə uyğun ehtiyat hissəsinin tapılmasında kömək etməyə hazırıq."
            label="Bizimlə əlaqə saxlayın"
            to="/contact"
          />
        </section>

      </div>
    </main>
  )
}
