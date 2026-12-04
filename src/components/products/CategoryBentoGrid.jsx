
import { Link } from 'react-router-dom'
import { ArrowUpRight, Package } from 'lucide-react'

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
  if (!categories.length) return null

  return (
    <div className="category-bento">
      {categories.map((category, index) => {
        const imagePath =
          `../../assets/images/categories/${category.image}`

        const imageSrc = categoryImages[imagePath]
        const isFeatured = index === 0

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
            aria-label={`${category.title} kateqoriyasına bax`}
          >
            <div className="category-bento__content">
              <span className="category-bento__number">
                {String(category.id).padStart(2, '0')}
              </span>

              <h3 className="category-bento__title">
                {category.title}
              </h3>

              {isFeatured && category.description && (
                <p className="category-bento__description">
                  {category.description}
                </p>
              )}

              <span className="category-bento__link">
                <span>{isFeatured ? 'Kateqoriyaya bax' : 'Kəşf et'}</span>
                <ArrowUpRight size={16} />
              </span>
            </div>

            <div className="category-bento__visual" aria-hidden="true">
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
