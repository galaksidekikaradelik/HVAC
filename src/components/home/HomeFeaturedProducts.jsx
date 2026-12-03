
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  Fan,
  Package,
  Search,
  Thermometer,
} from 'lucide-react'
import '../../style/pages/home-featured-products.css'

// Müvəqqəti vizual demo məlumatları.
// Backend inteqrasiyasından sonra API-dən gələn məhsullarla əvəz ediləcək.
const FEATURED_PRODUCTS = [
  {
    id: 'demo-compressor',
    category: 'KOMPRESSORLAR',
    name: 'Scroll Compressor Assembly',
    manufacturer: 'OEM məlumatı əlavə olunacaq',
    code: 'Sorğu əsasında',
    icon: Package,
  },
  {
    id: 'demo-fan',
    category: 'FAN VƏ MOTORLAR',
    name: 'Axial Fan Motor Unit',
    manufacturer: 'OEM məlumatı əlavə olunacaq',
    code: 'Sorğu əsasında',
    icon: Fan,
  },
  {
    id: 'demo-pcb',
    category: 'PCB & ELEKTRİK',
    name: 'Electronic Control PCB Module',
    manufacturer: 'OEM məlumatı əlavə olunacaq',
    code: 'Sorğu əsasında',
    icon: CircuitBoard,
  },
  {
    id: 'demo-sensor',
    category: 'SENSORLAR',
    name: 'Temperature Sensor Probe',
    manufacturer: 'OEM məlumatı əlavə olunacaq',
    code: 'Sorğu əsasında',
    icon: Thermometer,
  },
]

function ProductImage({ Icon }) {
  return (
    <div className="home-featured__visual" aria-hidden="true">
      <div className="home-featured__visual-circle" />
      <Icon className="home-featured__product-icon" size={76} strokeWidth={1.15} />
      <span className="home-featured__visual-label">HVAC COMPONENT</span>
    </div>
  )
}

function ProductCard({ product }) {
  const Icon = product.icon

  return (
    <article className="home-featured__card">
      <div className="home-featured__image">
        <span className="home-featured__tag">EHTİYAT HİSSƏSİ</span>
        <ProductImage Icon={Icon} />
      </div>

      <div className="home-featured__details">
        <span className="home-featured__category">
          {product.category}
        </span>

        <h3 className="home-featured__name">
          {product.name}
        </h3>

        <div className="home-featured__manufacturer">
          {product.manufacturer}
        </div>

        <div className="home-featured__code">
          <span>OEM / MPN</span>
          <strong>{product.code}</strong>
        </div>

        <Link
          to={`/contact?product=${encodeURIComponent(product.name)}`}
          className="home-featured__rfq"
        >
          <span>RFQ sorğusu</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default function HomeFeaturedProducts() {
  return (
    <section
      className="home-featured section"
      aria-labelledby="home-featured-title"
    >
      <div className="container">
        <div className="home-featured__header">
          <div className="home-featured__heading">
            <span className="home-featured__eyebrow">
              KATALOQDAN NÜMUNƏLƏR
            </span>

            <h2 id="home-featured-title">
              HVAC ehtiyat hissələri
            </h2>

            <p>
              Komponentləri araşdırın və ehtiyacınız olan məhsul
              üçün qiymət təklifi sorğusu göndərin.
            </p>
          </div>

          <Link to="/products" className="home-featured__all">
            Kataloqa bax
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-featured__grid">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="home-featured__footnote">
          <Search size={14} />
          <span>
            Məhsul şəkilləri, istehsalçı məlumatları və OEM kodları
            kataloq API-si inteqrasiya olunduqdan sonra dəqiqləşdiriləcək.
          </span>
        </div>
      </div>
    </section>
  )
}
