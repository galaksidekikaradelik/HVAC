
import { Link } from 'react-router-dom'
import { ArrowUpRight, Package } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PRODUCT_CATEGORIES } from '../../data/productCategories'

const categoryImages = import.meta.glob(
  '../../assets/images/categories/*.{png,webp,jpg,jpeg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

export default function CategoryBentoGrid({
  categories = PRODUCT_CATEGORIES,
}) {
  const { t } = useTranslation()

  if (!categories.length) return null

  return (
    <div className="category-bento">
      {categories.map((category, index) => {
        const imagePath =
          `../../assets/images/categories/${category.image}`

        const imageSrc = categoryImages[imagePath]
        const isFeatured = index === 0

        const title = t(
          `categoryBento.categories.${category.slug}.title`,
          { defaultValue: category.title }
        )

        const description = t(
          `categoryBento.categories.${category.slug}.description`,
          { defaultValue: category.description || '' }
        )

        return (
          <Link
            key={category.id}
            to={`/products/category/${category.slug}`}
            className={[
              'category-bento__card',
              isFeatured ? 'category-bento__card--featured' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label={t('categoryBento.viewCategoryAria', {
              title,
            })}
          >
            <div className="category-bento__content">
              <span className="category-bento__number">
                {String(category.id).padStart(2, '0')}
              </span>

              <h3 className="category-bento__title">
                {title}
              </h3>

              {isFeatured && description && (
                <p className="category-bento__description">
                  {description}
                </p>
              )}

              <span className="category-bento__link">
                <span>
                  {isFeatured
                    ? t('categoryBento.viewCategory')
                    : t('categoryBento.discover')}
                </span>

                <ArrowUpRight size={16} />
              </span>
            </div>

            <div
              className="category-bento__visual"
              aria-hidden="true"
            >
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt=""
                  loading={index < 3 ? 'eager' : 'lazy'}
                  draggable="false"
                />
              ) : (
                <Package
                  className="category-bento__fallback"
                  strokeWidth={1.2}
                />
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}
