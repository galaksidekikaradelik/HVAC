
import {
  Search,
  FileText,
  ClipboardList,
  Headset,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'

import '../../style/pages/home-benefits.css'

const BENEFITS = [
  {
    icon: Search,
    key: 'findPart',
    target: 'oem-finder',
  },
  {
    icon: FileText,
    key: 'oemSearch',
    target: 'oem-cross-reference',
  },
  {
    icon: ClipboardList,
    key: 'comparison',
    target: 'part-comparison',
  },
  {
    icon: Headset,
    key: 'bulkQuote',
    target: 'bulk-quote',
  },
]

export default function HomeBenefits() {
  const { t } = useTranslation()

  const handleNavigate = (target) => {
    const section = document.getElementById(target)

    if (!section) {
      console.warn(`Section tapılmadı: #${target}`)
      return
    }

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      className="home-benefits"
      aria-label={t('homeBenefits.ariaLabel')}
    >
      <div className="container">
        <div className="home-benefits__grid">
          {BENEFITS.map(({ icon: Icon, key, target }) => {
            const title = t(`homeBenefits.items.${key}.title`)

            return (
              <button
                className="home-benefits__item"
                key={key}
                type="button"
                onClick={() => handleNavigate(target)}
                aria-label={t('homeBenefits.navigateAria', { title })}
              >
                <div className="home-benefits__icon">
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <div className="home-benefits__text">
                  <h3>{title}</h3>

                  <p>
                    {t(`homeBenefits.items.${key}.description`)}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
