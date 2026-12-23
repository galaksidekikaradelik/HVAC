
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowUpRight } from "lucide-react";

import "../style/pages/brands.css";

const BRANDS = [
  {
    name: "Vaillant",
    initials: "V",
    category: "Qazan və isitmə",
    description: "Qazanlar, isitmə sistemləri və orijinal ehtiyat hissələri.",
  },
  {
    name: "Bosch",
    initials: "B",
    category: "Qazan və isitmə",
    description: "İsitmə avadanlıqları və texniki komponentlər.",
  },
  {
    name: "Buderus",
    initials: "BU",
    category: "Qazan və isitmə",
    description: "Qazan sistemləri və isitmə avadanlıqları.",
  },
  {
    name: "Viessmann",
    initials: "VI",
    category: "Qazan və isitmə",
    description: "İsitmə və enerji sistemləri üçün komponentlər.",
  },
  {
    name: "Ariston",
    initials: "A",
    category: "Qazan və isitmə",
    description: "İsitmə və isti su sistemləri üçün hissələr.",
  },
  {
    name: "Baxi",
    initials: "BX",
    category: "Qazan və isitmə",
    description: "Qazan və isitmə avadanlıqları üçün ehtiyat hissələri.",
  },
  {
    name: "Immergas",
    initials: "IM",
    category: "Qazan və isitmə",
    description: "Qazan sistemləri və idarəetmə komponentləri.",
  },
  {
    name: "Ferroli",
    initials: "FE",
    category: "Qazan və isitmə",
    description: "İsitmə və su qızdırıcı sistemləri.",
  },
  {
    name: "Demirdöküm",
    initials: "DD",
    category: "Qazan və isitmə",
    description: "Qazanlar və isitmə sistemlərinin komponentləri.",
  },
  {
    name: "E.C.A.",
    initials: "ECA",
    category: "Qazan və isitmə",
    description: "İsitmə, su və idarəetmə avadanlıqları.",
  },
  {
    name: "Daikin",
    initials: "D",
    category: "HVAC və soyutma",
    description: "Kondisioner, VRV və HVAC sistemləri.",
  },
  {
    name: "Mitsubishi Electric",
    initials: "ME",
    category: "HVAC və soyutma",
    description: "Kondisioner və sənaye HVAC texnologiyaları.",
  },
  {
    name: "Mitsubishi Heavy Industries",
    initials: "MHI",
    category: "HVAC və soyutma",
    description: "İqlimləndirmə və soyutma sistemləri.",
  },
  {
    name: "Panasonic",
    initials: "P",
    category: "HVAC və soyutma",
    description: "İqlim texnologiyaları və soyutma avadanlıqları.",
  },
  {
    name: "Toshiba",
    initials: "T",
    category: "HVAC və soyutma",
    description: "Kondisioner və inverter texnologiyaları.",
  },
  {
    name: "Gree",
    initials: "G",
    category: "HVAC və soyutma",
    description: "Kondisioner və kommersiya HVAC sistemləri.",
  },
  {
    name: "Midea",
    initials: "M",
    category: "HVAC və soyutma",
    description: "İqlimləndirmə və məişət HVAC avadanlıqları.",
  },
  {
    name: "Grundfos",
    initials: "GR",
    category: "Nasos və hidronika",
    description: "Su nasosları və hidronik sistemlər.",
  },
  {
    name: "Wilo",
    initials: "W",
    category: "Nasos və hidronika",
    description: "Dövriyyə nasosları və su idarəetmə sistemləri.",
  },
  {
    name: "Danfoss",
    initials: "DF",
    category: "Avtomatika və komponentlər",
    description: "Klapanlar, idarəetmə və soyutma komponentləri.",
  },
];

const CATEGORIES = [
  "Hamısı",
  "Qazan və isitmə",
  "HVAC və soyutma",
  "Nasos və hidronika",
  "Avtomatika və komponentlər",
];

export default function Brands() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Hamısı");

  const filteredBrands = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("az");

    return BRANDS.filter((brand) => {
      const matchesCategory =
        activeCategory === "Hamısı" ||
        brand.category === activeCategory;

      const matchesSearch =
        !query ||
        brand.name.toLocaleLowerCase("az").includes(query) ||
        brand.description.toLocaleLowerCase("az").includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <main className="brands-page">
      <div className="brands-container">
        <section className="brands-controls">
          <div className="brands-section-heading">
            <div>
              <h2>Bütün brendlər</h2>
            </div>

          </div>

          <div className="brands-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Brend axtar..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Brend axtar"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Axtarışı təmizlə"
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
                {category}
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
                    {brand.category}
                  </span>
                </div>

                <div className="brand-card-content">
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                </div>

                <div className="brand-card-footer">
                  <span>Brend məlumatı</span>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="brands-empty">
            <Search size={32} />
            <h3>Brend tapılmadı</h3>
            <p>
              Axtarış sözünü və ya seçilmiş kateqoriyanı dəyişin.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("Hamısı");
              }}
            >
              Bütün brendləri göstər
            </button>
          </div>
        )}

        {/* Bottom note */}
        <section className="brands-bottom-note">
          <div>
            <h2>Axtardığınız brendi tapa bilmədiniz?</h2>
            <p>
              Brend və ya ehtiyat hissəsi üzrə sorğunuzu bizə göndərin.
            </p>
          </div>

          <Link to="/products">
            Məhsullara bax
            <ArrowUpRight size={17} />
          </Link>
        </section>

      </div>
    </main>
  );
}
