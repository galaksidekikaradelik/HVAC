
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import processImage1 from '../../assets/images/process/doc.png'
import processImage2 from '../../assets/images/process/settings.png'
import processImage3 from '../../assets/images/process/price.png'
import processImage4 from '../../assets/images/process/box.png'

import '../../style/pages/home-process.css'

const PROCESS_STEPS = [
  {
    number: '01',
    image: processImage1,
    title: 'Məlumatı göndərin',
    description:
      'OEM kodunu, cihaz modelini, şəkil və tələb olunan məlumatları paylaşın.',
  },
  {
    number: '02',
    image: processImage2,
    title: 'Texniki yoxlama',
    description:
      'Məhsul kodu, texniki uyğunluq və mümkün alternativlər araşdırılır.',
  },
  {
    number: '03',
    image: processImage3,
    title: 'Təklifi alın',
    description:
      'Məhsul üzrə qiymət və mövcud təchizat məlumatı təqdim edilir.',
  },
  {
    number: '04',
    image: processImage4,
    title: 'Təchizat mərhələsi',
    description:
      'Razılaşdırılmış sifarişin hazırlanması və çatdırılması koordinasiya olunur.',
  },
]

export default function HomeProcess() {
  return (
    <section className="home-process" aria-labelledby="home-process-title">
      <div className="home-process__shell">
        <div className="home-process__content">
          <span className="home-process__eyebrow">
            SADƏ RFQ PROSESİ
          </span>

          <span className="home-process__accent-line" aria-hidden="true" />

          <h2 id="home-process-title">
            Sorğudan
            <br />
            təchizata qədər
          </h2>

          <p className="home-process__intro">
            Ehtiyacınız olan HVAC ehtiyat hissəsinin müəyyənləşdirilməsi,
            texniki araşdırılması və təklif prosesini daha rahat edin.
          </p>

          <Link to="/contact" className="home-process__cta">
            Sorğu göndərin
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
            <circle cx="330" cy="125" r="7" />
            <circle cx="670" cy="115" r="7" />
            <circle cx="1000" cy="110" r="7" />
          </svg>

          <div className="home-process__steps">
            {PROCESS_STEPS.map((step) => (
              <article className="home-process__step" key={step.number}>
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
