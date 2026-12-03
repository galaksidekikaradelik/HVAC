
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  FileSpreadsheet,
  Plus,
  Trash2,
  Upload,
  ClipboardList,
  CheckCircle2,
} from 'lucide-react'
import '../../style/pages/home-quick-rfq.css'

const createItem = () => ({
  id: `${Date.now()}-${Math.random()}`,
  code: '',
  quantity: '1',
  description: '',
})

export default function HomeQuickRFQ() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [items, setItems] = useState([createItem()])
  const [file, setFile] = useState(null)

  const updateItem = (id, field, value) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    )
  }

  const addItem = () => {
    setItems((current) => [...current, createItem()])
  }

  const removeItem = (id) => {
    setItems((current) => {
      if (current.length === 1) return current
      return current.filter((item) => item.id !== id)
    })
  }

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    const allowedExtensions = /\.(xlsx|xls|csv)$/i

    if (!allowedExtensions.test(selectedFile.name)) {
      window.alert('Excel və ya CSV formatında fayl seçin.')
      event.target.value = ''
      return
    }

    setFile(selectedFile)
  }

  const clearFile = () => {
    setFile(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const filledItems = items.filter(
      (item) => item.code.trim() || item.description.trim()
    )

    if (filledItems.length === 0 && !file) {
      window.alert('Ən azı bir məhsul məlumatı və ya fayl əlavə edin.')
      return
    }

    const requestData = {
      items: filledItems.map(({ code, quantity, description }) => ({
        code: code.trim(),
        quantity: Math.max(1, Number(quantity) || 1),
        description: description.trim(),
      })),
      fileName: file?.name || '',
    }

    navigate('/contact', {
      state: {
        rfq: requestData,
      },
    })
  }

  return (
    <section
      className="home-quick-rfq section"
      aria-labelledby="home-quick-rfq-title"
    >
      <div className="container">
        <div className="home-quick-rfq__wrapper">

          <div className="home-quick-rfq__content">
            <span className="home-quick-rfq__eyebrow">
              <ClipboardList size={15} />
              ÇOXMƏHSULLU RFQ
            </span>

            <h2 id="home-quick-rfq-title">
              Bir neçə məhsulu
              <span> bir sorğuda toplayın.</span>
            </h2>

            <p>
              OEM kodlarını, məhsul təsvirlərini və miqdarları
              bir siyahıda qeyd edin. Qiymət təklifi üçün
              məlumatları birlikdə göndərməyə hazırlaşın.
            </p>

            <div className="home-quick-rfq__benefits">
              <div>
                <CheckCircle2 size={17} />
                Bir sorğuda bir neçə ehtiyat hissəsi
              </div>

              <div>
                <CheckCircle2 size={17} />
                Excel və CSV siyahısı seçimi
              </div>

              <div>
                <CheckCircle2 size={17} />
                Hər məhsul üçün ayrıca miqdar
              </div>
            </div>

            <div className="home-quick-rfq__mini-note">
              <FileSpreadsheet size={18} />
              <span>
                Böyük məhsul siyahıları üçün fayl formatından istifadə edin.
              </span>
            </div>
          </div>

          <form
            className="home-quick-rfq__form"
            onSubmit={handleSubmit}
          >
            <div className="home-quick-rfq__form-header">
              <div>
                <span>RFQ REQUEST</span>
                <h3>Məhsul siyahısı</h3>
              </div>

              <div className="home-quick-rfq__form-icon">
                <FileSpreadsheet size={20} />
              </div>
            </div>

            <div className="home-quick-rfq__items">
              {items.map((item, index) => (
                <div
                  className="home-quick-rfq__item"
                  key={item.id}
                >
                  <div className="home-quick-rfq__item-heading">
                    <span className="home-quick-rfq__item-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <strong>Məhsul {index + 1}</strong>

                    {items.length > 1 && (
                      <button
                        type="button"
                        className="home-quick-rfq__remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Məhsul ${index + 1} sətrini sil`}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>

                  <div className="home-quick-rfq__fields">
                    <label>
                      OEM / MPN kodu
                      <input
                        type="text"
                        value={item.code}
                        placeholder="Part number"
                        onChange={(event) =>
                          updateItem(item.id, 'code', event.target.value)
                        }
                      />
                    </label>

                    <label>
                      Miqdar
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(item.id, 'quantity', event.target.value)
                        }
                      />
                    </label>
                  </div>

                  <label className="home-quick-rfq__description">
                    Məhsul təsviri
                    <input
                      type="text"
                      value={item.description}
                      placeholder="Adı, model və ya əlavə qeyd"
                      onChange={(event) =>
                        updateItem(item.id, 'description', event.target.value)
                      }
                    />
                  </label>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="home-quick-rfq__add"
              onClick={addItem}
            >
              <Plus size={15} />
              Başqa məhsul əlavə et
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              hidden
            />

            <div className="home-quick-rfq__upload-area">
              <button
                type="button"
                className={`home-quick-rfq__upload ${
                  file ? 'home-quick-rfq__upload--selected' : ''
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <span className="home-quick-rfq__upload-icon">
                  {file ? (
                    <CheckCircle2 size={19} />
                  ) : (
                    <Upload size={19} />
                  )}
                </span>

                <span className="home-quick-rfq__upload-copy">
                  <strong>
                    {file ? file.name : 'Məhsul siyahısını yükləyin'}
                  </strong>
                  <small>
                    {file
                      ? 'Fayl seçilib'
                      : 'Excel və ya CSV • Fayl seçmək üçün klikləyin'}
                  </small>
                </span>
              </button>

              {file && (
                <button
                  type="button"
                  className="home-quick-rfq__clear-file"
                  onClick={clearFile}
                >
                  Faylı sil
                </button>
              )}
            </div>

            <button
              type="submit"
              className="home-quick-rfq__submit"
            >
              RFQ sorğusunu davam etdir
              <ArrowRight size={16} />
            </button>

            <p className="home-quick-rfq__note">
              Əlaqə məlumatlarını növbəti mərhələdə əlavə edə bilərsiniz.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
