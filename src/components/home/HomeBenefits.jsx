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
    description: 'Cihazın brendi və modelinə görə uyğun ehtiyat hissələrini axtarın.',
  },
  {
    icon: FileText,
    title: 'OEM koduna görə analoq axtarışı',
    description: 'Orijinal hissənin OEM kodunu daxil edin və digər brendlərin əvəzedici hissə kodlarını tapın.',
  },
  {
    icon: ClipboardList,
    title: 'Hissələrin müqayisəsi',
    description: 'Ehtiyat hissələrinin texniki göstəricilərini yan-yana müqayisə edin.',
  },
  {
    icon: Headset,
    title: 'Toplu qiymət sorğusu',
    description: 'Hissə siyahısını yükləyin və ya hissələri əl ilə əlavə edib hamısı üçün bir qiymət təklifi istəyin.',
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
