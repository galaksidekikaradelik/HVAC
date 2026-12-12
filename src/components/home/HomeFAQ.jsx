
import { useState } from 'react'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import '../../style/pages/home-faq.css'

const faqItems = [
  {
    question: 'Qiymət təklifini necə əldə edə bilərəm?',
    answer:
      'Lazım olan ehtiyat hissələrini sorğu siyahınıza əlavə edib müraciətinizi göndərə bilərsiniz. Komandamız məhsulun mövcudluğu və qiyməti barədə sizinlə əlaqə saxlayacaq.',
  },
  {
    question: 'OEM nömrəsi ilə ehtiyat hissəsi axtara bilərəmmi?',
    answer:
      'Bəli. OEM Parts Finder bölməsindən istehsalçının orijinal ehtiyat hissəsi nömrəsi ilə axtarış edərək lazım olan məhsulu tapa bilərsiniz.',
  },
  {
    question: 'Bizneslər üçün HVAC ehtiyat hissələri təchiz edirsinizmi?',
    answer:
      'Bəli. HVAC quraşdırıcıları, servis şirkətləri, distribütorlar və digər biznes müştəriləri üçün ehtiyat hissələrinin təchizatı və axtarışı xidmətlərini təqdim edirik.',
  },
  {
    question: 'Məhsulun stokda olub-olmadığını necə öyrənə bilərəm?',
    answer:
      'Lazım olan məhsul üçün sorğu göndərin. Komandamız stok vəziyyətini, təchizat imkanlarını və təxmini çatdırılma müddətini dəqiqləşdirəcək.',
  },
  {
    question: 'Saytda olmayan ehtiyat hissələrini də əldə etmək mümkündürmü?',
    answer:
      'Bəli. Ehtiyat hissəsinin nömrəsini və ya texniki tələblərinizi RFQ forması vasitəsilə göndərə bilərsiniz. Komandamız sorğunuzu nəzərdən keçirərək uyğun təchizat imkanlarını araşdıracaq.',
  },
]

export default function HomeFAQ() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="home-faq">
      <div className="container">
        <div className="home-faq__layout">
          <div className="home-faq__intro">
            <span className="home-faq__eyebrow">
              SİZƏ KÖMƏK LAZIMDIR?
            </span>

            <h2>
              Tez-tez verilən
              <span> suallar</span>
            </h2>

            <p>
              HVAC ehtiyat hissələrinin axtarışı, qiymət
              təkliflərinin alınması və SpareHVAC ilə əməkdaşlıq
              haqqında bilməli olduğunuz hər şey.
            </p>

            <Link to="/contact" className="home-faq__contact">
              Bizimlə əlaqə saxlayın
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="home-faq__list">
            {faqItems.map((item, index) => {
              const isOpen = activeIndex === index

              return (
                <div
                  className={`home-faq__item ${
                    isOpen ? 'is-open' : ''
                  }`}
                  key={item.question}
                >
                  <button
                    className="home-faq__question"
                    onClick={() =>
                      setActiveIndex(isOpen ? -1 : index)
                    }
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>

                    <span className="home-faq__icon">
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="home-faq__answer">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
