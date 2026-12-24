
import { useMemo, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams, Link } from "react-router-dom";

import "../style/pages/product-category.css";
import "../style/components/product-card.css";

import {
  Search,
  ChevronRight,
  Grid2X2,
  List,
} from "lucide-react";

import {
  getCategoryGroups,
  getCategoryGroup,
  getCategoryChild,
} from "../data/categoryTrees";

import { CATALOG_PRODUCTS } from "../data/catalogProducts";
import ProductFilters from "../components/product/ProductFilters";
import ProductCard from "../components/product/ProductCard";

const MAIN_CATEGORIES = [
  { slug: "kompressorlar", key: "compressors" },
  { slug: "soyuducu-kontur-komponentleri", key: "refrigeration" },
  { slug: "elektron-kartlar-elektrik-hisseleri", key: "electronics" },
  { slug: "fanlar-ve-muherrikler", key: "fans" },
  { slug: "sensorlar-ve-avtomatika", key: "sensors" },
  { slug: "istilik-mubadile-aparatlari", key: "heatExchangers" },
  { slug: "filtrler-ve-hava-komponentleri", key: "filters" },
  { slug: "nasoslar-ve-hidronika", key: "pumps" },
  { slug: "qazan-ve-isitma-ehtiyat-hisseleri", key: "boilers" },
  { slug: "kondensat-ve-drenaj-sistemleri", key: "drainage" },
  { slug: "korpus-ve-konstruktiv-oem-hisseler", key: "housings" },
  { slug: "servis-ve-olcu-avadanliqlari", key: "serviceEquipment" },
];

function normalize(value = "") {
  return String(value)
    .toLocaleLowerCase("az")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function formatCategoryTitle(slug = "") {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase("az") + word.slice(1))
    .join(" ");
}

export default function ProductCategory() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { slug, "*": wildcard } = useParams();

  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [, setRfq] = useState([]);
  const [compare, setCompare] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState({});

  const pathParts = (wildcard || "").split("/").filter(Boolean);

  const groupSlug = pathParts[0] || "";
  const childSlug = pathParts[1] || "";

  const groups = getCategoryGroups(slug) || [];
  const activeGroup = getCategoryGroup(slug, groupSlug);

  const activeChild = childSlug
    ? getCategoryChild(slug, groupSlug, childSlug)
    : null;

  const mainCategory = MAIN_CATEGORIES.find(
    (item) => item.slug === slug
  );

  const categoryTitle = mainCategory
    ? t(`productCategory.categories.${mainCategory.key}`, {
        defaultValue: formatCategoryTitle(slug),
      })
    : formatCategoryTitle(slug);

  const pageTitle = activeChild
    ? t(`productCategory.tree.${slug}.${groupSlug}.${childSlug}`, {
        defaultValue: activeChild.title,
      })
    : activeGroup
      ? t(`productCategory.tree.${slug}.${groupSlug}`, {
          defaultValue: activeGroup.title,
        })
      : categoryTitle;

  const translatedGroupTitle = activeGroup
    ? t(`productCategory.tree.${slug}.${groupSlug}`, {
        defaultValue: activeGroup.title,
      })
    : "";

  const translatedChildTitle = activeChild
    ? t(`productCategory.tree.${slug}.${groupSlug}.${childSlug}`, {
        defaultValue: activeChild.title,
      })
    : "";

  useEffect(() => {
    setSelectedFilters({});
    setSearch("");
  }, [slug, groupSlug, childSlug]);

  const clearFilters = () => {
    setSelectedFilters({});
    setSearch("");
  };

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
    return Array.isArray(CATALOG_PRODUCTS)
      ? CATALOG_PRODUCTS.filter(
          (product) => product.categorySlug === slug
        )
      : [];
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
            product.mpn,
            product.description,
            product.compressorType,
            product.refrigerant,
            product.productType,
          ]
            .filter(Boolean)
            .join(" ")
        ).includes(query)
      );
    }

    Object.entries(selectedFilters).forEach(([key, values]) => {
      if (!values?.length) return;

      result = result.filter((product) => {
        if (key === "availability") {
          const availability =
            product.stock === true ||
            product.availability === "in_stock"
              ? "Stokda"
              : product.availability || "Sifarişlə";

          return values.some((value) =>
            normalize(availability).includes(normalize(value))
          );
        }

        const productValue = product[key] ?? "";

        const normalizedProductValue = Array.isArray(productValue)
          ? productValue.map(normalize)
          : [normalize(productValue)];

        return values.some((value) =>
          normalizedProductValue.some((item) =>
            item.includes(normalize(value))
          )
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

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (total, values) =>
      total + (Array.isArray(values) ? values.length : 0),
    0
  );

  return (
    <div className="pc-page">
      <div className="pc-container">

        {/* Breadcrumb */}
        <nav className="pc-breadcrumb">
          <Link to="/">{t("productCategory.breadcrumb.home")}</Link>
          <ChevronRight size={15} />

          <Link to="/products">
            {t("productCategory.breadcrumb.products")}
          </Link>
          <ChevronRight size={15} />

          <span>{pageTitle}</span>
        </nav>

        {/* Category heading */}
        <section className="pc-category-heading">
          <h1>{pageTitle}</h1>
        </section>

        {/* Main layout */}
        <div className="pc-layout">

          {/* Filters */}
          <aside className="pc-sidebar">
            <ProductFilters
              category={slug}
              groups={groups}
              filters={selectedFilters}
              onFilterChange={toggleFilter}
              onClearFilters={clearFilters}
            />
          </aside>

          {/* Main products */}
          <main className="pc-main">

            {/* Toolbar */}
            <div className="pc-toolbar">
              <div className="pc-results-count">
                <strong>
                  {t("productCategory.resultsCount", {
                    count: filteredProducts.length,
                  })}
                </strong>
              </div>

              <div className="pc-toolbar-actions">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label={t("productCategory.sortAria")}
                >
                  <option value="default">
                    {t("productCategory.sort.recommended")}
                  </option>

                  <option value="name">
                    {t("productCategory.sort.name")}
                  </option>
                </select>

                <button
                  type="button"
                  className={view === "grid" ? "active" : ""}
                  onClick={() => setView("grid")}
                  aria-label={t("productCategory.viewGrid")}
                >
                  <Grid2X2 size={19} />
                </button>

                <button
                  type="button"
                  className={view === "list" ? "active" : ""}
                  onClick={() => setView("list")}
                  aria-label={t("productCategory.viewList")}
                >
                  <List size={19} />
                </button>
              </div>
            </div>

            {/* Active filters */}
            {(activeFilterCount > 0 || activeGroup || activeChild) && (
              <div className="pc-active-filters">
                <span>{t("productCategory.activeFilters")}</span>

                {Object.entries(selectedFilters).flatMap(
                  ([key, values]) =>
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
                    onClick={() =>
                      navigate(`/products/category/${slug}`)
                    }
                  >
                    {translatedGroupTitle} ×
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
                    {translatedChildTitle} ×
                  </button>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  {t("productCategory.clearAll")}
                </button>
              </div>
            )}

            {/* Products */}
            {filteredProducts.length === 0 ? (
              <div className="pc-empty-state">
                <Search size={35} />

                <h3>{t("productCategory.empty.title")}</h3>

                <p>{t("productCategory.empty.description")}</p>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  {t("productCategory.empty.clearFilters")}
                </button>
              </div>
            ) : (
              <section
                className={`pc-products ${
                  view === "grid" ? "grid-view" : "list-view"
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
    </div>
  );
}
