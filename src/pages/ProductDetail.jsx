
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Package,
  ShoppingBag,
  Plus,
  Minus,
  Grid2X2,
  Scale,
  FileText,
} from "lucide-react";

import { CATALOG_PRODUCTS } from "../data/catalogProducts";
import { PRODUCT_CATEGORIES } from "../data/productCategories";

import "../style/pages/product-detail.css";

const ProductDetail = () => {
  const { slug, id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("specifications");

  const product = useMemo(
    () =>
      CATALOG_PRODUCTS.find(
        (item) =>
          String(item.id) === String(id) ||
          item.slug === slug ||
          item.slug === id
      ),
    [slug, id]
  );

  const category = useMemo(() => {
    if (!product) return null;

    return PRODUCT_CATEGORIES.find(
      (item) =>
        String(item.id) === String(product.categoryId) ||
        item.slug === product.categorySlug
    );
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return CATALOG_PRODUCTS.filter(
      (item) =>
        item.id !== product.id &&
        (item.categorySlug === product.categorySlug ||
          item.categoryId === product.categoryId)
    ).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <main className="product-detail-page">
        <div className="pd-not-found">
          <Package size={48} />
          <h1>Məhsul tapılmadı</h1>
          <p>
            Axtardığınız məhsul mövcud deyil və ya kataloqdan
            çıxarılıb.
          </p>
          <Link to="/products" className="pd-primary-button">
            <ArrowLeft size={18} />
            Məhsullara qayıt
          </Link>
        </div>
      </main>
    );
  }

  const productName = product.title || product.name || "Məhsul";

  const images = product.images?.length
    ? product.images
    : [
        product.image ||
          product.imageUrl ||
          product.thumbnail ||
          "/images/product-placeholder.png",
      ];

  const productImage = images[activeImage] || images[0];

  const specs = Array.isArray(product.specifications)
    ? product.specifications
    : Array.isArray(product.specs)
    ? product.specs
    : Object.entries(product.specifications || product.specs || {}).map(
        ([label, value]) => ({ label, value })
      );

  const categoryName = category?.name || category?.title || "Məhsullar";

  const categoryLink = product.categorySlug
    ? `/products/category/${product.categorySlug}`
    : category?.slug
    ? `/products/category/${category.slug}`
    : "/products";

  const contactLink = `/contact?product=${encodeURIComponent(productName)}&quantity=${quantity}`;

  const availability =
    product.availability === "in_stock" || product.stock === true
      ? "Stokda"
      : product.availability || "Sorğu əsasında";

  const increaseQuantity = () =>
    setQuantity((current) => Math.min(current + 1, 999));

  const decreaseQuantity = () =>
    setQuantity((current) => Math.max(current - 1, 1));

  return (
    <main className="product-detail-page">
      <div className="pd-container">
        

        <Link to={categoryLink} className="pd-back-link">
          <ArrowLeft size={17} />
          Kataloqa qayıt
        </Link>

        <section className="pd-product-layout">
          {/* Gallery */}
          <div className="pd-gallery">
            <div className="pd-gallery-main">
              {product.badge && (
                <span className="pd-product-badge">
                  {product.badge}
                </span>
              )}

              <img
                src={productImage}
                alt={productName}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src =
                    "/images/product-placeholder.png";
                }}
              />

              {images.length > 1 && (
                <>
                  <button
                    className="pd-gallery-arrow pd-gallery-prev"
                    onClick={() =>
                      setActiveImage(
                        (activeImage - 1 + images.length) % images.length
                      )
                    }
                    aria-label="Əvvəlki şəkil"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    className="pd-gallery-arrow pd-gallery-next"
                    onClick={() =>
                      setActiveImage((activeImage + 1) % images.length)
                    }
                    aria-label="Növbəti şəkil"
                  >
                    <ArrowRight size={18} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="pd-gallery-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={image + index}
                    className={activeImage === index ? "active" : ""}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Şəkil ${index + 1}`}
                  >
                    <img src={image} alt={`${productName} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product information */}
          <div className="pd-information">
            <div className="pd-category-label">{categoryName}</div>

            <h1>{productName}</h1>

            <span className="pd-demo-badge">
              {product.badge || "Məhsul"}
            </span>

            <p className="pd-mpn">
              MPN: <strong>{product.oemCode || product.mpn || product.model || "Sorğu əsasında"}</strong>
            </p>

            <div className="pd-spec-summary">
              {[
                ["Soyuducu agent", product.refrigerant],
                ["Qidalanma", product.voltage],
                ["İş həcmi", product.displacement],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div className="pd-spec-summary-row" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
            </div>

            <div className="pd-product-links">
              <Link to={contactLink}>
                <Grid2X2 size={19} />
                Cihaz uyğunluğunu yoxla
              </Link>

              <button
                type="button"
                onClick={() => setActiveTab("alternatives")}
              >
                <Scale size={19} />
                Müqayisəyə əlavə et
              </button>
            </div>

            {product.description && (
              <p className="pd-description-text">{product.description}</p>
            )}
          </div>

          {/* RFQ panel */}
          <aside className="pd-quote-panel">
            <h2>Qiymət təklifi al</h2>

            <label>Miqdar</label>

            <div className="pd-quantity-control">
              <button onClick={decreaseQuantity} aria-label="Azalt">
                <Minus size={18} />
              </button>

              <span>{quantity}</span>

              <button onClick={increaseQuantity} aria-label="Artır">
                <Plus size={18} />
              </button>
            </div>

            <Link to={contactLink} className="pd-rfq-button">
              <ShoppingBag size={18} />
              RFQ siyahısına əlavə et
            </Link>

            <Link to={contactLink} className="pd-quote-note">
              <MessageCircle size={18} />
              RFQ qeydi əlavə et
            </Link>

            <div className="pd-availability">
              <span className="pd-availability-dot" />
              {availability}
            </div>
          </aside>
        </section>

        {/* Tabs */}
        <section className="pd-details-section">
          <div className="pd-tabs">
            <button
              className={activeTab === "specifications" ? "active" : ""}
              onClick={() => setActiveTab("specifications")}
            >
              Texniki göstəricilər
            </button>

            <button
              className={activeTab === "alternatives" ? "active" : ""}
              onClick={() => setActiveTab("alternatives")}
            >
              Uyğunluq və alternativlər
            </button>

            <button
              className={activeTab === "documents" ? "active" : ""}
              onClick={() => setActiveTab("documents")}
            >
              Sənədlər
            </button>
          </div>

          {activeTab === "specifications" && (
            <div className="pd-specifications-table">
              {specs.length > 0 ? (
                specs.map((spec, index) => (
                  <div className="pd-specification-row" key={index}>
                    <span>{spec.label}</span>
                    <strong>
                      {Array.isArray(spec.value)
                        ? spec.value.join(", ")
                        : spec.value}
                    </strong>
                  </div>
                ))
              ) : (
                <div className="pd-tab-empty">
                  Texniki göstəricilər əlavə edilməyib.
                </div>
              )}
            </div>
          )}

          {activeTab === "alternatives" && (
            <div className="pd-tab-content">
              <h3>Uyğunluq və alternativlər</h3>
              <p>
                Bu məhsulun uyğunluğu və alternativ modelləri ilə bağlı
                məlumat almaq üçün sorğu göndərin.
              </p>
              <Link to={contactLink} className="pd-outline-button">
                Uyğunluğu soruş <ArrowRight size={17} />
              </Link>
            </div>
          )}

          {activeTab === "documents" && (
            <div className="pd-tab-content">
              {product.documents?.length ? (
                product.documents.map((document, index) => (
                  <a
                    href={document.url}
                    key={index}
                    target="_blank"
                    rel="noreferrer"
                    className="pd-document-link"
                  >
                    <FileText size={18} />
                    {document.title || "Məhsul sənədi"}
                    <ArrowRight size={16} />
                  </a>
                ))
              ) : (
                <p>Bu məhsul üçün sənədlər hələ əlavə edilməyib.</p>
              )}
            </div>
          )}
        </section>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <section className="pd-related">
            <div className="pd-related-heading">
              <div>
                <span className="pd-section-eyebrow">KATALOQ</span>
                <h2>Oxşar məhsullar</h2>
              </div>

              <Link to={categoryLink}>
                Hamısına bax <ArrowRight size={17} />
              </Link>
            </div>

            <div className="pd-related-grid">
              {relatedProducts.map((item) => (
                <Link
                  to={`/products/${item.slug || item.id}`}
                  className="pd-related-card"
                  key={item.id}
                >
                  <img
                    src={
                      item.image ||
                      item.imageUrl ||
                      "/images/product-placeholder.png"
                    }
                    alt={item.title || item.name}
                  />
                  <h3>{item.title || item.name}</h3>
                  <span>
                    Ətraflı <ChevronRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="pd-mobile-rfq">
          <div>
            <small>Miqdar: {quantity}</small>
            <strong>Qiymət təklifi al</strong>
          </div>
          <Link to={contactLink}>RFQ göndər</Link>
        </section>
      </div>
    </main>
  );
};

export default ProductDetail;
