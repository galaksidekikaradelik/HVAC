import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import processImage1 from '../../assets/images/process/doc.png'
import processImage2 from '../../assets/images/process/settings.png'
import processImage3 from '../../assets/images/process/price.png'

import '../../style/pages/home-process.css'

const PROCESS_STEPS = [
  {
    number: '01',
    image: processImage1,
    title: 'Hissələri siyahıya əlavə edin',
    description:
      'Kataloqdan hissələri seçin və lazım olan miqdarı qeyd edin.',
  },
  {
    number: '02',
    image: processImage2,
    title: 'Sorğunu göndərin',
    description:
      'RFQ siyahısını yoxlayın və əlaqə məlumatlarınızı daxil edin.',
  },
  {
    number: '03',
    image: processImage3,
    title: 'Qiymət təklifinizi alın',
    description:
      'SpareHVAC qiyməti, mövcudluğu və çatdırılma müddətini yoxlayaraq sizə təklif göndərir.',
  },
]

export default function HomeProcess() {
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
            RFQ
            <br />
            necə işləyir?
          </h2>

          <p className="home-process__intro">
            Kataloqdan ehtiyat hissələrini seçin, sorğunuzu göndərin
            və uyğun qiymət təklifini rahatlıqla əldə edin.
          </p>

          <Link to="/products" className="home-process__cta">
            Kataloqa bax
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
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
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
