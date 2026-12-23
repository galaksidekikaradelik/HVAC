import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

import logo from "../../assets/images/sparehvac-dark.png";
import "../../style/components/footer.css";

const CATALOG_LINKS = [
  { label: "Bütün kateqoriyalar", path: "/products" },
  { label: "Brendlər", path: "/brands" },
  { label: "Kompressorlar", path: "/products/category/kompressorlar" },
  { label: "Elektron kartlar", path: "/products/category/boards" },
  { label: "Fanlar və motorlar", path: "/products/category/fans-motors" },
];

const SUPPORT_LINKS = [
  { label: "Qiymət sorğusu necə işləyir?", path: "/how-rfq-works" },
  { label: "Toplu qiymət sorğusu", path: "/contact" },
  { label: "Sorğunu izlə", path: "/track-request" },
  { label: "Tez-tez verilən suallar", path: "/faq" },
];

function FooterColumn({ title, children, className = "" }) {
  return (
    <div className={`site-footer__column ${className}`}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__accent" />

      <div className="container">
        <div className="site-footer__main">

          {/* BRAND */}
          <div className="site-footer__brand">
            <Link
              to="/"
              className="site-footer__logo"
              aria-label="SpareHVAC ana səhifə"
            >
              <img
                src={logo}
                alt="SpareHVAC by Aeroclima"
              />
            </Link>

            <p className="site-footer__description">
              Aeroclima-nın HVAC ehtiyat hissələri üzrə
              B2B təchizat platforması.
            </p>

            <Link
              to="/about"
              className="site-footer__about-link"
            >
              Haqqımızda
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* CATALOG */}
          <FooterColumn title="Kataloq">
            <nav aria-label="Kataloq keçidləri">
              {CATALOG_LINKS.map((item) => (
                <Link key={item.label} to={item.path}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </FooterColumn>

          {/* SUPPORT */}
          <FooterColumn title="Sorğu və dəstək">
            <nav aria-label="Sorğu və dəstək keçidləri">
              {SUPPORT_LINKS.map((item) => (
                <Link key={item.label} to={item.path}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </FooterColumn>

          {/* CONTACT */}
          <FooterColumn
            title="Əlaqə"
            className="site-footer__contact"
          >
            <a href="mailto:info@aeroclima.az">
              <Mail size={17} />
              <span>info@aeroclima.az</span>
            </a>

            <p className="site-footer__contact-line">
              <MapPin size={17} />
              <span>Bakı, Azərbaycan</span>
            </p>

            <Link
              to="/contact"
              className="site-footer__action"
            >
              Bizimlə əlaqə
              <ArrowRight size={16} />
            </Link>
          </FooterColumn>

        </div>

        {/* BOTTOM */}
        <div className="site-footer__bottom">
          <span>
            © {currentYear} SpareHVAC by Aeroclima.
            Bütün hüquqlar qorunur.
          </span>

          <nav
            className="site-footer__bottom-links"
            aria-label="Hüquqi məlumatlar"
          >
            <Link to="/privacy-policy">
              Məxfilik siyasəti
            </Link>

            <Link to="/terms">
              İstifadə şərtləri
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
