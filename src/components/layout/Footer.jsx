import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
} from 'lucide-react'

import logo from '../../assets/images/sparehvac-dark.png'

const CATALOG_LINKS = [
  { label: 'Bütün kateqoriyalar', path: '/products' },
  { label: 'Brendlər', path: '/brands' },
  { label: 'Kompressorlar', path: '/products/category/compressors' },
  { label: 'Elektron kartlar', path: '/products/category/boards' },
  { label: 'Fanlar və motorlar', path: '/products/category/fans-motors' },
]

const SUPPORT_LINKS = [
  { label: 'Qiymət sorğusu necə işləyir?', path: '/how-rfq-works' },
  { label: 'Toplu qiymət sorğusu', path: '/contact' },
  { label: 'Sorğunu izlə', path: '/track-request' },
  { label: 'Tez-tez verilən suallar', path: '/faq' },
]

export default function Footer() {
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
              <img src={logo} alt="SpareHVAC by Aeroclima" />
            </Link>

            <p className="site-footer__description">
              Aeroclima-nın HVAC ehtiyat hissələri üzrə
              B2B təchizat platforması.
            </p>

            <Link to="/about" className="site-footer__about-link">
              Haqqımızda
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* CATALOG */}
          <div className="site-footer__column">
            <h3>Kataloq</h3>

            <nav aria-label="Kataloq keçidləri">
              {CATALOG_LINKS.map((item) => (
                <Link key={item.label} to={item.path}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* SUPPORT */}
          <div className="site-footer__column">
            <h3>Sorğu və dəstək</h3>

            <nav aria-label="Sorğu və dəstək keçidləri">
              {SUPPORT_LINKS.map((item) => (
                <Link key={item.label} to={item.path}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div className="site-footer__column site-footer__contact">
            <h3>Əlaqə</h3>

            <a href="mailto:info@aeroclima.az">
              <Mail size={17} />
              info@aeroclima.az
            </a>

            <p className="site-footer__contact-line">
              <MapPin size={17} />
              Bakı, Azərbaycan
            </p>

            <Link to="/contact" className="site-footer__action">
              Bizimlə əlaqə
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} SpareHVAC by Aeroclima.
            Bütün hüquqlar qorunur.
          </span>

          <div className="site-footer__bottom-links">
            <Link to="/privacy-policy">Məxfilik siyasəti</Link>
            <Link to="/terms">İstifadə şərtləri</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}