
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  ArrowUpRight,
} from "lucide-react";

import compressorsImg from "../../assets/images/categories/compressors.png";

export default function ProductCard({
  product,
  onAddRFQ,
  onCompare,
  isCompared,
}) {
  const image = product.image || compressorsImg;
  const brand = product.brand || "OEM";
  const title = product.title || product.name || "HVAC məhsulu";
  const productSlug = product.slug || product.id;

  return (
    <article className="pc-product-card">
      {/* Product heading */}
      <div className="pc-product-heading">
        <span className="pc-product-brand">{brand}</span>

        <h3 className="pc-product-model">
          {product.model || product.oemCode || title}
        </h3>

        <p className="pc-product-title">{title}</p>
      </div>

      {/* Product image */}
      <div className="pc-product-image">
        <Link to={`/products/${productSlug}`}>
          <img
            src={image}
            alt={title}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = compressorsImg;
            }}
          />
        </Link>
      </div>

      {/* Product content */}
      <div className="pc-product-content">
        {/* Specifications */}
        <div className="pc-product-specs">
          <div className="pc-product-spec">
            <span>Soyuducu agent</span>
            <strong>{product.refrigerant || "—"}</strong>
          </div>

          <div className="pc-product-spec">
            <span>Elektrik təchizatı</span>
            <strong>{product.voltage || "—"}</strong>
          </div>

          {product.powerKw && (
            <div className="pc-product-spec">
              <span>Güc</span>
              <strong>{product.powerKw} kW</strong>
            </div>
          )}
        </div>

        {/* Compare */}
        <label className="pc-product-compare">
          <input
            type="checkbox"
            checked={Boolean(isCompared)}
            onChange={() => onCompare(product)}
          />

          <span className="pc-custom-checkbox" />
          Müqayisə et
        </label>

        {/* Buttons */}
        <div className="pc-product-actions">
          <Link
            to={`/products/${productSlug}`}
            className="pc-product-details"
          >
            Məhsula bax
            <ArrowUpRight size={17} />
          </Link>

          <button
            type="button"
            className="pc-product-rfq"
            onClick={() => onAddRFQ(product)}
          >
            <ShoppingCart size={17} />
            RFQ siyahısına əlavə et
          </button>
        </div>
      </div>
    </article>
  );
}
