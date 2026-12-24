
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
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
  const { t } = useTranslation()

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
          <h1>{t('oemCrossReference.title')}</h1>

          <p>{t('oemCrossReference.description')}</p>
        </div>

        <form
          className="oem-cross__form"
          onSubmit={handleSubmit}
        >
          <div className="oem-cross__form-title">
            <span className="oem-cross__icon">
              <Search size={21} />
            </span>

            <h2>{t('oemCrossReference.formTitle')}</h2>
          </div>

          <div className="oem-cross__field">
            <label htmlFor="oem-part-number">
              {t('oemCrossReference.partNumberLabel')}
            </label>

            <input
              id="oem-part-number"
              type="text"
              value={partNumber}
              onChange={(event) => setPartNumber(event.target.value)}
              placeholder={t('oemCrossReference.partNumberPlaceholder')}
              required
            />
          </div>

          <div className="oem-cross__field">
            <label htmlFor="oem-manufacturer">
              {t('oemCrossReference.manufacturerLabel')}
              <span>{t('oemCrossReference.optional')}</span>
            </label>

            <div className="oem-cross__select-wrap">
              <select
                id="oem-manufacturer"
                value={manufacturer}
                onChange={(event) => setManufacturer(event.target.value)}
              >
                <option value="">
                  {t('oemCrossReference.allManufacturers')}
                </option>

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
            {t('oemCrossReference.submit')}
            <ArrowRight size={17} />
          </button>

          <p className="oem-cross__note">
            {t('oemCrossReference.note')}
          </p>
        </form>
      </div>
    </section>
  )
}
