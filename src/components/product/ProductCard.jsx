
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  Check,
  Copy,
  ClipboardPlus,
} from 'lucide-react'

export default function ProductCard({
  product,
  onAddRFQ,
  onCompare,
  isCompared = false,
}) {
  const { t } = useTranslation()

  const [imageError, setImageError] = useState(false)
  const [copied, setCopied] = useState(false)

  const productName =
    product.model ||
    product.title ||
    product.name ||
    t('productCard.defaultProduct')

  const productType =
    product.title ||
    product.description ||
    t('productCard.defaultType')

  const mpn = product.oemCode || product.mpn || '—'

  const availability =
    product.stock === true || product.availability === 'in_stock'
      ? 'inStock'
      : product.availability === 'limited'
        ? 'limited'
        : 'onOrder'

  const specifications = [
    {
      key: 'refrigerant',
      value: product.refrigerant,
    },
    {
      key: 'voltage',
      value: product.voltage,
    },
    {
      key: 'speed',
      value: product.driveType || t('productCard.fixed'),
    },
  ]

  const handleCopy = async () => {
    if (!mpn || mpn === '—') return

    try {
      await navigator.clipboard.writeText(mpn)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className="product-card">
      {/* CARD HEADER */}
      <div className="product-card__header">
        <span className="product-card__brand">
          {product.brand || t('productCard.manufacturer')}
        </span>

        <span
          className={`product-card__status ${
            availability === 'inStock'
              ? 'in-stock'
              : availability === 'limited'
                ? 'limited-stock'
                : 'on-order'
          }`}
        >
          {t(`productCard.availability.${availability}`)}
        </span>
      </div>

      {/* PRODUCT IMAGE */}
      <Link
        to={`/products/${product.slug}`}
        className="product-card__image"
        aria-label={t('productCard.viewProductAria', {
          name: productName,
        })}
      >
        {product.image && !imageError ? (
          <img
            src={product.image}
            alt={`${product.brand || ''} ${productName}`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="product-card__image-placeholder">
            <span>{t('productCard.productImage')}</span>
          </div>
        )}
      </Link>

      {/* PRODUCT INFORMATION */}
      <div className="product-card__information">
        <h3 className="product-card__model">
          {productName}
        </h3>

        <p className="product-card__type">
          {productType}
        </p>

        <div className="product-card__mpn">
          <span>MPN: {mpn}</span>

          {mpn !== '—' && (
            <button
              type="button"
              className="product-card__copy"
              onClick={handleCopy}
              aria-label={t('productCard.copyMpn')}
              title={
                copied
                  ? t('productCard.copied')
                  : t('productCard.copy')
              }
            >
              {copied ? (
                <Check size={15} />
              ) : (
                <Copy size={15} />
              )}
            </button>
          )}
        </div>
      </div>

      {/* SPECIFICATIONS */}
      <div className="product-card__specifications">
        {specifications.map((specification) => (
          <div
            className="product-card__specification"
            key={specification.key}
          >
            <span>
              {t(`productCard.specifications.${specification.key}`)}
            </span>

            <strong>
              {specification.value || '—'}
            </strong>
          </div>
        ))}
      </div>

      {/* CARD ACTIONS */}
      <div className="product-card__actions">
        <label className="product-card__compare">
          <input
            type="checkbox"
            checked={isCompared}
            onChange={() => onCompare?.(product)}
          />

          <span className="product-card__checkbox">
            {isCompared && <Check size={13} />}
          </span>

          <span>{t('productCard.compare')}</span>
        </label>

        <Link
          to={`/products/${product.slug}`}
          className="product-card__view"
        >
          {t('productCard.viewProduct')}
          <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* RFQ */}
      <button
        type="button"
        className="product-card__rfq"
        onClick={() => onAddRFQ?.(product)}
      >
        <ClipboardPlus size={19} />
        <span>{t('productCard.addToRfq')}</span>
      </button>
    </article>
  )
}
