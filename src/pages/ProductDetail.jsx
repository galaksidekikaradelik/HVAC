import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  MessageCircle,
  Package,
  ShoppingBag,
} from "lucide-react";

import { CATALOG_PRODUCTS } from "../data/catalogProducts";
import { PRODUCT_CATEGORIES }  from "../data/productCategories";

import "../style/pages/product-detail.css";

const ProductDetail = () => {
  const { slug, id } = useParams();

  const product = useMemo(() => {
    return CATALOG_PRODUCTS.find(
      (item) =>
        String(item.id) === String(id) ||
        item.slug === slug ||
        item.slug === id
    );
  }, [slug, id]);

  const category = useMemo(() => {
    if (!product) return null;

    return PRODUCT_CATEGORIES .find(
      (item) =>
        item.id === product.categoryId ||
        item.slug === product.categorySlug
    );
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return CATALOG_PRODUCTS
      .filter(
        (item) =>
          item.id !== product.id &&
          item.categoryId === product.categoryId
      )
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <main className="product-detail-page">
        <div className="product-not-found">
          <Package size={54} />

          <h1>Məhsul tapılmadı</h1>

          <p>
            Axtardığın məhsul mövcud deyil və ya artıq kataloqdan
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

  const productImage =
    product.image ||
    product.imageUrl ||
    product.thumbnail ||
    "/images/product-placeholder.png";

  const productName = product.name || product.title || "Məhsul";

  const productDescription =
    product.description ||
    "Bu məhsul haqqında ətraflı məlumat əldə etmək üçün bizimlə əlaqə saxlayın.";

  const productPrice = product.price;

  const productFeatures = Array.isArray(product.features)
    ? product.features
    : [];

  const productSpecifications =
    product.specifications || product.specs || {};

  const categoryName = category?.name || "Məhsullar";

  const categoryLink = category?.slug
    ? `/products/category/${category.slug}`
    : "/products";

  const contactLink = `/contact?product=${encodeURIComponent(
    productName
  )}`;

  return (
    <main className="product-detail-page">
      <div className="pd-container">
        {/* Breadcrumb */}
        <nav className="pd-breadcrumb">
          <Link to="/">Ana səhifə</Link>

          <ChevronRight size={15} />

          <Link to="/products">Məhsullar</Link>

          <ChevronRight size={15} />

          <Link to={categoryLink}>{categoryName}</Link>

          <ChevronRight size={15} />

          <span>{productName}</span>
        </nav>

        {/* Back button */}
        <Link to={categoryLink} className="pd-back-link">
          <ArrowLeft size={18} />
          Kataloqa qayıt
        </Link>

        {/* Main product */}
        <section className="pd-main">
          <div className="pd-gallery">
            <div className="pd-image-wrapper">
              {product.badge && (
                <span className="pd-product-badge">
                  {product.badge}
                </span>
              )}

              <img
                src={productImage}
                alt={productName}
                className="pd-main-image"
                onError={(event) => {
                  event.currentTarget.src =
                    "/images/product-placeholder.png";
                }}
              />
            </div>
          </div>

          <div className="pd-information">
            <div className="pd-category-label">
              {categoryName}
            </div>

            <h1>{productName}</h1>

            {product.shortDescription && (
              <p className="pd-short-description">
                {product.shortDescription}
              </p>
            )}

            <div className="pd-divider" />

            <div className="pd-description">
              <h2>Məhsul haqqında</h2>

              <p>{productDescription}</p>
            </div>

            {productPrice !== undefined &&
              productPrice !== null &&
              productPrice !== "" && (
                <div className="pd-price-section">
                  <span className="pd-price-label">
                    Məhsulun qiyməti
                  </span>

                  <div className="pd-price">
                    {typeof productPrice === "number"
                      ? `${productPrice.toLocaleString("az-AZ")} ₼`
                      : productPrice}
                  </div>
                </div>
              )}

            {productFeatures.length > 0 && (
              <div className="pd-features">
                <h3>Üstünlüklər</h3>

                <ul>
                  {productFeatures.map((feature, index) => (
                    <li key={index}>
                      <span className="pd-feature-icon">
                        <Check size={15} />
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pd-actions">
              <Link
                to={contactLink}
                className="pd-primary-button"
              >
                <MessageCircle size={19} />
                Ətraflı məlumat al
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="pd-secondary-button"
              >
                <ShoppingBag size={18} />
                Bizimlə əlaqə
              </Link>
            </div>

            <div className="pd-assurance">
              <Package size={19} />

              <span>
                Məhsul haqqında ətraflı məlumat üçün bizimlə
                əlaqə saxlaya bilərsiniz.
              </span>
            </div>
          </div>
        </section>

        {/* Specifications */}
        {Object.keys(productSpecifications).length > 0 && (
          <section className="pd-specifications">
            <div className="pd-section-heading">
              <span className="pd-section-eyebrow">
                TEXNİKİ MƏLUMATLAR
              </span>

              <h2>Məhsulun xüsusiyyətləri</h2>

              <p>
                Məhsul haqqında əsas texniki və əlavə məlumatlar.
              </p>
            </div>

            <div className="pd-specifications-table">
              {Object.entries(productSpecifications).map(
                ([key, value], index) => (
                  <div
                    className="pd-specification-row"
                    key={index}
                  >
                    <span className="pd-specification-key">
                      {key}
                    </span>

                    <span className="pd-specification-value">
                      {Array.isArray(value)
                        ? value.join(", ")
                        : String(value)}
                    </span>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="pd-related">
            <div className="pd-related-heading">
              <div>
                <span className="pd-section-eyebrow">
                  KATALOQ
                </span>

                <h2>Oxşar məhsullar</h2>

                <p>
                  Bu kateqoriyadan digər məhsullarla da tanış ol.
                </p>
              </div>

              <Link
                to={categoryLink}
                className="pd-view-all"
              >
                Hamısına bax
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="pd-related-grid">
              {relatedProducts.map((item) => {
                const itemImage =
                  item.image ||
                  item.imageUrl ||
                  item.thumbnail ||
                  "/images/product-placeholder.png";

                const itemSlug = item.slug || item.id;

                return (
                  <Link
                    to={`/products/${itemSlug}`}
                    className="pd-related-card"
                    key={item.id}
                  >
                    <div className="pd-related-image">
                      <img
                        src={itemImage}
                        alt={item.name || item.title}
                        onError={(event) => {
                          event.currentTarget.src =
                            "/images/product-placeholder.png";
                        }}
                      />

                      <span className="pd-related-arrow">
                        <ArrowRight size={18} />
                      </span>
                    </div>

                    <div className="pd-related-content">
                      <h3>{item.name || item.title}</h3>

                      {item.shortDescription && (
                        <p>{item.shortDescription}</p>
                      )}

                      <span className="pd-related-link">
                        Ətraflı
                        <ChevronRight size={16} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="pd-contact-banner">
          <div className="pd-contact-banner-content">
            <span>SUALLARIN VAR?</span>

            <h2>
              Sənə uyğun məhsulu birlikdə seçək.
            </h2>

            <p>
              Məhsullarımız haqqında ətraflı məlumat almaq üçün
              komandamızla əlaqə saxla.
            </p>
          </div>

          <Link
            to={contactLink}
            className="pd-banner-button"
          >
            Bizimlə əlaqə
            <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
};

export default ProductDetail;