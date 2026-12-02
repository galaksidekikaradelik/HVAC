
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  FileSpreadsheet,
  Plus,
  Trash2,
  Upload,
  ClipboardList,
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

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    const allowedExtensions = /\.(xlsx|xls|csv)$/i

    if (!allowedExtensions.test(selectedFile.name)) {
      alert('Zəhmət olmasa Excel və ya CSV faylı seçin.')
      e.target.value = ''
      return
    }

    setFile(selectedFile)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const filledItems = items.filter(
      (item) => item.code.trim() || item.description.trim()
    )

    if (filledItems.length === 0 && !file) {
      alert('Ən azı bir məhsul kodu, təsviri və ya fayl əlavə edin.')
      return
    }

    const requestData = {
      items: filledItems.map(({ code, quantity, description }) => ({
        code,
        quantity,
        description,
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
    <section className="home-quick-rfq section">
      <div className="container">
        <div className="home-quick-rfq__wrapper">

          <div className="home-quick-rfq__content">
            <span className="home-quick-rfq__eyebrow">
              <ClipboardList size={16} />
              SÜRƏTLİ SORĞU
            </span>

            <h2>
              Bir sorğu,
              <span> bir neçə məhsul.</span>
            </h2>

            <p>
              Axtardığınız ehtiyat hissələrini bir siyahıda toplayın.
              Hər məhsul üçün ayrıca sorğu göndərməyə ehtiyac yoxdur.
            </p>

            <div className="home-quick-rfq__benefits">
              <div>
                <span className="home-quick-rfq__check">✓</span>
                Bir neçə OEM kodunu eyni sorğuya əlavə edin
              </div>
              <div>
                <span className="home-quick-rfq__check">✓</span>
                Excel və CSV siyahısından istifadə edin
              </div>
              <div>
                <span className="home-quick-rfq__check">✓</span>
                Məhsul miqdarını ayrıca göstərin
              </div>
            </div>
          </div>

          <form className="home-quick-rfq__form" onSubmit={handleSubmit}>
            <div className="home-quick-rfq__form-header">
              <div>
                <span>MƏHSUL SİYAHISI</span>
                <h3>Sorğunu yaradın</h3>
              </div>
              <FileSpreadsheet size={25} />
            </div>

            <div className="home-quick-rfq__items">
              {items.map((item, index) => (
                <div className="home-quick-rfq__item" key={item.id}>
                  <div className="home-quick-rfq__item-heading">
                    <strong>Məhsul {index + 1}</strong>

                    {items.length > 1 && (
                      <button
                        type="button"
                        className="home-quick-rfq__remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Məhsul ${index + 1} sətrini sil`}
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>

                  <div className="home-quick-rfq__fields">
                    <label>
                      OEM / MPN kodu
                      <input
                        type="text"
                        placeholder="Məhsul kodu"
                        value={item.code}
                        onChange={(e) =>
                          updateItem(item.id, 'code', e.target.value)
                        }
                      />
                    </label>

                    <label>
                      Miqdar
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(item.id, 'quantity', e.target.value)
                        }
                      />
                    </label>
                  </div>

                  <label className="home-quick-rfq__description">
                    Məhsul haqqında əlavə məlumat
                    <input
                      type="text"
                      placeholder="Məhsul adı və ya texniki qeyd"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, 'description', e.target.value)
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
              <Plus size={16} />
              Başqa məhsul əlavə et
            </button>

            <div className="home-quick-rfq__upload">
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                hidden
              />

              <button
                type="button"
                className="home-quick-rfq__upload-button"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={19} />
                <span>
                  <strong>
                    {file ? file.name : 'Excel / CSV faylı əlavə edin'}
                  </strong>
                  <small>
                    {file ? 'Fayl seçildi' : 'XLSX, XLS və ya CSV formatı'}
                  </small>
                </span>
                {file && (
                  <span
                    className="home-quick-rfq__clear-file"
                    onClick={(e) => {
                      e.stopPropagation()
                      setFile(null)
                      if (fileInputRef.current) {
                        fileInputRef.current.value = ''
                      }
                    }}
                  >
                    Sil
                  </span>
                )}
              </button>
            </div>

            <button type="submit" className="home-quick-rfq__submit">
              Sorğunu davam etdir
              <ArrowRight size={17} />
            </button>

            <p className="home-quick-rfq__note">
              Sorğunu göndərməzdən əvvəl əlaqə məlumatlarınızı
              əlavə edə biləcəksiniz.
            </p>
          </form>

        </div>
      </div>
    </section>
  )
}
