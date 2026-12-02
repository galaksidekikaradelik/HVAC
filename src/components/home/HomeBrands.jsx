
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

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

function BrandCard({ brand }) {
  const [imageError, setImageError] = useState(false)
  const image = getBrandImage(brand.file)

  return (
    <div className="home-brands__card">
      {image && !imageError ? (
        <img
          src={image}
          alt={`${brand.name} loqosu`}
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
  return (
    <section
      className="home-brands section"
      aria-labelledby="home-brands-title"
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div className="home-brands__header">
          <div>
            <span className="home-brands__eyebrow">
              İSTEHSALÇI KATALOQU
            </span>

            <h2 id="home-brands-title">
              Brendlərimiz
            </h2>

            <p>
              Aparıcı HVAC istehsalçılarının məhsul və
              ehtiyat hissələrini bir yerdə araşdırın.
            </p>
          </div>

          <Link
            to="/brands"
            className="home-brands__all"
          >
            Bütün brendlər
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* BRAND GRID */}

        <div className="home-brands__grid">
          {BRANDS.map((brand) => (
            <BrandCard
              key={brand.file}
              brand={brand}
            />
          ))}
        </div>

        <div className="home-brands__bottom">
          <span>
            Axtardığınız istehsalçını tapa bilmirsiniz?
          </span>

          <Link to="/contact">
            Bizimlə əlaqə saxlayın
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  )
}
