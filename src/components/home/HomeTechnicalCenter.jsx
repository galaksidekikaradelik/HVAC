
import { Link } from 'react-router-dom'
import {
  FileText,
  BookOpen,
  CircuitBoard,
  AlertTriangle,
  ArrowRight,
  Search,
} from 'lucide-react'
import '../../style/pages/home-technical-center.css'

const RESOURCES = [
  {
    icon: FileText,
    title: 'Texniki sənədlər',
    description: 'Məhsulların texniki xüsusiyyətləri və sənədləri.',
    type: 'documents',
  },
  {
    icon: CircuitBoard,
    title: 'OEM sxemləri',
    description: 'Avadanlıqların elektrik və ehtiyat hissə sxemləri.',
    type: 'diagrams',
  },
  {
    icon: AlertTriangle,
    title: 'Xəta kodları',
    description: 'Avadanlıqlarda rast gəlinən xəta kodları haqqında məlumat.',
    type: 'error-codes',
  },
  {
    icon: BookOpen,
    title: 'İstifadə təlimatları',
    description: 'Quraşdırma, istifadə və texniki xidmət təlimatları.',
    type: 'manuals',
  },
]

export default function HomeTechnicalCenter() {
  return (
    <section className="home-technical section">
      <div className="container">
        <div className="home-technical__header">
          <div>
            <span className="home-technical__eyebrow">
              TEXNİKİ BİLİK MƏRKƏZİ
            </span>

            <h2>Texniki məlumat, bir addım yaxınlıqda.</h2>

            <p>
              HVAC avadanlıqlarının seçimi, istismarı və texniki
              xidməti üçün lazım olan məlumatları bir məkanda toplayın.
            </p>
          </div>

          <Link
            to="/technical-center"
            className="home-technical__all"
          >
            Bilik mərkəzinə keçid
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-technical__grid">
          {RESOURCES.map((resource) => {
            const Icon = resource.icon

            return (
              <Link
                to={`/technical-center?type=${resource.type}`}
                className="home-technical__card"
                key={resource.type}
              >
                <div className="home-technical__icon">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <h3>{resource.title}</h3>
                <p>{resource.description}</p>

                <span className="home-technical__link">
                  Ətraflı
                  <ArrowRight size={15} />
                </span>
              </Link>
            )
          })}
        </div>

        <div className="home-technical__bottom">
          <div className="home-technical__bottom-icon">
            <Search size={21} />
          </div>

          <div>
            <h3>Axtardığınız texniki məlumatı tapa bilmirsiniz?</h3>
            <p>Mütəxəssis dəstəyi üçün bizimlə əlaqə saxlayın.</p>
          </div>

          <Link to="/contact">
            Əlaqə saxlayın
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
