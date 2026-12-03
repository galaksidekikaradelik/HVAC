
import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  FileText,
  Settings2,
  Headphones,
  ClipboardCheck,
} from 'lucide-react'

import QuoteRequestModal from '../modals/QuoteRequestModal'
import hvacImage from '../../assets/images/hero/hero-cta.png'

import '../../style/pages/home-cta.css'

const CTA_STEPS = [
  {
    icon: FileText,
    title: 'Şəkil və ya',
    subtitle: 'kod göndərin',
  },
  {
    icon: Settings2,
    title: 'Uyğunluğu',
    subtitle: 'birlikdə yoxlayaq',
  },
  {
    icon: ClipboardCheck,
    title: 'Dəqiq təklif',
    subtitle: 'əldə edin',
  },
]

export default function HomeCTA() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  const openQuoteModal = () => setIsQuoteModalOpen(true)

  const closeQuoteModal = useCallback(() => {
    setIsQuoteModalOpen(false)
  }, [])

  return (
    <>
      <section className="home-cta" aria-labelledby="home-cta-title">
        <div
          className="home-cta__background"
          style={{ backgroundImage: `url(${hvacImage})` }}
          aria-hidden="true"
        />

        <div className="home-cta__overlay" aria-hidden="true" />

        <div className="home-cta__content">
          <div className="home-cta__heading">
            <span className="home-cta__eyebrow">
              <span className="home-cta__eyebrow-line" />
              SİZƏ KÖMƏK EDƏK
            </span>

            <h2 id="home-cta-title">
              Axtardığınız hissəni
              <br />
              birlikdə tapaq.
            </h2>

            <p>
              Kodu bilmirsiniz? Cihazın etiketini və ya ehtiyat
              hissəsinin şəklini göndərin. Uyğun variantı
              müəyyənləşdirməkdə sizə kömək edək.
            </p>

            <div className="home-cta__actions">
              <button
                type="button"
                className="home-cta__button home-cta__button--primary"
                onClick={openQuoteModal}
              >
                Qiymət təklifi al
                <ArrowRight size={18} />
              </button>

              <Link
                to="/contact"
                className="home-cta__button home-cta__button--secondary"
              >
                <Headphones size={19} />
                Mütəxəssislə danış
              </Link>
            </div>
          </div>

          <div className="home-cta__steps" aria-label="Sorğu prosesi">
            {CTA_STEPS.map((step, index) => {
              const Icon = step.icon

              return (
                <div className="home-cta__step" key={index}>
                  <span className="home-cta__step-icon">
                    <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  </span>

                  <p>
                    {step.title}
                    <span>{step.subtitle}</span>
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <QuoteRequestModal
        isOpen={isQuoteModalOpen}
        onClose={closeQuoteModal}
      />
    </>
  )
}
