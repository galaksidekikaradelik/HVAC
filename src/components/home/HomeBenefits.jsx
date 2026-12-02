import {
  Search,
  FileText,
  ClipboardList,
  Headset,
} from 'lucide-react'
import '../../style/pages/home-benefits.css'

const BENEFITS = [
  {
    icon: Search,
    title: 'OEM üzrə axtarış',
    description: 'Məhsul kodu ilə tapın',
  },
  {
    icon: FileText,
    title: 'Texniki məlumat',
    description: 'Uyğun sənədlərə baxın',
  },
  {
    icon: ClipboardList,
    title: 'Sürətli RFQ',
    description: 'Çoxlu məhsula sorğu',
  },
  {
    icon: Headset,
    title: 'Peşəkar dəstək',
    description: 'Məhsul seçiminə yardım',
  },
]

export default function HomeBenefits() {
  return (
    <section className="home-benefits" aria-label="SpareHVAC üstünlükləri">
      <div className="container">
        <div className="home-benefits__grid">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div className="home-benefits__item" key={title}>
              <div className="home-benefits__icon">
                <Icon size={21} strokeWidth={1.8} />
              </div>

              <div className="home-benefits__text">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
