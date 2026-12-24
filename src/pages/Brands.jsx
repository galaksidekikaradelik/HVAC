
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Search, ArrowUpRight } from "lucide-react";

import "../style/pages/brands.css";

const BRANDS = [
  {
    name: "Vaillant",
    initials: "V",
    category: "boilers",
    descriptionKey: "vaillant",
  },
  {
    name: "Bosch",
    initials: "B",
    category: "boilers",
    descriptionKey: "bosch",
  },
  {
    name: "Buderus",
    initials: "BU",
    category: "boilers",
    descriptionKey: "buderus",
  },
  {
    name: "Viessmann",
    initials: "VI",
    category: "boilers",
    descriptionKey: "viessmann",
  },
  {
    name: "Ariston",
    initials: "A",
    category: "boilers",
    descriptionKey: "ariston",
  },
  {
    name: "Baxi",
    initials: "BX",
    category: "boilers",
    descriptionKey: "baxi",
  },
  {
    name: "Immergas",
    initials: "IM",
    category: "boilers",
    descriptionKey: "immergas",
  },
  {
    name: "Ferroli",
    initials: "FE",
    category: "boilers",
    descriptionKey: "ferroli",
  },
  {
    name: "Demirdöküm",
    initials: "DD",
    category: "boilers",
    descriptionKey: "demirdokum",
  },
  {
    name: "E.C.A.",
    initials: "ECA",
    category: "boilers",
    descriptionKey: "eca",
  },
  {
    name: "Daikin",
    initials: "D",
    category: "hvac",
    descriptionKey: "daikin",
  },
  {
    name: "Mitsubishi Electric",
    initials: "ME",
    category: "hvac",
    descriptionKey: "mitsubishiElectric",
  },
  {
    name: "Mitsubishi Heavy Industries",
    initials: "MHI",
    category: "hvac",
    descriptionKey: "mitsubishiHeavy",
  },
  {
    name: "Panasonic",
    initials: "P",
    category: "hvac",
    descriptionKey: "panasonic",
  },
  {
    name: "Toshiba",
    initials: "T",
    category: "hvac",
    descriptionKey: "toshiba",
  },
  {
    name: "Gree",
    initials: "G",
    category: "hvac",
    descriptionKey: "gree",
  },
  {
    name: "Midea",
    initials: "M",
    category: "hvac",
    descriptionKey: "midea",
  },
  {
    name: "Grundfos",
    initials: "GR",
    category: "pumps",
    descriptionKey: "grundfos",
  },
  {
    name: "Wilo",
    initials: "W",
    category: "pumps",
    descriptionKey: "wilo",
  },
  {
    name: "Danfoss",
    initials: "DF",
    category: "automation",
    descriptionKey: "danfoss",
  },
];

const CATEGORIES = [
  "all",
  "boilers",
  "hvac",
  "pumps",
  "automation",
];

export default function Brands() {
  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const translatedBrands = useMemo(() => {
    return BRANDS.map((brand) => ({
      ...brand,
      categoryLabel: t(`brands.categories.${brand.category}`),
      description: t(`brands.descriptions.${brand.descriptionKey}`),
    }));
  }, [t]);

  const filteredBrands = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return translatedBrands.filter((brand) => {
      const matchesCategory =
        activeCategory === "all" ||
        brand.category === activeCategory;

      const matchesSearch =
        !query ||
        brand.name.toLocaleLowerCase().includes(query) ||
        brand.description.toLocaleLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory, translatedBrands]);

  return (
    <main className="brands-page">
      <div className="brands-container">
        <section className="brands-controls">
          <div className="brands-section-heading">
            <div>
              <h2>{t("brands.heading")}</h2>
            </div>
          </div>

          <div className="brands-search">
            <Search size={19} />

            <input
              type="search"
              placeholder={t("brands.searchPlaceholder")}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label={t("brands.searchAria")}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label={t("brands.clearSearch")}
              >
                ×
              </button>
            )}
          </div>

          <div className="brands-categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {t(`brands.categories.${category}`)}
              </button>
            ))}
          </div>
        </section>

        {/* Brand cards */}
        {filteredBrands.length > 0 ? (
          <section className="brands-grid">
            {filteredBrands.map((brand) => (
              <article className="brand-card" key={brand.name}>
                <div className="brand-card-top">
                  <div className="brand-monogram">
                    {brand.initials}
                  </div>

                  <span className="brand-card-category">
                    {brand.categoryLabel}
                  </span>
                </div>

                <div className="brand-card-content">
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                </div>

                <div className="brand-card-footer">
                  <span>{t("brands.brandInfo")}</span>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="brands-empty">
            <Search size={32} />
            <h3>{t("brands.emptyTitle")}</h3>
            <p>{t("brands.emptyDescription")}</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
            >
              {t("brands.showAll")}
            </button>
          </div>
        )}

        {/* Bottom note */}
        <section className="brands-bottom-note">
          <div>
            <h2>{t("brands.bottomTitle")}</h2>
            <p>{t("brands.bottomDescription")}</p>
          </div>

          <Link to="/products">
            {t("brands.viewProducts")}
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </main>
  );
}
