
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
    title: 'Uyğun hissəni tap',
    description:
      'Cihazın brendi və modelinə görə uyğun ehtiyat hissələrini axtarın.',
    target: 'oem-finder',
  },
  {
    icon: FileText,
    title: 'OEM koduna görə analoq axtarışı',
    description:
      'Orijinal hissənin OEM kodunu daxil edin və digər brendlərin əvəzedici hissə kodlarını tapın.',
    target: 'oem-cross-reference',
  },
  {
    icon: ClipboardList,
    title: 'Hissələrin müqayisəsi',
    description:
      'Ehtiyat hissələrinin texniki göstəricilərini yan-yana müqayisə edin.',
    target: 'part-comparison',
  },
  {
    icon: Headset,
    title: 'Toplu qiymət sorğusu',
    description:
      'Hissə siyahısını yükləyin və ya hissələri əl ilə əlavə edib hamısı üçün bir qiymət təklifi istəyin.',
    target: 'bulk-quote',
  },
]

export default function HomeBenefits() {
  const handleNavigate = (target) => {
    const section = document.getElementById(target)

    if (!section) {
      console.warn(`Section tapılmadı: #${target}`)
      return
    }

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      className="home-benefits"
      aria-label="SpareHVAC üstünlükləri"
    >
      <div className="container">
        <div className="home-benefits__grid">
          {BENEFITS.map(({ icon: Icon, title, description, target }) => (
            <button
              className="home-benefits__item"
              key={title}
              type="button"
              onClick={() => handleNavigate(target)}
              aria-label={`${title} bölməsinə keç`}
            >
              <div className="home-benefits__icon">
                <Icon size={21} strokeWidth={1.8} />
              </div>

              <div className="home-benefits__text">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
