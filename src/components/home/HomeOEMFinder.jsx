
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search, Settings2, ShieldCheck } from 'lucide-react'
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

  const [brand, setBrand] = useState('')
  const [equipment, setEquipment] = useState('')
  const [model, setModel] = useState('')
  const [serial, setSerial] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const searchInfo = [
      brand,
      equipment,
      model,
      serial,
    ].filter(Boolean).join(' ')

    if (!searchInfo) return

    navigate(`/contact?oem=${encodeURIComponent(searchInfo)}`)
  }

  return (
    <section className="home-oem section">
      <div className="container">
        <div className="home-oem__wrapper">

          <div className="home-oem__content">
            <span className="home-oem__eyebrow">
              <Settings2 size={15} />
              OEM PARTS FINDER
            </span>

            <h2>
              Lazım olan ehtiyat hissəsini
              <span> daha asan tapın.</span>
            </h2>

            <p className="home-oem__description">
              Avadanlığınızın istehsalçısını və modelini qeyd edin.
              Ehtiyacınız olan OEM hissəsinin müəyyənləşdirilməsində
              sizə kömək edək.
            </p>

            <div className="home-oem__features">
              <div>
                <ShieldCheck size={18} />
                <span>Model üzrə axtarış</span>
              </div>
              <div>
                <ShieldCheck size={18} />
                <span>OEM kodunun yoxlanılması</span>
              </div>
            </div>
          </div>

          <form className="home-oem__form" onSubmit={handleSubmit}>
            <div className="home-oem__form-heading">
              <div>
                <span>AVADANLIQ MƏLUMATLARI</span>
                <h3>Axtarışa başlayın</h3>
              </div>
              <Search size={22} />
            </div>

            <label>
              İstehsalçı
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                <option value="">Brend seçin</option>
                {BRANDS.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              Avadanlıq növü
              <select
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
              >
                <option value="">Avadanlıq növünü seçin</option>
                {EQUIPMENT_TYPES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              Model kodu
              <input
                type="text"
                placeholder="Məs: model kodunu daxil edin"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              />
            </label>

            <label>
              Serial nömrəsi
              <span className="home-oem__optional">İstəyə bağlı</span>
              <input
                type="text"
                placeholder="Serial nömrəsini daxil edin"
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
              />
            </label>

            <button type="submit" disabled={!brand && !equipment && !model && !serial}>
              Məlumatları göndər
              <ArrowRight size={17} />
            </button>

            <p className="home-oem__note">
              Daxil etdiyiniz məlumatlar əsasında texniki dəstək üçün sorğu yaradılır.
            </p>
          </form>

        </div>
      </div>
    </section>
  )
}
