import { ShoppingCart } from "lucide-react";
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

  return (
    <article className="pc-product-card">
      <div className="pc-product-image">
        <img
          src={image}
          alt={title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = compressorsImg;
          }}
        />
      </div>

      <div className="pc-product-content">
        <span className="pc-product-brand">{brand}</span>

        <h3 className="pc-product-model">
          {product.model || product.oemCode || title}
        </h3>

        <p className="pc-product-title">{title}</p>

        <div className="pc-product-divider" />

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

        <label className="pc-product-compare">
          <input
            type="checkbox"
            checked={isCompared}
            onChange={() => onCompare(product)}
          />
          <span className="pc-custom-checkbox" />
          Müqayisə et
        </label>

        <button
          type="button"
          className="pc-product-rfq"
          onClick={() => onAddRFQ(product)}
        >
          <ShoppingCart size={19} />
          RFQ siyahısına əlavə et
        </button>
      </div>
    </article>
  );
}
