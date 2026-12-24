
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const brandFiles = import.meta.glob(
  '../../assets/images/brands/*.{webp,png,svg,jpg,jpeg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

const getBrandImage = (filename) => {
  const entry = Object.entries(brandFiles).find(
    ([path]) => path.split('/').pop().split('.')[0] === filename
  )

  return entry?.[1] || null
}

const BRANDS = [
  { name: 'Trane', file: 'trane' },
  { name: 'Systemair', file: 'systemair' },
  { name: 'Gree', file: 'gree' },
  { name: 'Midea', file: 'midea' },
  { name: 'Mitsubishi Electric', file: 'mitsubishi-electric' },
  { name: 'Daikin', file: 'daikin' },
  { name: 'Carrier', file: 'carrier' },
  { name: 'Clint', file: 'clint' },
]

function BrandCard({ brand, fallbackLabel }) {
  const [imageError, setImageError] = useState(false)
  const image = getBrandImage(brand.file)

  return (
    <div className="home-brands__card">
      {image && !imageError ? (
        <img
          src={image}
          alt={fallbackLabel}
          draggable="false"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="home-brands__fallback">
          {brand.name}
        </span>
      )}
    </div>
  )
}

export default function HomeBrands() {
  const { t } = useTranslation()

  return (
    <section
      className="home-brands section"
      aria-labelledby="home-brands-title"
    >
      <div className="container">
        <div className="home-brands__header">
          <div>
            <h2 id="home-brands-title">
              {t('homeBrands.title')}
            </h2>

            <p>
              {t('homeBrands.description')}
            </p>
          </div>

          <Link
            to="/brands"
            className="home-brands__all"
          >
            {t('homeBrands.allBrands')}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="home-brands__grid">
          {BRANDS.map((brand) => (
            <BrandCard
              key={brand.file}
              brand={brand}
              fallbackLabel={t('homeBrands.logoAlt', {
                brand: brand.name,
              })}
            />
          ))}
        </div>

        <div className="home-brands__bottom">
          <span>
            {t('homeBrands.notFound')}
          </span>

          <Link to="/contact">
            {t('homeBrands.contactUs')}
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
