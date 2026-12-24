
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import {
  ArrowRight,
  Package,
  Cylinder,
  CircuitBoard,
  Fan,
  Thermometer,
  Waves,
  Gauge,
  Filter,
} from 'lucide-react'

import { PRODUCT_CATEGORIES } from '../../data/productCategories'

const categoryImages = import.meta.glob(
  '../../assets/images/categories/*.{png,webp,jpg,jpeg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// Soldan sağa, yuxarıdan aşağıya ardıcıllıq
const CATEGORY_ORDER = [1, 2, 3, 4, 5, 6, 7, 8]

const ICONS = {
  1: Cylinder,
  2: Waves,
  3: CircuitBoard,
  4: Fan,
  5: Thermometer,
  6: Waves,
  7: Filter,
  8: Gauge,
}

export default function HomeCatalog() {
  const { t } = useTranslation()

  const categories = CATEGORY_ORDER
    .map((id) =>
      PRODUCT_CATEGORIES.find(
        (category) => Number(category.id) === id
      )
    )
    .filter(Boolean)

  return (
    <section
      className="home-catalog section"
      aria-labelledby="home-catalog-title"
    >
      <div className="container">
        <div className="home-catalog__header">
          <div className="home-catalog__heading">
            <h2 id="home-catalog-title">
              {t('homeCatalog.title')}
            </h2>

            <p>
              {t('homeCatalog.description')}
            </p>
          </div>

          <Link
            to="/products"
            className="home-catalog__all"
          >
            {t('homeCatalog.allCategories')}
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-catalog__grid">
          {categories.map((category) => {
            const Icon = ICONS[category.id] || Package

            const imagePath =
              `../../assets/images/categories/${category.image}`

            const imageSrc = categoryImages[imagePath]

            const categoryTitle = t(
              `homeCatalog.categories.${category.id}`,
              { defaultValue: category.title }
            )

            return (
              <Link
                key={category.id}
                to={`/products/category/${category.slug}`}
                className="home-catalog__card"
                aria-label={t('homeCatalog.viewCategory', {
                  title: categoryTitle,
                })}
              >
                <div className="home-catalog__image">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={categoryTitle}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  ) : (
                    <Icon
                      size={55}
                      strokeWidth={1.2}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="home-catalog__card-footer">
                  <h3>{categoryTitle}</h3>

                  <span className="home-catalog__card-arrow">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
