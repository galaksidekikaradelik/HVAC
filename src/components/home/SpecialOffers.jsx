
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingCart,
  CheckCircle2,
} from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import '../../style/pages/special-offers.css'

const mockOffers = [
  {
    id: 1,
    key: 'fanMotor',
    statusType: 'stock',
    brand: 'GREE',
    partNumber: '15013060',
    image: '/images/offers/fan-motor.png',
    specs: ['power', 'voltage'],
  },
  {
    id: 2,
    key: 'controlBoard',
    statusType: 'limited',
    brand: 'DAIKIN',
    partNumber: '5014625',
    image: '/images/offers/control-pcb.png',
    specs: ['application', 'type'],
  },
  {
    id: 3,
    key: 'heatExchanger',
    statusType: 'clearance',
    brand: 'MIDEA',
    partNumber: '122001000123',
    image: '/images/offers/heat-exchanger.png',
    specs: ['capacity', 'connection'],
  },
]

const campaignFeatureKeys = [
  'stockModels',
  'favorableTerms',
  'fastSupply',
]

export default function SpecialOffers({
  onAddToRfq,
  onRequestPromo,
  onViewAll,
}) {
  const { t } = useTranslation()
  const [addedItems, setAddedItems] = useState([])

  const addToRfq = (product) => {
    const rfqProduct = {
      ...product,
      name: t(`specialOffers.products.${product.key}.name`),
      specs: product.specs.map((spec) =>
        t(`specialOffers.products.${product.key}.specs.${spec}`)
      ),
      status: t(`specialOffers.products.${product.key}.status`),
    }

    onAddToRfq?.(rfqProduct)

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
            <h2>{t('specialOffers.title')}</h2>

            <p>{t('specialOffers.description')}</p>
          </div>

          <button
            type="button"
            className="special-offers__view-all"
            onClick={onViewAll}
          >
            {t('specialOffers.viewAll')}
            <ArrowRight size={19} />
          </button>
        </div>

        <div className="special-offers__grid">
          <article className="special-offers__campaign">
            <div className="special-offers__campaign-overlay" />

            <div className="special-offers__campaign-content">
              <span className="special-offers__promo-badge">
                {t('specialOffers.campaign.badge')}
              </span>

              <h3>
                {t('specialOffers.campaign.titleLine1')}
                <br />
                {t('specialOffers.campaign.titleLine2')}
              </h3>

              <ul className="special-offers__campaign-features">
                {campaignFeatureKeys.map((key) => (
                  <li key={key}>
                    <CheckCircle2 size={19} />
                    {t(`specialOffers.campaign.features.${key}`)}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="special-offers__promo-button"
                onClick={onRequestPromo}
              >
                {t('specialOffers.campaign.button')}
                <ArrowRight size={19} />
              </button>
            </div>
          </article>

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
                  {t(`specialOffers.products.${product.key}.status`)}
                </span>

                <div className="special-offers__product-image">
                  <img
                    src={product.image}
                    alt={t(`specialOffers.products.${product.key}.name`)}
                    loading="lazy"
                  />
                </div>

                <div className="special-offers__product-info">
                  <h3>
                    {t(`specialOffers.products.${product.key}.name`)}
                  </h3>

                  <span className="special-offers__brand">
                    {product.brand}
                  </span>

                  <p className="special-offers__part-number">
                    {t('specialOffers.partNumber')}: {product.partNumber}
                  </p>

                  <div className="special-offers__specs">
                    {product.specs.map((spec) => (
                      <span key={spec}>
                        {t(`specialOffers.products.${product.key}.specs.${spec}`)}
                      </span>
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
                  {added
                    ? t('specialOffers.addedToRfq')
                    : t('specialOffers.addToRfq')}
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
