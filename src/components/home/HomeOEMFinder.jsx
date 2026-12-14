
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Search,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'
import '../../style/pages/home-oem-finder.css'

const BRANDS = [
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

const EQUIPMENT_TYPES = [
  'Kondisioner',
  'VRF / VRV sistemi',
  'Çiller',
  'İstilik nasosu',
  'Soyuducu sistem',
  'Havalandırma sistemi',
  'Qazan',
  'Digər',
]

export default function HomeOEMFinder() {
  const navigate = useNavigate()

  const [searchType, setSearchType] = useState('model')
  const [brand, setBrand] = useState('')
  const [equipment, setEquipment] = useState('')
  const [model, setModel] = useState('')
  const [partNumber, setPartNumber] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const searchInfo =
      searchType === 'model'
        ? [brand, equipment, model].filter(Boolean).join(' ')
        : partNumber.trim()

    if (!searchInfo) return

    navigate(`/contact?oem=${encodeURIComponent(searchInfo)}`)
  }

  return (
    <section className="home-oem"  id="oem-finder">
      <div className="container">
        <div className="home-oem__wrapper">
          <div className="home-oem__content">
            

            <h2>
              Lazım olan ehtiyat hissəsini
              <span> daha asan tapın.</span>
            </h2>

            <p className="home-oem__description">
              Avadanlığınızın modelini və ya OEM kodunu daxil edin.
              Doğru ehtiyat hissəsini müəyyənləşdirməkdə sizə
              dəstək olaq.
            </p>

            <div className="home-oem__features">
              <div>
                <CheckCircle2 size={18} />
                <span>Model üzrə axtarış</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>OEM kodunun yoxlanılması</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Texniki dəstək</span>
              </div>
            </div>

            <div className="home-oem__trust">
              <ShieldCheck size={20} />
              <span>
                Dəqiq identifikasiya üçün texniki dəstək
              </span>
            </div>
          </div>

          <form className="home-oem__form" onSubmit={handleSubmit}>
            <div className="home-oem__form-heading">
              <div>
                
                <h3>Avadanlığınızı müəyyən edin</h3>
                <p>Uyğun ehtiyat hissəsini tapmağa başlayın.</p>
              </div>

              <div className="home-oem__heading-icon">
                <Search size={22} />
              </div>
            </div>

            <div className="home-oem__tabs">
              <button
                type="button"
                className={searchType === 'model' ? 'is-active' : ''}
                onClick={() => setSearchType('model')}
              >
                <span className="home-oem__radio" />
                Model üzrə axtarış
              </button>

              <button
                type="button"
                className={searchType === 'part' ? 'is-active' : ''}
                onClick={() => setSearchType('part')}
              >
                <span className="home-oem__radio" />
                OEM kodu ilə axtarış
              </button>
            </div>

            {searchType === 'model' ? (
              <>
                <label className="home-oem__field">
                  <span>Avadanlıq istehsalçısı</span>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    required
                  >
                    <option value="">İstehsalçı seçin</option>
                    {BRANDS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="home-oem__field">
                  <span>Avadanlıq növü</span>
                  <select
                    value={equipment}
                    onChange={(e) => setEquipment(e.target.value)}
                    required
                  >
                    <option value="">Avadanlıq növünü seçin</option>
                    {EQUIPMENT_TYPES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="home-oem__field">
                  <span>Model kodu</span>
                  <input
                    type="text"
                    placeholder="Model nömrəsini daxil edin"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    required
                  />
                </label>
              </>
            ) : (
              <label className="home-oem__field home-oem__part-field">
                <span>OEM ehtiyat hissəsi kodu</span>
                <input
                  type="text"
                  placeholder="OEM kodunu daxil edin"
                  value={partNumber}
                  onChange={(e) => setPartNumber(e.target.value)}
                  required
                />
              </label>
            )}

            <button className="home-oem__submit" type="submit">
              <span>
                {searchType === 'model'
                  ? 'Avadanlıq hissələrini tap'
                  : 'OEM kodunu yoxla'}
              </span>
              <ArrowRight size={19} />
            </button>

            
          </form>
        </div>
      </div>
    </section>
  )
}
