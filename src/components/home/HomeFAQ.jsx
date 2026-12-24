
import { useState } from 'react'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import '../../style/pages/home-faq.css'

const FAQ_KEYS = [
  'quote',
  'oem',
  'b2b',
  'stock',
  'notListed',
]

export default function HomeFAQ() {
  const { t } = useTranslation()
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="home-faq">
      <div className="container">
        <div className="home-faq__layout">
          <div className="home-faq__intro">
            <h2>
              {t('homeFAQ.title')}
              <span> {t('homeFAQ.titleHighlight')}</span>
            </h2>

            <p>
              {t('homeFAQ.description')}
            </p>

            <Link to="/contact" className="home-faq__contact">
              {t('homeFAQ.contactUs')}
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="home-faq__list">
            {FAQ_KEYS.map((key, index) => {
              const isOpen = activeIndex === index

              return (
                <div
                  className={`home-faq__item ${
                    isOpen ? 'is-open' : ''
                  }`}
                  key={key}
                >
                  <button
                    type="button"
                    className="home-faq__question"
                    onClick={() =>
                      setActiveIndex(isOpen ? -1 : index)
                    }
                    aria-expanded={isOpen}
                  >
                    <span>
                      {t(`homeFAQ.items.${key}.question`)}
                    </span>

                    <span className="home-faq__icon">
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="home-faq__answer">
                      <p>
                        {t(`homeFAQ.items.${key}.answer`)}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
