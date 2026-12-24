
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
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
  Copy,
  Check,
} from "lucide-react";

import { CATALOG_PRODUCTS } from "../data/catalogProducts";
import { PRODUCT_CATEGORIES } from "../data/productCategories";

import "../style/pages/product-detail.css";

const ProductDetail = () => {
  const { t } = useTranslation();
  const { slug, id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("specifications");
  const [copied, setCopied] = useState(false);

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

          <h1>{t("productDetail.notFound.title")}</h1>

          <p>{t("productDetail.notFound.description")}</p>

          <Link to="/products" className="pd-primary-button">
            <ArrowLeft size={18} />
            {t("productDetail.notFound.back")}
          </Link>
        </div>
      </main>
    );
  }

  const productName =
    product.title || product.name || t("productDetail.productFallback");

  const brand = product.brand || "";
  const model = product.model || "";

  const mpn =
    product.oemCode ||
    product.mpn ||
    product.model ||
    t("productDetail.mpnOnRequest");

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
      : Object.entries(
          product.specifications || product.specs || {}
        ).map(([label, value]) => ({ label, value }));

  const categoryName =
    category?.name ||
    category?.title ||
    t("productDetail.categoryFallback");

  const categoryLink = product.categorySlug
    ? `/products/category/${product.categorySlug}`
    : category?.slug
      ? `/products/category/${category.slug}`
      : "/products";

  const contactLink =
    `/contact?product=${encodeURIComponent(productName)}` +
    `&quantity=${quantity}`;

  const availability =
    product.availability === "in_stock" ||
    product.stock === true
      ? t("productDetail.availability.inStock")
      : product.availability === "Sifarişlə"
        ? t("productDetail.availability.onOrder")
        : product.availability || t("productDetail.availability.onRequest");

  const increaseQuantity = () => {
    setQuantity((current) => Math.min(current + 1, 999));
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(current - 1, 1));
  };

  const copyMPN = async () => {
    try {
      await navigator.clipboard.writeText(mpn);
      setCopied(true);

      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const summarySpecs = [
    [t("productDetail.summary.compressorType"), product.compressorType],
    [t("productDetail.summary.refrigerant"), product.refrigerant],
    [t("productDetail.summary.model"), model],
  ].filter(([, value]) => value);

  const changeImage = (direction) => {
    setActiveImage(
      (current) =>
        (current + direction + images.length) % images.length
    );
  };

  return (
    <main className="product-detail-page">
      <div className="pd-container">

        {/* Breadcrumb */}
        <nav className="pd-breadcrumb">
          <Link to="/">{t("productDetail.breadcrumb.home")}</Link>

          <ChevronRight size={15} />

          <Link to="/products">
            {t("productDetail.breadcrumb.products")}
          </Link>

          <ChevronRight size={15} />

          <Link to={categoryLink}>{categoryName}</Link>

          <ChevronRight size={15} />

          <span>{model || productName}</span>
        </nav>

        {/* Main product section */}
        <section className="pd-product-layout">

          {/* Product gallery */}
          <div className="pd-gallery">
            <div className="pd-gallery-main">
              {product.badge && (
                <span className="pd-product-badge">
                  {product.badge}
                </span>
              )}

              <img
                key={productImage}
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
                    type="button"
                    className="pd-gallery-arrow pd-gallery-prev"
                    onClick={() => changeImage(-1)}
                    aria-label={t("productDetail.gallery.previous")}
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <button
                    type="button"
                    className="pd-gallery-arrow pd-gallery-next"
                    onClick={() => changeImage(1)}
                    aria-label={t("productDetail.gallery.next")}
                  >
                    <ArrowRight size={19} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="pd-gallery-thumbnails">
                {images.map((image, index) => (
                  <button
                    type="button"
                    key={image + index}
                    className={activeImage === index ? "active" : ""}
                    onClick={() => setActiveImage(index)}
                    aria-label={t("productDetail.gallery.imageNumber", {
                      number: index + 1,
                    })}
                  >
                    <img
                      src={image}
                      alt={t("productDetail.gallery.imageAlt", {
                        name: productName,
                        number: index + 1,
                      })}
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="pd-gallery-caption">
              {t("productDetail.gallery.sampleImage")}
            </div>
          </div>

          {/* Product information */}
          <div className="pd-information">
            <div className="pd-brand">{brand}</div>

            <h1>
              {brand ? `${brand} ` : ""}
              {model ? `${model} ` : ""}
              {productName}
            </h1>

            <div className="pd-mpn">
              <span>{t("productDetail.mpnLabel")}</span>

              <div className="pd-mpn-value">
                <strong>{mpn}</strong>

                <button
                  type="button"
                  onClick={copyMPN}
                  aria-label={t("productDetail.copyMpnAria")}
                  title={t("productDetail.copy")}
                >
                  {copied ? (
                    <Check size={17} />
                  ) : (
                    <Copy size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* Main specifications */}
            {summarySpecs.length > 0 && (
              <div className="pd-spec-summary">
                {summarySpecs.map(([label, value]) => (
                  <div
                    className="pd-spec-summary-row"
                    key={label}
                  >
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            )}

            {/* Product actions */}
            <div className="pd-product-links">
              <Link to={contactLink}>
                <Grid2X2 size={19} />
                {t("productDetail.checkCompatibility")}
              </Link>

              <button
                type="button"
                onClick={() => setActiveTab("alternatives")}
              >
                <Scale size={19} />
                {t("productDetail.compare")}
              </button>
            </div>

            {product.description && (
              <p className="pd-description-text">
                {product.description}
              </p>
            )}
          </div>

          {/* RFQ panel */}
          <aside className="pd-quote-panel">
            <div className="pd-quote-heading">
              <h2>{t("productDetail.quote.title")}</h2>

              <span className="pd-order-badge">
                {t("productDetail.availability.onOrder")}
              </span>
            </div>

            <p className="pd-quote-description">
              {t("productDetail.quote.description")}
            </p>

            <label htmlFor="pd-quantity">
              {t("productDetail.quantity")}
            </label>

            <div className="pd-quantity-control">
              <button
                type="button"
                onClick={decreaseQuantity}
                aria-label={t("productDetail.decrease")}
              >
                <Minus size={18} />
              </button>

              <span id="pd-quantity">{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                aria-label={t("productDetail.increase")}
              >
                <Plus size={18} />
              </button>
            </div>

            <Link to={contactLink} className="pd-rfq-button">
              <ShoppingBag size={19} />
              {t("productDetail.quote.getQuote")}
            </Link>

            <Link to={contactLink} className="pd-rfq-secondary">
              <FileText size={19} />
              {t("productDetail.quote.addToRequest")}
            </Link>

            <Link to={contactLink} className="pd-quote-note">
              <MessageCircle size={18} />
              {t("productDetail.quote.addNote")}
            </Link>

            <div className="pd-availability">
              <span className="pd-availability-dot" />
              {availability}
            </div>
          </aside>
        </section>

        {/* Product details tabs */}
        <section className="pd-details-section">
          <div className="pd-tabs">
            <button
              type="button"
              className={
                activeTab === "specifications" ? "active" : ""
              }
              onClick={() => setActiveTab("specifications")}
            >
              {t("productDetail.tabs.specifications")}
            </button>

            <button
              type="button"
              className={
                activeTab === "alternatives" ? "active" : ""
              }
              onClick={() => setActiveTab("alternatives")}
            >
              {t("productDetail.tabs.alternatives")}
            </button>

            <button
              type="button"
              className={
                activeTab === "documents" ? "active" : ""
              }
              onClick={() => setActiveTab("documents")}
            >
              {t("productDetail.tabs.documents")}
            </button>
          </div>

          {/* Specifications */}
          {activeTab === "specifications" && (
            <div className="pd-specifications-content">
              <h2>{t("productDetail.specifications.title")}</h2>

              {specs.length > 0 ? (
                <div className="pd-specifications-table">
                  {specs.map((spec, index) => (
                    <div
                      className="pd-specification-row"
                      key={index}
                    >
                      <span>{spec.label}</span>

                      <strong>
                        {Array.isArray(spec.value)
                          ? spec.value.join(", ")
                          : spec.value}
                      </strong>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="pd-tab-empty">
                  {t("productDetail.specifications.empty")}
                </div>
              )}
            </div>
          )}

          {/* Alternatives */}
          {activeTab === "alternatives" && (
            <div className="pd-tab-content">
              <h3>{t("productDetail.alternatives.title")}</h3>

              <p>{t("productDetail.alternatives.description")}</p>

              <Link
                to={contactLink}
                className="pd-outline-button"
              >
                {t("productDetail.alternatives.ask")}
                <ArrowRight size={17} />
              </Link>
            </div>
          )}

          {/* Documents */}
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

                    {document.title ||
                      t("productDetail.documents.fallbackTitle")}

                    <ArrowRight size={16} />
                  </a>
                ))
              ) : (
                <p>{t("productDetail.documents.empty")}</p>
              )}
            </div>
          )}
        </section>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="pd-related">
            <div className="pd-related-heading">
              <div>
                <span className="pd-section-eyebrow">
                  {t("productDetail.related.eyebrow")}
                </span>

                <h2>{t("productDetail.related.title")}</h2>
              </div>

              <Link to={categoryLink}>
                {t("productDetail.related.viewAll")}
                <ArrowRight size={17} />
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
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "/images/product-placeholder.png";
                    }}
                  />

                  <h3>
                    {item.brand ? `${item.brand} ` : ""}
                    {item.title || item.name}
                  </h3>

                  <span>
                    {t("productDetail.related.details")}
                    <ChevronRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Mobile RFQ */}
        <section className="pd-mobile-rfq">
          <div>
            <small>
              {t("productDetail.quantity")}: {quantity}
            </small>
            <strong>{t("productDetail.quote.getQuote")}</strong>
          </div>

          <Link to={contactLink}>
            {t("productDetail.quote.sendRfq")}
          </Link>
        </section>
      </div>
    </main>
  );
};

export default ProductDetail;
