
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import {
  ArrowUpRight,
  GitCompareArrows,
  ArrowRight,
} from 'lucide-react'

import '../../style/pages/home-parts-comparison.css'

export default function HomePartsComparison() {
  const { t } = useTranslation()

  return (
    <section className="home-comparison" id="part-comparison">
      <div className="container">
        <Link
          to="/parts-comparison"
          className="home-comparison__card"
        >
          <div className="home-comparison__top">
            <div className="home-comparison__icon">
              <GitCompareArrows size={27} strokeWidth={1.8} />
            </div>

            <span className="home-comparison__arrow">
              <ArrowUpRight size={21} />
            </span>
          </div>

          <div className="home-comparison__content">
            <span className="home-comparison__eyebrow">
              {t('homePartsComparison.eyebrow')}
            </span>

            <h3>
              {t('homePartsComparison.title')}
              {' '}
              <span>{t('homePartsComparison.titleHighlight')}</span>
            </h3>

            <p>
              {t('homePartsComparison.description')}
            </p>
          </div>

          <div className="home-comparison__bottom">
            <span>
              {t('homePartsComparison.action')}
              <ArrowRight size={17} />
            </span>

            <div className="home-comparison__mini">
              <span />
              <span />
              <span />
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}
