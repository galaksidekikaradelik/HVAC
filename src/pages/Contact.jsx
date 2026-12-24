
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Phone, Mail, MapPin, ArrowRight, Wrench } from 'lucide-react'
import CtaBanner from '../components/ui/CtaBanner'
import '../style/pages/contact.css'

const contactInfo = [
  {
    icon: Phone,
    value: '+994 50 201 83 93',
    labelKey: 'phone',
    href: 'tel:+994502018393',
  },
  {
    icon: Mail,
    value: 'info@aeroclima.az',
    labelKey: 'email',
    href: 'mailto:info@aeroclima.az',
  },
  {
    icon: MapPin,
    value: 'Bakı, Azərbaycan',
    labelKey: 'address',
  },
]

const requestTypes = [
  'rfq',
  'technical',
  'compatibility',
  'other',
]

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  type: '',
  message: '',
}

export default function Contact() {
  const { t } = useTranslation()

  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await new Promise((resolve) => setTimeout(resolve, 600))

      setForm(initialForm)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="contact-page">
      <div className="contact-container">

        {/* HERO */}
        <section className="contact-hero">
          <div className="contact-hero-content">
            <h1>
              {t('contact.heroTitle')}{' '}
              <span>{t('contact.heroTitleHighlight')}</span>
            </h1>

            <p>{t('contact.heroDescription')}</p>
          </div>
        </section>

        <div className="contact-stack">

          {/* CONTACT GRID */}
          <div className="contact-grid">

            {/* CONTACT INFO */}
            <aside className="contact-card">
              <h2>{t('contact.infoTitle')}</h2>

              <ul className="contact-info">
                {contactInfo.map(({ icon: Icon, value, labelKey, href }) => (
                  <li key={labelKey}>
                    <span className="contact-icon-circle">
                      <Icon size={22} />
                    </span>

                    <div>
                      {href ? (
                        <a href={href}>
                          <strong>{value}</strong>
                        </a>
                      ) : (
                        <strong>{value}</strong>
                      )}

                      <small>{t(`contact.infoLabels.${labelKey}`)}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>

            {/* FORM */}
            <section className="contact-card" id="sorgu-formu">
              <h2>{t('contact.formTitle')}</h2>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label htmlFor="name">
                    {t('contact.fields.name')} <span>*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="company">
                    {t('contact.fields.company')} <span>*</span>
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="email">
                    {t('contact.fields.email')} <span>*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="phone">
                    {t('contact.fields.phone')} <span>*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field contact-field--full">
                  <label htmlFor="type">
                    {t('contact.fields.type')} <span>*</span>
                  </label>

                  <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      {t('contact.selectPlaceholder')}
                    </option>

                    {requestTypes.map((type) => (
                      <option key={type} value={type}>
                        {t(`contact.requestTypes.${type}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contact-field contact-field--full">
                  <label htmlFor="message">
                    {t('contact.fields.message')} <span>*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    placeholder={t('contact.messagePlaceholder')}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  className="contact-submit"
                  type="submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending'
                    ? t('contact.sending')
                    : t('contact.submit')}

                  <ArrowRight size={18} />
                </button>

                {status === 'success' && (
                  <p
                    className="contact-status contact-status--ok"
                    role="status"
                  >
                    {t('contact.successMessage')}
                  </p>
                )}

                {status === 'error' && (
                  <p
                    className="contact-status contact-status--err"
                    role="alert"
                  >
                    {t('contact.errorMessage')}
                  </p>
                )}
              </form>
            </section>
          </div>

          {/* MAP */}
          <section className="contact-map">
            <div className="contact-map__text">
              <p>{t('contact.mapTitle')}</p>
              <strong>{t('contact.mapAddress')}</strong>
            </div>

            <iframe
              title={t('contact.mapIframeTitle')}
              src="https://www.google.com/maps?q=Baku,+Azerbaijan&z=11&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>

          {/* CTA */}
          <CtaBanner
            icon={Wrench}
            title={t('contact.cta.title')}
            text={t('contact.cta.text')}
            label={t('contact.cta.label')}
            to="#sorgu-formu"
          />

        </div>
      </div>
    </main>
  )
}
