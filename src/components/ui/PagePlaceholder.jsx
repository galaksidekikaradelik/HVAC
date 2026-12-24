
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function PagePlaceholder({ title, description }) {
  const { t } = useTranslation()

  return (
    <section className="section">
      <div className="container page-placeholder">
        <h1>{title}</h1>

        <p>
          {description || t('pagePlaceholder.description')}
        </p>

        <Link to="/" className="page-placeholder__link">
          <ArrowLeft size={18} />
          {t('pagePlaceholder.backHome')}
        </Link>

      </div>
    </section>
  )
}
