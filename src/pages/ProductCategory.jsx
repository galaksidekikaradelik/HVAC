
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
    .map(
      (word) =>
        word.charAt(0).toLocaleUpperCase("az") + word.slice(1)
    )
    .join(" ");
}

/* ========================================
   CAPACITY HELPERS
======================================== */

function getCapacityInKW(value, unit = "kW") {
  const number = Number(value);

  if (!Number.isFinite(number)) return null;

  if (unit === "BTU/h") {
    return number / 3412.142;
  }

  if (unit === "TR") {
    return number * 3.51685;
  }

  return number;
}

function getProductCapacityInKW(product) {
  const rawValue =
    product.coolingCapacity ??
    product.coolingPower ??
    product.capacity;

  if (rawValue === undefined || rawValue === null || rawValue === "") {
    return null;
  }

  if (typeof rawValue === "number") {
    return rawValue;
  }

  if (typeof rawValue === "object") {
    const value = Number(rawValue.value);
    const unit = rawValue.unit || "kW";

    return getCapacityInKW(value, unit);
  }

  const match = String(rawValue)
    .replace(",", ".")
    .match(/(\d+(?:\.\d+)?)\s*(kW|BTU\/h|TR)?/i);

  if (!match) return null;

  return getCapacityInKW(
    Number(match[1]),
    match[2] || "kW"
  );
}

/* ========================================
   ELECTRICAL SUPPLY HELPER
======================================== */

function matchesPowerSupply(product, selectedValue) {
  const voltage = normalize(
    product.powerSupply ??
    product.voltage ??
    ""
  );

  const phase = normalize(
    product.phase ??
    product.phaseCount ??
    ""
  );

  const combinedValue = `${voltage} ${phase}`;

  if (selectedValue === "220–240 V / 1 Ph") {
    const correctVoltage =
      voltage.includes("220") ||
      voltage.includes("240");

    const correctPhase =
      phase.includes("1") ||
      phase.includes("single") ||
      combinedValue.includes("1 ph") ||
      combinedValue.includes("1 faz");

    return correctVoltage && correctPhase;
  }

  if (selectedValue === "380–415 V / 3 Ph") {
    const correctVoltage =
      voltage.includes("380") ||
      voltage.includes("400") ||
      voltage.includes("415");

    const correctPhase =
      phase.includes("3") ||
      phase.includes("three") ||
      combinedValue.includes("3 ph") ||
      combinedValue.includes("3 faz");

    return correctVoltage && correctPhase;
  }

  return false;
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

  /* ========================================
     RESET FILTERS WHEN CATEGORY CHANGES
  ======================================== */

  useEffect(() => {
    setSelectedFilters({});
    setSearch("");
  }, [slug, groupSlug, childSlug]);

  /* ========================================
     CLEAR FILTERS
  ======================================== */

  const clearFilters = () => {
    setSelectedFilters({});
    setSearch("");
  };

  /* ========================================
     FILTER CHANGE HANDLER
  ======================================== */

  const toggleFilter = (key, value) => {
    setSelectedFilters((previous) => {
      // Soyutma gücü range filter
      if (key === "capacity") {
        return {
          ...previous,
          [key]: value,
        };
      }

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

  /* ========================================
     CATEGORY PRODUCTS
  ======================================== */

  const categoryProducts = useMemo(() => {
    return Array.isArray(CATALOG_PRODUCTS)
      ? CATALOG_PRODUCTS.filter(
          (product) => product.categorySlug === slug
        )
      : [];
  }, [slug]);

  /* ========================================
   GROUP / CHILD PRODUCTS
======================================== */

const scopedProducts = useMemo(() => {
  let result = [...categoryProducts];

  // Yalnız seçilmiş qrupun məhsullarını göstər
  if (groupSlug) {
    result = result.filter(
      (product) => product.groupSlug === groupSlug
    );
  }

  // Yalnız seçilmiş alt kateqoriyanın məhsullarını göstər
  if (childSlug) {
    result = result.filter(
      (product) => product.subcategorySlug === childSlug
    );
  }

  return result;
}, [categoryProducts, groupSlug, childSlug]);

  /* ========================================
     SEARCH + FILTER + SORT
  ======================================== */

  const filteredProducts = useMemo(() => {
    let result = [...scopedProducts];

    // SEARCH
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

    // FILTERS
    Object.entries(selectedFilters).forEach(([key, values]) => {

      // CAPACITY RANGE FILTER
      if (key === "capacity") {
        if (
          !values ||
          (values.min === "" && values.max === "")
        ) {
          return;
        }

        const min =
          values.min === ""
            ? null
            : getCapacityInKW(values.min, values.unit);

        const max =
          values.max === ""
            ? null
            : getCapacityInKW(values.max, values.unit);

        result = result.filter((product) => {
          const capacity = getProductCapacityInKW(product);

          if (capacity === null) return false;

          if (min !== null && capacity < min) return false;
          if (max !== null && capacity > max) return false;

          return true;
        });

        return;
      }

      if (!Array.isArray(values) || !values.length) {
        return;
      }

      result = result.filter((product) => {

        // AVAILABILITY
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

        // ELECTRICAL SUPPLY
        if (key === "powerSupply") {
          return values.some((value) =>
            matchesPowerSupply(product, value)
          );
        }

        // OTHER FILTERS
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

    // SORT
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

  /* ========================================
     RFQ
  ======================================== */

  const addToRFQ = (product) => {
    setRfq((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous
        : [...previous, product]
    );
  };

  /* ========================================
     COMPARE
  ======================================== */

  const toggleCompare = (product) => {
    setCompare((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous.filter((item) => item.id !== product.id)
        : [...previous, product]
    );
  };

  /* ========================================
     ACTIVE FILTER COUNT
  ======================================== */

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (total, values) => {
      if (Array.isArray(values)) {
        return total + values.length;
      }

      if (values && typeof values === "object") {
        return total + (
          values.min !== "" || values.max !== "" ? 1 : 0
        );
      }

      return total;
    },
    0
  );

  return (
    <div className="pc-page">
      <div className="pc-container">

        {/* BREADCRUMB */}
        <nav className="pc-breadcrumb">
          <Link to="/">
            {t("productCategory.breadcrumb.home")}
          </Link>

          <ChevronRight size={15} />

          <Link to="/products">
            {t("productCategory.breadcrumb.products")}
          </Link>

          <ChevronRight size={15} />

          <span>{pageTitle}</span>
        </nav>

        {/* CATEGORY HEADING */}
        <section className="pc-category-heading">
          <h1>{pageTitle}</h1>
        </section>

        {/* MAIN LAYOUT */}
        <div className="pc-layout">

          {/* FILTERS */}
          <aside className="pc-sidebar">
            <ProductFilters
              category={slug}
              groups={groups}
              filters={selectedFilters}
              onFilterChange={toggleFilter}
              onClearFilters={clearFilters}
            />
          </aside>

          {/* MAIN PRODUCTS */}
          <main className="pc-main">

            {/* TOOLBAR */}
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

            {/* ACTIVE FILTERS */}
            {(activeFilterCount > 0 || activeGroup || activeChild) && (
              <div className="pc-active-filters">
                <span>
                  {t("productCategory.activeFilters")}
                </span>

                {Object.entries(selectedFilters).flatMap(
                  ([key, values]) => {

                    // CAPACITY ACTIVE FILTER
                    if (key === "capacity") {
                      if (
                        !values ||
                        (values.min === "" && values.max === "")
                      ) {
                        return [];
                      }

                      const label = [
                        values.min !== ""
                          ? `Min: ${values.min}`
                          : "",
                        values.max !== ""
                          ? `Max: ${values.max}`
                          : "",
                        values.unit || "kW",
                      ]
                        .filter(Boolean)
                        .join(" ");

                      return [
                        <button
                          type="button"
                          key={key}
                          onClick={() =>
                            toggleFilter(key, {
                              min: "",
                              max: "",
                              unit: values.unit || "kW",
                            })
                          }
                        >
                          {label} ×
                        </button>,
                      ];
                    }

                    if (!Array.isArray(values)) {
                      return [];
                    }

                    return values.map((value) => (
                      <button
                        type="button"
                        key={`${key}-${value}`}
                        onClick={() => toggleFilter(key, value)}
                      >
                        {value} ×
                      </button>
                    ));
                  }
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

            {/* PRODUCTS */}
            {filteredProducts.length === 0 ? (
              <div className="pc-empty-state">
                <Search size={35} />

                <h3>
                  {t("productCategory.empty.title")}
                </h3>

                <p>
                  {t("productCategory.empty.description")}
                </p>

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
