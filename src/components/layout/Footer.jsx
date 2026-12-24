
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
} from 'lucide-react'

import logo from '../../assets/images/sparehvac-dark.png'
import '../../style/components/footer.css'

const CATALOG_LINKS = [
  { key: 'allCategories', path: '/products' },
  { key: 'brands', path: '/brands' },
  { key: 'compressors', path: '/products/category/kompressorlar' },
  { key: 'electronicBoards', path: '/products/category/boards' },
  { key: 'fansMotors', path: '/products/category/fans-motors' },
]

const SUPPORT_LINKS = [
  { key: 'howRfqWorks', path: '/how-rfq-works' },
  { key: 'bulkQuote', path: '/contact' },
  { key: 'trackRequest', path: '/track-request' },
  { key: 'faq', path: '/faq' },
]

function FooterColumn({ title, children, className = '' }) {
  return (
    <div className={`site-footer__column ${className}`}>
      <h3>{title}</h3>
      {children}
    </div>
  )
}

export default function Footer() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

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
              aria-label={t('footer.homeAria')}
            >
              <img
                src={logo}
                alt="SpareHVAC by Aeroclima"
              />
            </Link>

            <p className="site-footer__description">
              {t('footer.description')}
            </p>

            <Link
              to="/about"
              className="site-footer__about-link"
            >
              {t('footer.about')}
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* CATALOG */}
          <FooterColumn title={t('footer.catalog')}>
            <nav aria-label={t('footer.catalogAria')}>
              {CATALOG_LINKS.map((item) => (
                <Link key={item.key} to={item.path}>
                  {t(`footer.catalogLinks.${item.key}`)}
                </Link>
              ))}
            </nav>
          </FooterColumn>

          {/* SUPPORT */}
          <FooterColumn title={t('footer.support')}>
            <nav aria-label={t('footer.supportAria')}>
              {SUPPORT_LINKS.map((item) => (
                <Link key={item.key} to={item.path}>
                  {t(`footer.supportLinks.${item.key}`)}
                </Link>
              ))}
            </nav>
          </FooterColumn>

          {/* CONTACT */}
          <FooterColumn
            title={t('footer.contact')}
            className="site-footer__contact"
          >
            <a href="mailto:info@aeroclima.az">
              <Mail size={17} />
              <span>info@aeroclima.az</span>
            </a>

            <p className="site-footer__contact-line">
              <MapPin size={17} />
              <span>{t('footer.location')}</span>
            </p>

            <Link
              to="/contact"
              className="site-footer__action"
            >
              {t('footer.contactUs')}
              <ArrowRight size={16} />
            </Link>
          </FooterColumn>
        </div>

        {/* BOTTOM */}
        <div className="site-footer__bottom">
          <span>
            © {currentYear} SpareHVAC by Aeroclima.{' '}
            {t('footer.rights')}
          </span>

          <nav
            className="site-footer__bottom-links"
            aria-label={t('footer.legalAria')}
          >
            <Link to="/privacy-policy">
              {t('footer.privacy')}
            </Link>

            <Link to="/terms">
              {t('footer.terms')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
