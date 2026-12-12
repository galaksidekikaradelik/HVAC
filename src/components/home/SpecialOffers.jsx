
import { ArrowRight, ArrowUpRight, ShoppingCart, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import '../../style/pages/special-offers.css'

const mockOffers = [
  {
    id: 1,
    status: 'Stokda var',
    statusType: 'stock',
    name: 'Ventilyator mühərriki',
    brand: 'GREE',
    partNumber: '15013060',
    specs: ['Güc: 90 W', 'Gərginlik: 220–240 V'],
    image: '/images/offers/fan-motor.png',
  },
  {
    id: 2,
    status: 'Məhdud sayda',
    statusType: 'limited',
    name: 'Əsas idarəetmə platası',
    brand: 'DAIKIN',
    partNumber: '5014625',
    specs: ['Tətbiq: VRV seriyası', 'Tip: İdarəetmə platası'],
    image: '/images/offers/control-pcb.png',
  },
  {
    id: 3,
    status: 'Son satış',
    statusType: 'clearance',
    name: 'Plitəli istilik dəyişdiricisi',
    brand: 'MIDEA',
    partNumber: '122001000123',
    specs: ['Güc: 60 kW', 'Birləşmə: DN32'],
    image: '/images/offers/heat-exchanger.png',
  },
]

const campaignFeatures = [
  'Seçilmiş modellər stokda',
  'Sərfəli sorğu şərtləri',
  'Sürətli qiymət təklifi və təchizat',
]

export default function SpecialOffers({
  onAddToRfq,
  onRequestPromo,
  onViewAll,
}) {
  const [addedItems, setAddedItems] = useState([])

  const addToRfq = (product) => {
    onAddToRfq?.(product)

    setAddedItems((prev) =>
      prev.includes(product.id)
        ? prev
        : [...prev, product.id]
    )
  }

  return (
    <section className="special-offers" id="special-offers">
      <div className="container">
        <div className="special-offers__heading">
          <div className="special-offers__heading-content">
            <span className="special-offers__eyebrow">
              MÜDDƏTLİ TƏKLİFLƏR
            </span>

            <h2>Xüsusi Təkliflər və Stokda Olan Məhsullar</h2>

            <p>
              Kampaniyalı sorğu şərtləri, hazır stok və ya
              məhdud müddətli təchizat imkanları ilə təqdim
              olunan HVAC ehtiyat hissələrini kəşf edin.
            </p>
          </div>

          <button
            type="button"
            className="special-offers__view-all"
            onClick={onViewAll}
          >
            Bütün təkliflər
            <ArrowRight size={19} />
          </button>
        </div>

        <div className="special-offers__grid">
          {/* KAMPANİYA BANNERİ */}
          <article className="special-offers__campaign">
            <div className="special-offers__campaign-overlay" />

            <div className="special-offers__campaign-content">
              <span className="special-offers__promo-badge">
                XÜSUSİ KAMPANİYA
              </span>

              <h3>
                Scroll Kompressorları
                <br />
                Xüsusi Kampaniya
              </h3>

              <ul className="special-offers__campaign-features">
                {campaignFeatures.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={19} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="special-offers__promo-button"
                onClick={onRequestPromo}
              >
                Kampaniya üzrə qiymət təklifi al
                <ArrowRight size={19} />
              </button>
            </div>
          </article>

          {/* TƏKLİF OLUNAN MƏHSULLAR */}
          {mockOffers.map((product) => {
            const added = addedItems.includes(product.id)

            return (
              <article
                className="special-offers__product"
                key={product.id}
              >
                <span
                  className={`special-offers__status special-offers__status--${product.statusType}`}
                >
                  {product.status}
                </span>

                <div className="special-offers__product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="special-offers__product-info">
                  <h3>{product.name}</h3>

                  <span className="special-offers__brand">
                    {product.brand}
                  </span>

                  <p className="special-offers__part-number">
                    Hissə №: {product.partNumber}
                  </p>

                  <div className="special-offers__specs">
                    {product.specs.map((spec) => (
                      <span key={spec}>{spec}</span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className={`special-offers__rfq-button ${
                    added ? 'is-added' : ''
                  }`}
                  onClick={() => addToRfq(product)}
                >
                  <ShoppingCart size={17} />
                  {added ? 'Sorğuya əlavə edildi' : 'Sorğuya əlavə et'}
                  {!added && <ArrowUpRight size={15} />}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
