
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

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
  'airConditioner',
  'vrf',
  'chiller',
  'heatPump',
  'refrigeration',
  'ventilation',
  'boiler',
  'other',
]

export default function HomeOEMFinder() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [searchType, setSearchType] = useState('model')
  const [brand, setBrand] = useState('')
  const [equipment, setEquipment] = useState('')
  const [model, setModel] = useState('')
  const [partNumber, setPartNumber] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const equipmentLabel = equipment
      ? t(`homeOEMFinder.equipmentTypes.${equipment}`)
      : ''

    const searchInfo =
      searchType === 'model'
        ? [brand, equipmentLabel, model].filter(Boolean).join(' ')
        : partNumber.trim()

    if (!searchInfo) return

    navigate(`/contact?oem=${encodeURIComponent(searchInfo)}`)
  }

  return (
    <section className="home-oem" id="oem-finder">
      <div className="container">
        <div className="home-oem__wrapper">
          <div className="home-oem__content">
            <h2>
              {t('homeOEMFinder.title')}
              <span> {t('homeOEMFinder.titleHighlight')}</span>
            </h2>

            <p className="home-oem__description">
              {t('homeOEMFinder.description')}
            </p>

            <div className="home-oem__features">
              <div>
                <CheckCircle2 size={18} />
                <span>{t('homeOEMFinder.features.modelSearch')}</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>{t('homeOEMFinder.features.oemCheck')}</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>{t('homeOEMFinder.features.technicalSupport')}</span>
              </div>
            </div>

            <div className="home-oem__trust">
              <ShieldCheck size={20} />
              <span>{t('homeOEMFinder.trustText')}</span>
            </div>
          </div>

          <form
            className="home-oem__form"
            onSubmit={handleSubmit}
          >
            <div className="home-oem__form-heading">
              <div>
                <h3>{t('homeOEMFinder.formTitle')}</h3>
                <p>{t('homeOEMFinder.formDescription')}</p>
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
                {t('homeOEMFinder.tabs.model')}
              </button>

              <button
                type="button"
                className={searchType === 'part' ? 'is-active' : ''}
                onClick={() => setSearchType('part')}
              >
                <span className="home-oem__radio" />
                {t('homeOEMFinder.tabs.part')}
              </button>
            </div>

            {searchType === 'model' ? (
              <>
                <label className="home-oem__field">
                  <span>{t('homeOEMFinder.brandLabel')}</span>

                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    required
                  >
                    <option value="">
                      {t('homeOEMFinder.brandPlaceholder')}
                    </option>

                    {BRANDS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="home-oem__field">
                  <span>{t('homeOEMFinder.equipmentLabel')}</span>

                  <select
                    value={equipment}
                    onChange={(e) => setEquipment(e.target.value)}
                    required
                  >
                    <option value="">
                      {t('homeOEMFinder.equipmentPlaceholder')}
                    </option>

                    {EQUIPMENT_TYPES.map((key) => (
                      <option key={key} value={key}>
                        {t(`homeOEMFinder.equipmentTypes.${key}`)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="home-oem__field">
                  <span>{t('homeOEMFinder.modelLabel')}</span>

                  <input
                    type="text"
                    placeholder={t('homeOEMFinder.modelPlaceholder')}
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    required
                  />
                </label>
              </>
            ) : (
              <label className="home-oem__field home-oem__part-field">
                <span>{t('homeOEMFinder.partNumberLabel')}</span>

                <input
                  type="text"
                  placeholder={t('homeOEMFinder.partNumberPlaceholder')}
                  value={partNumber}
                  onChange={(e) => setPartNumber(e.target.value)}
                  required
                />
              </label>
            )}

            <button className="home-oem__submit" type="submit">
              <span>
                {searchType === 'model'
                  ? t('homeOEMFinder.submitModel')
                  : t('homeOEMFinder.submitPart')}
              </span>

              <ArrowRight size={19} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
