
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'

import processImage1 from '../../assets/images/process/doc.png'
import processImage2 from '../../assets/images/process/settings.png'
import processImage3 from '../../assets/images/process/price.png'

import '../../style/pages/home-process.css'

const PROCESS_STEPS = [
  {
    number: '01',
    image: processImage1,
    key: 'addParts',
  },
  {
    number: '02',
    image: processImage2,
    key: 'sendRequest',
  },
  {
    number: '03',
    image: processImage3,
    key: 'getQuote',
  },
]

export default function HomeProcess() {
  const { t } = useTranslation()

  return (
    <section
      id="home-process"
      className="home-process"
      aria-labelledby="home-process-title"
    >
      <div className="home-process__shell">
        <div className="home-process__content">
          <span
            className="home-process__accent-line"
            aria-hidden="true"
          />

          <h2 id="home-process-title">
            {t('homeProcess.titleLine1')}
            <br />
            {t('homeProcess.titleLine2')}
          </h2>

          <p className="home-process__intro">
            {t('homeProcess.intro')}
          </p>

          <Link to="/products" className="home-process__cta">
            {t('homeProcess.cta')}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="home-process__journey">
          <svg
            className="home-process__connector"
            viewBox="0 0 1000 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="home-process__connector-line"
              d="M 0 142 C 85 142,105 70,170 110 S 270 185,330 125 S 445 68,500 125 S 615 180,670 115 S 780 72,830 130 S 940 170,1000 110"
            />

            <circle cx="0" cy="142" r="7" />
            <circle cx="500" cy="125" r="7" />
            <circle cx="1000" cy="110" r="7" />
          </svg>

          <div className="home-process__steps">
            {PROCESS_STEPS.map((step) => (
              <article
                className="home-process__step"
                key={step.number}
              >
                <div className="home-process__paper">
                  <div
                    className="home-process__paper-top"
                    aria-hidden="true"
                  />

                  <span className="home-process__number">
                    {step.number}
                  </span>

                  <div className="home-process__illustration">
                    <img
                      src={step.image}
                      alt=""
                      className="home-process__step-image"
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </div>

                  <div className="home-process__step-content">
                    <h3>
                      {t(`homeProcess.steps.${step.key}.title`)}
                    </h3>
                    <p>
                      {t(`homeProcess.steps.${step.key}.description`)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
