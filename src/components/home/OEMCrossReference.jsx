
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ChevronDown, ArrowRight } from 'lucide-react'
import '../../style/pages/oem-cross-reference.css'

const MANUFACTURERS = [
  'Daikin',
  'Midea',
  'Gree',
  'Mitsubishi Electric',
  'Carrier',
  'Trane',
  'LG',
  'Samsung',
  'Danfoss',
  'Copeland',
  'Systemair',
]

export default function OEMCrossReference() {
  const navigate = useNavigate()

  const [partNumber, setPartNumber] = useState('')
  const [manufacturer, setManufacturer] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!partNumber.trim()) return

    const params = new URLSearchParams({
      oem: partNumber.trim(),
    })

    if (manufacturer) {
      params.set('manufacturer', manufacturer)
    }

    navigate(`/contact?${params.toString()}`)
  }

  return (
    <section className="oem-cross section" id="oem-cross-reference">
      <div className="container">
        <div className="oem-cross__intro">
          

          <h1>OEM Cross Reference</h1>

          <p>
            Əvəzləyici ehtiyat hissələrinin kodlarını tapın,
            uyğunluqları yoxlayın və SpareHVAC-dan qiymət
            təklifi əldə edin.
          </p>
        </div>

        <form
          className="oem-cross__form"
          onSubmit={handleSubmit}
        >
          <div className="oem-cross__form-title">
            <span className="oem-cross__icon">
              <Search size={21} />
            </span>

            <h2>Hissə kodlarını axtarın</h2>
          </div>

          <div className="oem-cross__field">
            <label htmlFor="oem-part-number">
              OEM / İstehsalçı hissə kodu
            </label>

            <input
              id="oem-part-number"
              type="text"
              value={partNumber}
              onChange={(event) => setPartNumber(event.target.value)}
              placeholder="Məs: DEMO-001"
              required
            />
          </div>

          <div className="oem-cross__field">
            <label htmlFor="oem-manufacturer">
              İstehsalçı
              <span>İstəyə bağlı</span>
            </label>

            <div className="oem-cross__select-wrap">
              <select
                id="oem-manufacturer"
                value={manufacturer}
                onChange={(event) => setManufacturer(event.target.value)}
              >
                <option value="">Bütün istehsalçılar</option>

                {MANUFACTURERS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>

              <ChevronDown size={18} />
            </div>
          </div>

          <button
            className="oem-cross__submit"
            type="submit"
            disabled={!partNumber.trim()}
          >
            <Search size={19} />
            Cross Reference axtar
            <ArrowRight size={17} />
          </button>

          <p className="oem-cross__note">
            İstehsalçı məlumdursa, onu seçmək axtarışın
            dəqiqliyini artırmağa kömək edir.
          </p>
        </form>
      </div>
    </section>
  )
}
