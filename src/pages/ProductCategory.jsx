
import { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../style/pages/product-category.css";

import {
  Search,
  Heart,
  ShoppingCart,
  ChevronRight,
  SlidersHorizontal,
  Grid2X2,
  List,
  Scale,
  FileText,
  Clock,
  Zap,
  Thermometer,
} from "lucide-react";

import {
  getCategoryGroups,
  getCategoryGroup,
  getCategoryChild,
} from "../data/categoryTrees";

import { CATALOG_PRODUCTS } from "../data/catalogProducts";
import ProductFilters from "../components/product/ProductFilters";

// Category images
import airFiltersImg from "../assets/images/categories/air-filters.png";
import compressorsImg from "../assets/images/categories/compressors.png";
import condensateImg from "../assets/images/categories/condensate-drainage.png";
import controlBoardsImg from "../assets/images/categories/control-boards.png";
import fansMotorsImg from "../assets/images/categories/fans-motors.png";
import heatExchangersImg from "../assets/images/categories/heat-exchangers.png";
import oemBodyPartsImg from "../assets/images/categories/oem-body-parts.png";
import pumpBoilerImg from "../assets/images/categories/pump-boiler-parts.png";
import pumpsHydronicsImg from "../assets/images/categories/pumps-hydronics.png";
import refrigerationImg from "../assets/images/categories/refrigeration-parts.png";
import sensorsImg from "../assets/images/categories/sensors.png";
import serviceToolsImg from "../assets/images/categories/service-tools.png";

const MAIN_CATEGORIES = [
  { title: "Kompressorlar", slug: "kompressorlar" },
  { title: "Soyuducu kontur", slug: "soyuducu-kontur-komponentleri" },
  { title: "Elektrik hissələri", slug: "elektron-kartlar-elektrik-hisseleri" },
  { title: "Fanlar və mühərriklər", slug: "fanlar-ve-muherrikler" },
  { title: "Sensorlar və avtomatika", slug: "sensorlar-ve-avtomatika" },
  { title: "İstilik mübadilə aparatları", slug: "istilik-mubadile-aparatlari" },
];

const CATEGORY_IMAGES = {
  kompressorlar: compressorsImg,
  "soyuducu-kontur-komponentleri": refrigerationImg,
  "elektron-kartlar-elektrik-hisseleri": controlBoardsImg,
  "fanlar-ve-muherrikler": fansMotorsImg,
  "sensorlar-ve-avtomatika": sensorsImg,
  "istilik-mubadile-aparatlari": heatExchangersImg,
};

// Qrup ikonlarının adı assets-də varsa, burada uyğunlaşdır.
const GROUP_IMAGES = {
  "air-filters": airFiltersImg,
  compressors: compressorsImg,
  "condensate-drainage": condensateImg,
  "control-boards": controlBoardsImg,
  "fans-motors": fansMotorsImg,
  "heat-exchangers": heatExchangersImg,
  "oem-body-parts": oemBodyPartsImg,
  "pump-boiler-parts": pumpBoilerImg,
  "pumps-hydronics": pumpsHydronicsImg,
  "refrigeration-parts": refrigerationImg,
  sensors: sensorsImg,
  "service-tools": serviceToolsImg,
};

function normalize(value = "") {
  return String(value)
    .toLocaleLowerCase("az")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function ProductCard({
  product,
  onAddRFQ,
  onCompare,
  isCompared,
}) {
  const [favorite, setFavorite] = useState(false);

  const image = product.image || compressorsImg;
  const brand = product.brand || "OEM";

  const inStock =
    product.stock === true ||
    product.availability === "in_stock";

  return (
    <article className="pc-product-card">
      <div className="pc-card-top">
        <label className="pc-compare-checkbox">
          <input
            type="checkbox"
            aria-label="Müqayisəyə əlavə et"
            checked={isCompared}
            onChange={() => onCompare(product)}
          />
          <span />
        </label>

        <div className="pc-card-actions">
          <button
            type="button"
            aria-label="Favorit"
            className={favorite ? "is-favorite" : ""}
            onClick={() => setFavorite((value) => !value)}
          >
            <Heart
              size={19}
              fill={favorite ? "currentColor" : "none"}
            />
          </button>

          <button type="button" aria-label="Sənədlər">
            <FileText size={18} />
          </button>
        </div>
      </div>

      <div className="pc-product-image">
        <img
          src={image}
          alt={product.title || product.name || "Məhsul"}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = compressorsImg;
          }}
        />
      </div>

      <div className="pc-product-status">
        <span className={inStock ? "in-stock" : "order-status"}>
          <span className="status-dot" />
          {inStock ? "Stokda" : "Sorğu əsasında"}
        </span>

        <strong>{brand}</strong>
      </div>

      <div className="pc-product-info">
        <h3>{product.title || product.name}</h3>
        <p>{product.type || "HVAC məhsulu"}</p>

        <ul className="pc-specs">
          <li>
            <Thermometer size={14} />
            {product.refrigerant || "—"}
          </li>

          <li>
            <Zap size={14} />
            {product.voltage || "—"}
          </li>

          <li>
            <Clock size={14} />
            {product.powerKw
              ? `${product.powerKw} kW`
              : product.power || "—"}
          </li>

          <li>
            <FileText size={14} />
            MPN: {product.oemCode || product.mpn || "—"}
          </li>
        </ul>
      </div>

      <div className="pc-product-buttons">
        <button
          type="button"
          className="pc-rfq-button"
          onClick={() => onAddRFQ(product)}
        >
          <ShoppingCart size={14} />
          RFQ siyahısına əlavə et
        </button>

        <button
          type="button"
          className="pc-details-button"
          onClick={() => {
            if (product.slug) {
              window.location.href = `/products/${product.slug}`;
            }
          }}
        >
          Detallara bax
        </button>
      </div>
    </article>
  );
}

export default function ProductCategory() {
  const navigate = useNavigate();
  const { slug, "*": wildcard } = useParams();

  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [rfq, setRfq] = useState([]);
  const [compare, setCompare] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState({});

  const pathParts = (wildcard || "").split("/").filter(Boolean);
  const groupSlug = pathParts[0] || "";
  const childSlug = pathParts[1] || "";

  const groups = getCategoryGroups(slug);
  const activeGroup = getCategoryGroup(slug, groupSlug);

  const activeChild = childSlug
    ? getCategoryChild(slug, groupSlug, childSlug)
    : null;

  const categoryTitle =
    MAIN_CATEGORIES.find((item) => item.slug === slug)?.title || slug;

  const heroImage = CATEGORY_IMAGES[slug] || compressorsImg;

  const clearFilters = () => {
    setSelectedFilters({});
    setSearch("");
  };

  useEffect(() => {
    setSelectedFilters({});
    setSearch("");
  }, [slug, groupSlug, childSlug]);

  const toggleFilter = (key, value) => {
    setSelectedFilters((previous) => {
      const current = previous[key] || [];

      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];

      return {
        ...previous,
        [key]: next,
      };
    });
  };

  const categoryProducts = useMemo(() => {
    const result = Array.isArray(CATALOG_PRODUCTS)
      ? [...CATALOG_PRODUCTS]
      : [];

    return result.filter(
      (product) => product.categorySlug === slug
    );
  }, [slug]);

  const scopedProducts = useMemo(() => {
    let result = [...categoryProducts];

    if (groupSlug) {
      result = result.filter(
        (product) => product.groupSlug === groupSlug
      );
    }

    if (childSlug) {
      result = result.filter(
        (product) => product.subcategorySlug === childSlug
      );
    }

    return result;
  }, [categoryProducts, groupSlug, childSlug]);

  const filteredProducts = useMemo(() => {
    let result = [...scopedProducts];

    if (search.trim()) {
      const query = normalize(search);

      result = result.filter((product) =>
        normalize(
          [
            product.title,
            product.name,
            product.brand,
            product.model,
            product.oemCode,
            product.description,
          ]
            .filter(Boolean)
            .join(" ")
        ).includes(query)
      );
    }

    Object.entries(selectedFilters).forEach(([key, values]) => {
      if (!values?.length) return;

      result = result.filter((product) => {
        let productValue;

        if (key === "availability") {
          productValue =
            product.stock === true ||
            product.availability === "in_stock"
              ? "Stokda"
              : "Sifarişlə";
        } else {
          productValue = product[key];
        }

        return values.some((value) =>
          normalize(productValue).includes(normalize(value))
        );
      });
    });

    if (sort === "name") {
      result.sort((a, b) =>
        (a.title || a.name || "").localeCompare(
          b.title || b.name || "",
          "az"
        )
      );
    }

    return result;
  }, [scopedProducts, search, selectedFilters, sort]);

  const addToRFQ = (product) => {
    setRfq((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous
        : [...previous, product]
    );
  };

  const toggleCompare = (product) => {
    setCompare((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous.filter((item) => item.id !== product.id)
        : [...previous, product]
    );
  };

  const activeFilterCount = Object.values(selectedFilters).flat().length;

  return (
    <div className="pc-page">
      <header className="pc-header">
        <nav className="pc-nav">
          <button
            type="button"
            className="pc-all-categories"
            onClick={() => navigate("/products")}
          >
            <SlidersHorizontal size={17} />
            Bütün kateqoriyalar
            <ChevronRight size={16} />
          </button>

          {MAIN_CATEGORIES.map((category) => (
            <button
              type="button"
              key={category.slug}
              className={slug === category.slug ? "pc-nav-active" : ""}
              onClick={() =>
                navigate(`/products/category/${category.slug}`)
              }
            >
              {category.title}
            </button>
          ))}
        </nav>
      </header>

      <div className="pc-breadcrumb">
        
      </div>

      <div className="pc-layout">
        <aside className="pc-sidebar">
          <ProductFilters
            category={slug}
            products={scopedProducts}
            filters={selectedFilters}
            onFilterChange={toggleFilter}
            onClearFilters={clearFilters}
          />
        </aside>

        <main className="pc-main">
          <section className="pc-category-hero">
            <div className="pc-hero-image">
              <img src={heroImage} alt={categoryTitle} />
            </div>

            <div className="pc-hero-content">
              

              <h1>
                {activeChild?.title ||
                  activeGroup?.title ||
                  categoryTitle}
              </h1>

              <p>
                {activeGroup?.description ||
                  "HVAC sistemləri üçün orijinal və alternativ ehtiyat hissələri. Aparıcı markalar və geniş seçim."}
              </p>
            </div>
          </section>

          {groups.length > 0 && (
            <section className="pc-subcategories">
              {groups.map((group) => {
                const groupImage =
                  GROUP_IMAGES[group.icon] ||
                  GROUP_IMAGES[group.slug] ||
                  compressorsImg;

                return (
                  <button
                    type="button"
                    key={group.id}
                    className={group.slug === groupSlug ? "active" : ""}
                    onClick={() =>
                      navigate(
                        `/products/category/${slug}/${group.slug}`
                      )
                    }
                  >
                    <img
                      src={groupImage}
                      alt={group.title}
                    />

                    <span>{group.title}</span>
                  </button>
                );
              })}
            </section>
          )}

          {activeGroup?.children?.length > 0 && (
            <section className="pc-child-categories">
              {activeGroup.children.map((child) => (
                <button
                  type="button"
                  key={child.id}
                  className={child.slug === childSlug ? "active" : ""}
                  onClick={() =>
                    navigate(
                      `/products/category/${slug}/${activeGroup.slug}/${child.slug}`
                    )
                  }
                >
                  {child.title}
                </button>
              ))}
            </section>
          )}

          <div className="pc-toolbar">
            <div className="pc-toolbar-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Məhsul, marka və ya MPN axtar..."
              />
            </div>

            <div className="pc-toolbar-actions">
              <button
                type="button"
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
                aria-label="Grid görünüş"
              >
                <Grid2X2 size={18} />
              </button>

              <button
                type="button"
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
                aria-label="List görünüş"
              >
                <List size={18} />
              </button>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="default">Varsayılan sıralama</option>
                <option value="name">Ada görə</option>
              </select>

              <button
                type="button"
                className="pc-compare"
                onClick={() => {
                  if (compare.length) {
                    alert(
                      compare
                        .map((item) => item.title || item.name)
                        .join("\n")
                    );
                  }
                }}
              >
                <Scale size={16} />
                Müqayisə ({compare.length})
              </button>

              <button
                type="button"
                className="pc-toolbar-rfq"
                onClick={() => {
                  if (filteredProducts.length) {
                    addToRFQ(filteredProducts[0]);
                  }
                }}
              >
                <ShoppingCart size={15} />
                RFQ ({rfq.length})
              </button>
            </div>
          </div>

          <div className="pc-active-filters">
            <span>Seçilmiş filtrlər:</span>

            {Object.entries(selectedFilters).flatMap(([key, values]) =>
              values.map((value) => (
                <button
                  type="button"
                  key={`${key}-${value}`}
                  onClick={() => toggleFilter(key, value)}
                >
                  {value} ×
                </button>
              ))
            )}

            {activeGroup && (
              <button
                type="button"
                onClick={() => navigate(`/products/category/${slug}`)}
              >
                {activeGroup.title} ×
              </button>
            )}

            {activeChild && (
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/products/category/${slug}/${activeGroup.slug}`
                  )
                }
              >
                {activeChild.title} ×
              </button>
            )}

            {activeFilterCount > 0 && (
              <button type="button" onClick={clearFilters}>
                Hamısını təmizlə
              </button>
            )}
          </div>

          <div className="pc-results-count">
            <strong>{filteredProducts.length} məhsul tapıldı</strong>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="pc-empty-state">
              <Search size={35} />
              <h3>Məhsul tapılmadı</h3>
              <p>
                Seçilmiş filterlərə uyğun məhsul yoxdur və ya
                bu kateqoriyada məhsullar hələ əlavə edilməyib.
              </p>

              <button type="button" onClick={clearFilters}>
                Filterləri təmizlə
              </button>
            </div>
          ) : (
            <section
              className={`pc-products ${
                view === "list" ? "list-view" : ""
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddRFQ={addToRFQ}
                  onCompare={toggleCompare}
                  isCompared={compare.some(
                    (item) => item.id === product.id
                  )}
                />
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
