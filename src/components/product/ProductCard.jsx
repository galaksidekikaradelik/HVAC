
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  ArrowUpRight,
  Copy,
} from "lucide-react";

import compressorsImg from "../../assets/images/categories/compressors.png";
import "../../style/components/product-card.css";

export default function ProductCard({
  product,
  onAddRFQ,
  onCompare,
  isCompared,
}) {
  const image = product.image || compressorsImg;
  const brand = product.brand || "OEM";
  const title = product.title || product.name || "HVAC məhsulu";
  const model = product.model || product.oemCode || title;
  const slug = product.slug || product.id;

  const specs = [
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
      value: product.speed,
    },
    {
      label: "Güc",
      value: product.powerKw ? `${product.powerKw} kW` : null,
    },
  ].filter((spec) => spec.value);

  const mpn = product.mpn || product.oemCode;

  const copyMPN = () => {
    if (mpn) {
      navigator.clipboard?.writeText(String(mpn));
    }
  };

  return (
    <article className="pc-product-card">

      {/* Header */}
      <div className="pc-product-top">
        <span className="pc-product-brand">{brand}</span>

        {product.inStock && (
          <span className="pc-stock-badge">
            <span className="pc-stock-dot" />
            Stokda var
          </span>
        )}
      </div>

      {/* Product Image */}
      <Link
        to={`/products/${slug}`}
        className="pc-product-image"
      >
        <img
          src={image}
          alt={title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = compressorsImg;
          }}
        />
      </Link>

      {/* Product Information */}
      <div className="pc-product-info">
        <h3 className="pc-product-model">{model}</h3>

        <p className="pc-product-title">{title}</p>

        {mpn && (
          <button
            type="button"
            className="pc-product-mpn"
            onClick={copyMPN}
            title="MPN kodunu kopyala"
          >
            <span>MPN: {mpn}</span>
            <Copy size={13} />
          </button>
        )}
      </div>

      {/* Specifications */}
      <div className="pc-product-specs">
        {specs.length > 0 ? (
          specs.map((spec) => (
            <div className="pc-product-spec" key={spec.label}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))
        ) : (
          <div className="pc-product-empty">
            Texniki məlumat yoxdur
          </div>
        )}
      </div>

      {/* Compare and Details */}
      <div className="pc-product-bottom">
        <label className="pc-product-compare">
          <input
            type="checkbox"
            checked={Boolean(isCompared)}
            onChange={() => onCompare(product)}
          />

          <span className="pc-custom-checkbox" />
          Müqayisə et
        </label>

        <Link
          to={`/products/${slug}`}
          className="pc-product-details"
        >
          Məhsula bax
          <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* RFQ Button */}
      <button
        type="button"
        className="pc-product-rfq"
        onClick={() => onAddRFQ(product)}
      >
        <ShoppingBag size={17} />
        Sorğuya əlavə et
      </button>

    </article>
  );
}
