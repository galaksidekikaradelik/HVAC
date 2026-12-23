
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  Copy,
  ClipboardPlus,
} from "lucide-react";

export default function ProductCard({
  product,
  onAddRFQ,
  onCompare,
  isCompared = false,
}) {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const productName =
    product.model || product.title || product.name || "Məhsul";

  const productType =
    product.title || product.description || "HVAC komponenti";

  const mpn = product.oemCode || product.mpn || "—";

  const availability =
    product.stock === true || product.availability === "in_stock"
      ? "Stokda var"
      : product.availability === "limited"
        ? "Məhdud sayda"
        : "Sifarişlə";

  const availabilityClass =
    availability === "Stokda var"
      ? "in-stock"
      : availability === "Məhdud sayda"
        ? "limited-stock"
        : "on-order";

  const specifications = [
    {
      label: "Soyuducu agent",
      value: product.refrigerant,
    },
    {
      label: "Elektrik təchizatı",
      value: product.voltage,
    },
    {
      label: "Sürət",
      value: product.driveType || "Sabit",
    },
  ];

  const handleCopy = async () => {
    if (!mpn || mpn === "—") return;

    try {
      await navigator.clipboard.writeText(mpn);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="product-card">

      {/* CARD HEADER */}
      <div className="product-card__header">
        <span className="product-card__brand">
          {product.brand || "İstehsalçı"}
        </span>

        <span
          className={`product-card__status ${availabilityClass}`}
        >
          {availability}
        </span>
      </div>

      {/* PRODUCT IMAGE */}
      <Link
        to={`/products/${product.slug}`}
        className="product-card__image"
        aria-label={`${productName} məhsuluna bax`}
      >
        {product.image && !imageError ? (
          <img
            src={product.image}
            alt={`${product.brand || ""} ${productName}`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="product-card__image-placeholder">
            <span>Məhsul şəkli</span>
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

          {mpn !== "—" && (
            <button
              type="button"
              className="product-card__copy"
              onClick={handleCopy}
              aria-label="MPN kodunu kopyala"
              title={copied ? "Kopyalandı" : "Kopyala"}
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
            key={specification.label}
          >
            <span>{specification.label}</span>

            <strong>
              {specification.value || "—"}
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

          <span>Müqayisə et</span>
        </label>

        <Link
          to={`/products/${product.slug}`}
          className="product-card__view"
        >
          Məhsula bax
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
        <span>Sorğuya əlavə et</span>
      </button>

    </article>
  );
}
