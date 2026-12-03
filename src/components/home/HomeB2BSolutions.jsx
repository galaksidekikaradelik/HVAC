
import { Link } from 'react-router-dom'
import {
  Building2,
  ClipboardList,
  Truck,
  Users,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import '../../style/pages/home-b2b.css'

const SOLUTIONS = [
  {
    icon: ClipboardList,
    number: '01',
    title: 'Toplu məhsul sorğuları',
    description:
      'Bir neçə məhsul və ehtiyat hissəsi üçün vahid RFQ sorğusu yaradın.',
    features: [
      'Çoxsaylı OEM kodları',
      'Excel və CSV siyahıları',
      'Vahid sorğu prosesi',
    ],
  },
  {
    icon: Building2,
    number: '02',
    title: 'Korporativ əməkdaşlıq',
    description:
      'Şirkətinizin HVAC ehtiyacları üçün davamlı təchizat əməkdaşlığı qurun.',
    features: [
      'Fərdi əməkdaşlıq yanaşması',
      'Texniki məhsul dəstəyi',
      'Korporativ sorğular',
    ],
  },
  {
    icon: Truck,
    number: '03',
    title: 'Təchizat koordinasiyası',
    description:
      'Ehtiyac duyduğunuz hissələrin müəyyənləşdirilməsi və təchizat prosesini koordinasiya edin.',
    features: [
      'Məhsul araşdırılması',
      'Alternativlərin qiymətləndirilməsi',
      'Təchizat üzrə əlaqələndirmə',
    ],
  },
]

export default function HomeB2BSolutions() {
  return (
    <section className="home-b2b section">
      <div className="container">
        <div className="home-b2b__wrapper">
          <div className="home-b2b__header">
            <span className="home-b2b__eyebrow">
              <Users size={15} />
              B2B HƏLLƏR
            </span>

            <h2>
              Biznesiniz üçün
              <span> daha çevik təchizat.</span>
            </h2>

            <p>
              Servis şirkətləri, HVAC mütəxəssisləri və korporativ
              müştərilər üçün ehtiyat hissələrinin axtarışından
              təchizat koordinasiyasına qədər dəstək.
            </p>

            <Link to="/contact" className="home-b2b__main-link">
              Korporativ əməkdaşlıq üçün müraciət
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="home-b2b__grid">
            {SOLUTIONS.map((solution) => {
              const Icon = solution.icon

              return (
                <article className="home-b2b__card" key={solution.number}>
                  <div className="home-b2b__card-top">
                    <div className="home-b2b__icon">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    <span>{solution.number}</span>
                  </div>

                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>

                  <ul>
                    {solution.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={14} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    aria-label={`${solution.title} üçün əlaqə`}
                  >
                    Ətraflı məlumat
                    <ArrowRight size={15} />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
