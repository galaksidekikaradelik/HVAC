import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  GitCompareArrows,
  ArrowRight,
} from 'lucide-react'

import '../../style/pages/home-parts-comparison.css'

export default function HomePartsComparison() {
  return (
    <section className="home-comparison"  id="part-comparison">
      <div className="container">
        <Link
          to="/parts-comparison"
          className="home-comparison__card"
        >
          <div className="home-comparison__top">
            <div className="home-comparison__icon">
              <GitCompareArrows size={27} strokeWidth={1.8} />
            </div>

            <span className="home-comparison__arrow">
              <ArrowUpRight size={21} />
            </span>
          </div>

          <div className="home-comparison__content">
            <span className="home-comparison__eyebrow">
              SMART PARTS SELECTION
            </span>

            <h3>
              Parts <span>Comparison</span>
            </h3>

            <p>
              HVAC ehtiyat hissələrinin texniki göstəricilərini
              yan-yana müqayisə edin, fərqləri müəyyənləşdirin
              və ehtiyacınıza uyğun seçim edin.
            </p>
          </div>

          <div className="home-comparison__bottom">
            <span>
              Hissələri müqayisə et
              <ArrowRight size={17} />
            </span>

            <div className="home-comparison__mini">
              <span />
              <span />
              <span />
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}