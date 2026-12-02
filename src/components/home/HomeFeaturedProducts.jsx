
import { Link } from 'react-router-dom'
import { ArrowRight, Package, Search } from 'lucide-react'
import '../../style/pages/home-featured-products.css'

// Backend inteqrasiyasından sonra bu massiv API məlumatları ilə əvəz olunacaq.
const FEATURED_PRODUCTS = []

export default function HomeFeaturedProducts() {
  return (
    <section className="home-featured section">
      <div className="container">
        <div className="home-featured__header">
          <div>
            <span className="home-featured__eyebrow">MƏHSUL KATALOQU</span>
            <h2>Seçilmiş məhsullar</h2>
            <p>
              HVAC sistemləri üçün ehtiyat hissələrini araşdırın
              və qiymət təklifi üçün sorğu göndərin.
            </p>
          </div>

          <Link to="/products" className="home-featured__all">
            Bütün məhsullar
            <ArrowRight size={17} />
          </Link>
        </div>

        {FEATURED_PRODUCTS.length > 0 ? (
          <div className="home-featured__grid">
            {FEATURED_PRODUCTS.map((product) => (
              <article className="home-featured__card" key={product.id}>
                <Link
                  to={`/products/${product.slug}`}
                  className="home-featured__image"
                >
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  ) : (
                    <Package size={48} strokeWidth={1.2} />
                  )}
                </Link>

                <div className="home-featured__details">
                  <span className="home-featured__manufacturer">
                    {product.manufacturer}
                  </span>

                  <Link
                    to={`/products/${product.slug}`}
                    className="home-featured__name"
                  >
                    {product.name}
                  </Link>

                  <div className="home-featured__code">
                    <span>OEM / MPN</span>
                    <strong>{product.oemCode || '—'}</strong>
                  </div>

                  <Link
                    to={`/products/${product.slug}`}
                    className="home-featured__rfq"
                  >
                    Qiymət təklifi al
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="home-featured__empty">
            <div className="home-featured__empty-icon">
              <Search size={27} />
            </div>
            <h3>Məhsul kataloqu hazırlanır</h3>
            <p>
              Məhsullar kataloqa əlavə edildikdən sonra burada
              istehsalçı, OEM kodu və texniki məlumatları ilə görünəcək.
            </p>
            <Link to="/products">
              Kataloqa baxın
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
