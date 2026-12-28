
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard,
  ShoppingBag,
  UserRound,
  Heart,
  FileText,
  MapPin,
  Settings,
  LogOut,
  Package,
  Clock3,
  CheckCircle2,
  Truck,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
  X,
  Save,
  Building2,
  Mail,
  Phone,
  Lock,
  Bell,
  Globe,
  ClipboardList,
} from 'lucide-react'

import '../style/pages/account.css'

const STORAGE_KEYS = {
  user: 'sparehvac_user',
  session: 'sparehvac_session',
  addresses: 'sparehvac_addresses',
  favorites: 'sparehvac_favorites',
  quotes: 'sparehvac_quotes',
  orders: 'sparehvac_orders',
}

const demoOrders = [
  {
    id: 'SH-2026-001',
    date: '2026-12-18',
    status: 'preparing',
    total: 245.5,
    currency: 'AZN',
    items: 3,
    products: ['Compressor', 'Fan Motor', 'Temperature Sensor'],
  },
  {
    id: 'SH-2026-002',
    date: '2026-12-21',
    status: 'pending',
    total: 86,
    currency: 'AZN',
    items: 2,
    products: ['Thermostat', 'Filter'],
  },
  {
    id: 'SH-2026-003',
    date: '2026-12-10',
    status: 'completed',
    total: 132,
    currency: 'AZN',
    items: 1,
    products: ['Refrigeration Compressor'],
  },
]

const defaultAddresses = [
  {
    id: 1,
    title: 'Əsas ünvan',
    fullName: '',
    phone: '',
    city: 'Bakı',
    address: '',
    isDefault: true,
  },
]

const menuItems = [
  { id: 'overview', label: 'Ümumi baxış', icon: LayoutDashboard },
  { id: 'orders', label: 'Sifarişlərim', icon: ShoppingBag },
  { id: 'personal', label: 'Şəxsi məlumatlar', icon: UserRound },
  { id: 'favorites', label: 'Seçilmiş məhsullar', icon: Heart },
  { id: 'quotes', label: 'Qiymət təkliflərim', icon: FileText },
  { id: 'addresses', label: 'Ünvanlarım', icon: MapPin },
  { id: 'settings', label: 'Parametrlər', icon: Settings },
]

const statusLabels = {
  pending: 'Gözləmədə',
  confirmed: 'Təsdiqləndi',
  preparing: 'Hazırlanır',
  shipped: 'Göndərildi',
  completed: 'Tamamlandı',
  cancelled: 'Ləğv edildi',
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function formatPrice(value, currency = 'AZN') {
  return new Intl.NumberFormat('az-AZ', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(value)
}

export default function Account() {
  const {i18n } = useTranslation()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('overview')
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [addresses, setAddresses] = useState([])
  const [favorites, setFavorites] = useState([])
  const [quotes, setQuotes] = useState([])
  const [editingPersonal, setEditingPersonal] = useState(false)
  const [addressModal, setAddressModal] = useState(false)
  const [editingAddressId, setEditingAddressId] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [addressForm, setAddressForm] = useState({
    title: '',
    fullName: '',
    phone: '',
    city: '',
    address: '',
    isDefault: false,
  })

  useEffect(() => {
    const session = readStorage(STORAGE_KEYS.session, null)

    if (!session) {
      navigate('/', { replace: true })
      return
    }

    const storedUser = readStorage(STORAGE_KEYS.user, null)

    setUser({
      fullName: storedUser?.fullName || session.fullName || 'Müştəri',
      companyName: storedUser?.companyName || '',
      email: storedUser?.email || session.email || '',
      phone: storedUser?.phone || '',
    })

    setOrders(readStorage(STORAGE_KEYS.orders, demoOrders))
    setAddresses(readStorage(STORAGE_KEYS.addresses, defaultAddresses))
    setFavorites(readStorage(STORAGE_KEYS.favorites, []))
    setQuotes(readStorage(STORAGE_KEYS.quotes, []))
  }, [navigate])

  const updateUser = (field, value) => {
    setUser((prev) => {
      const updated = { ...prev, [field]: value }
      saveStorage(STORAGE_KEYS.user, updated)
      return updated
    })
    setFeedback('Məlumatlar yadda saxlanıldı.')
  }

 

  const persistAddresses = (next) => {
    setAddresses(next)
    saveStorage(STORAGE_KEYS.addresses, next)
  }

  const persistFavorites = (next) => {
    setFavorites(next)
    saveStorage(STORAGE_KEYS.favorites, next)
  }

 

  const openNewAddress = () => {
    setEditingAddressId(null)
    setAddressForm({
      title: '',
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      city: '',
      address: '',
      isDefault: addresses.length === 0,
    })
    setAddressModal(true)
  }

  const openEditAddress = (address) => {
    setEditingAddressId(address.id)
    setAddressForm({ ...address })
    setAddressModal(true)
  }

  const saveAddress = (event) => {
    event.preventDefault()

    if (!addressForm.title.trim() || !addressForm.address.trim()) return

    let next = editingAddressId
      ? addresses.map((item) =>
          item.id === editingAddressId
            ? { ...addressForm, id: editingAddressId }
            : item
        )
      : [...addresses, { ...addressForm, id: Date.now() }]

    if (addressForm.isDefault) {
      next = next.map((item) => ({
        ...item,
        isDefault: item.id === (editingAddressId || next[next.length - 1].id),
      }))
    }

    persistAddresses(next)
    setAddressModal(false)
    setFeedback('Ünvan yadda saxlanıldı.')
  }

  const deleteAddress = (id) => {
    const next = addresses.filter((item) => item.id !== id)
    persistAddresses(next)
  }

  const setDefaultAddress = (id) => {
    const next = addresses.map((item) => ({
      ...item,
      isDefault: item.id === id,
    }))
    persistAddresses(next)
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.session)
    navigate('/', { replace: true })
    window.location.reload()
  }

  const changeLanguage = (language) => {
    i18n.changeLanguage(language)
    localStorage.setItem('language', language)
  }

  const statusIcon = (status) => {
    if (status === 'completed') return <CheckCircle2 size={17} />
    if (status === 'shipped') return <Truck size={17} />
    if (status === 'preparing') return <Package size={17} />
    return <Clock3 size={17} />
  }

  const renderOverview = () => (
    <>
      <div className="account-welcome">
        <div>
          <span className="account-eyebrow">SPAREHVAC / CUSTOMER AREA</span>
          <h2>
            Xoş gəlmisiniz, {user?.fullName?.split(' ')[0] || 'Müştəri'}!
          </h2>
          <p>Sifarişlərinizi və hesab məlumatlarınızı buradan idarə edin.</p>
        </div>
        <div className="account-welcome-icon">
          <LayoutDashboard size={34} />
        </div>
      </div>

      <div className="account-stat-grid">
        <div className="account-stat-card">
          <span className="account-stat-icon green"><ShoppingBag /></span>
          <span className="account-stat-label">Ümumi sifarişlər</span>
          <strong>{orders.length}</strong>
          <small>Bütün sifarişləriniz</small>
        </div>

        <div className="account-stat-card">
          <span className="account-stat-icon orange"><Clock3 /></span>
          <span className="account-stat-label">Aktiv sifarişlər</span>
          <strong>
            {orders.filter((order) =>
              ['pending', 'confirmed', 'preparing', 'shipped'].includes(order.status)
            ).length}
          </strong>
          <small>Hazırda davam edən</small>
        </div>

        <div className="account-stat-card">
          <span className="account-stat-icon blue"><Heart /></span>
          <span className="account-stat-label">Seçilmiş məhsullar</span>
          <strong>{favorites.length}</strong>
          <small>Saxladığınız məhsullar</small>
        </div>

        <div className="account-stat-card">
          <span className="account-stat-icon purple"><FileText /></span>
          <span className="account-stat-label">Qiymət sorğuları</span>
          <strong>{quotes.length}</strong>
          <small>Göndərilmiş sorğular</small>
        </div>
      </div>

      <section className="account-panel">
        <div className="account-panel-heading">
          <div>
            <span className="account-section-kicker">SON FƏALİYYƏT</span>
            <h3>Son sifarişlər</h3>
          </div>
          <button
            className="account-text-button"
            onClick={() => setActiveTab('orders')}
          >
            Hamısına bax <ChevronRight size={16} />
          </button>
        </div>

        {orders.length ? (
          <div className="account-table-wrap">
            <table className="account-table">
              <thead>
                <tr>
                  <th>Sifariş №</th>
                  <th>Tarix</th>
                  <th>Məhsul sayı</th>
                  <th>Məbləğ</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 3).map((order) => (
                  <tr key={order.id}>
                    <td className="account-order-id">{order.id}</td>
                    <td>{order.date}</td>
                    <td>{order.items}</td>
                    <td>{formatPrice(order.total, order.currency)}</td>
                    <td>
                      <span className={`account-status status-${order.status}`}>
                        {statusIcon(order.status)}
                        {statusLabels[order.status] || order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState text="Hələ sifarişiniz yoxdur." />
        )}
      </section>
    </>
  )

  const renderOrders = () => (
    <section className="account-panel">
      <PanelHeading
        kicker="SİFARİŞ TARİXÇƏSİ"
        title="Sifarişlərim"
        description="Bütün sifarişlərinizin vəziyyətini buradan izləyə bilərsiniz."
      />

      {orders.length ? (
        <div className="account-order-list">
          {orders.map((order) => (
            <article className="account-order-card" key={order.id}>
              <div className="account-order-top">
                <div>
                  <span className="account-order-id">{order.id}</span>
                  <p>{order.date}</p>
                </div>
                <span className={`account-status status-${order.status}`}>
                  {statusIcon(order.status)}
                  {statusLabels[order.status] || order.status}
                </span>
              </div>

              <div className="account-order-products">
                {(order.products || []).map((product) => (
                  <span key={product}>{product}</span>
                ))}
              </div>

              <div className="account-order-bottom">
                <span>{order.items} məhsul</span>
                <strong>{formatPrice(order.total, order.currency)}</strong>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState text="Hələ sifarişiniz yoxdur." />
      )}
    </section>
  )

  const renderPersonal = () => (
    <section className="account-panel">
      <div className="account-panel-heading">
        <PanelHeading
          kicker="HESAB MƏLUMATLARI"
          title="Şəxsi məlumatlar"
          description="Şəxsi və şirkət məlumatlarınızı yeniləyin."
        />
        <button
          className="account-outline-button"
          onClick={() => setEditingPersonal((prev) => !prev)}
        >
          {editingPersonal ? <X size={16} /> : <Pencil size={16} />}
          {editingPersonal ? 'Ləğv et' : 'Redaktə et'}
        </button>
      </div>

      {user && (
        <div className="account-personal-grid">
          <ProfileField
            icon={<UserRound />}
            label="Ad və soyad"
            value={user.fullName}
            editing={editingPersonal}
            onChange={(value) => updateUser('fullName', value)}
          />
          <ProfileField
            icon={<Building2 />}
            label="Şirkət adı"
            value={user.companyName}
            editing={editingPersonal}
            onChange={(value) => updateUser('companyName', value)}
          />
          <ProfileField
            icon={<Mail />}
            label="E-poçt"
            value={user.email}
            editing={editingPersonal}
            onChange={(value) => updateUser('email', value)}
            type="email"
          />
          <ProfileField
            icon={<Phone />}
            label="Telefon"
            value={user.phone}
            editing={editingPersonal}
            onChange={(value) => updateUser('phone', value)}
          />
        </div>
      )}

      {feedback && <p className="account-feedback">{feedback}</p>}
    </section>
  )

  const renderFavorites = () => (
    <section className="account-panel">
      <PanelHeading
        kicker="SAXLANILMIŞ MƏHSULLAR"
        title="Seçilmiş məhsullar"
        description="Sonra baxmaq istədiyiniz məhsullar burada görünəcək."
      />

      {favorites.length ? (
        <div className="account-favorites-grid">
          {favorites.map((item, index) => (
            <article className="account-favorite-card" key={item.id || index}>
              <div className="account-favorite-image">
                {item.image ? (
                  <img src={item.image} alt={item.name || 'Məhsul'} />
                ) : (
                  <Package size={36} />
                )}
              </div>
              <div className="account-favorite-info">
                <h4>{item.name || 'Məhsul'}</h4>
                <p>{item.category || 'Ehtiyat hissəsi'}</p>
                {item.price && <strong>{item.price}</strong>}
              </div>
              <button
                className="account-icon-button danger"
                aria-label="Seçilmişlərdən sil"
                onClick={() =>
                  persistFavorites(
                    favorites.filter((favorite) => favorite.id !== item.id)
                  )
                }
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState text="Hələ seçilmiş məhsulunuz yoxdur." />
      )}
    </section>
  )

  const renderQuotes = () => (
    <section className="account-panel">
      <PanelHeading
        kicker="RFQ / REQUEST FOR QUOTATION"
        title="Qiymət təkliflərim"
        description="Göndərdiyiniz qiymət təklifi sorğularının siyahısı."
      />

      {quotes.length ? (
        <div className="account-quote-list">
          {quotes.map((quote, index) => (
            <article className="account-quote-card" key={quote.id || index}>
              <div className="account-quote-icon"><ClipboardList /></div>
              <div className="account-quote-info">
                <strong>{quote.id || `RFQ-${index + 1}`}</strong>
                <p>{quote.date || 'Tarix qeyd edilməyib'}</p>
                <span>{quote.message || quote.productName || 'Qiymət təklifi sorğusu'}</span>
              </div>
              <span className="account-status status-pending">
                <Clock3 size={16} /> {quote.status || 'Gözləmədə'}
              </span>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState text="Hələ qiymət təklifi sorğunuz yoxdur." />
      )}
    </section>
  )

  const renderAddresses = () => (
    <section className="account-panel">
      <div className="account-panel-heading">
        <PanelHeading
          kicker="ÇATDIRILMA MƏLUMATLARI"
          title="Ünvanlarım"
          description="Çatdırılma ünvanlarınızı əlavə edin və idarə edin."
        />
        <button className="account-primary-button" onClick={openNewAddress}>
          <Plus size={17} /> Yeni ünvan
        </button>
      </div>

      {addresses.length ? (
        <div className="account-address-grid">
          {addresses.map((address) => (
            <article className="account-address-card" key={address.id}>
              <div className="account-address-top">
                <span className="account-address-icon"><MapPin /></span>
                {address.isDefault && <span className="account-default-label">Əsas ünvan</span>}
              </div>
              <h4>{address.title}</h4>
              <p>{address.fullName}</p>
              <p>{address.phone}</p>
              <p>{address.city}</p>
              <p className="account-address-text">{address.address}</p>
              <div className="account-address-actions">
                {!address.isDefault && (
                  <button onClick={() => setDefaultAddress(address.id)}>
                    Əsas et
                  </button>
                )}
                <button onClick={() => openEditAddress(address)}>
                  <Pencil size={15} /> Redaktə
                </button>
                <button
                  className="is-danger"
                  onClick={() => deleteAddress(address.id)}
                >
                  <Trash2 size={15} /> Sil
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState text="Hələ ünvan əlavə etməmisiniz." />
      )}
    </section>
  )

  const renderSettings = () => (
    <section className="account-panel">
      <PanelHeading
        kicker="HESABIN İDARƏ EDİLMƏSİ"
        title="Parametrlər"
        description="Dil və bildiriş seçimlərinizi idarə edin."
      />

      <div className="account-settings-list">
        <div className="account-setting-row">
          <span className="account-setting-icon"><Globe /></span>
          <div className="account-setting-copy">
            <strong>Dil seçimi</strong>
            <p>Saytın dilini dəyişin.</p>
          </div>
          <select
            value={i18n.language?.slice(0, 2) || 'az'}
            onChange={(event) => changeLanguage(event.target.value)}
          >
            <option value="az">Azərbaycan dili</option>
            <option value="en">English</option>
            <option value="ru">Русский</option>
          </select>
        </div>

        <div className="account-setting-row">
          <span className="account-setting-icon"><Bell /></span>
          <div className="account-setting-copy">
            <strong>E-poçt bildirişləri</strong>
            <p>Sifariş və sorğu yenilikləri barədə bildirişlər.</p>
          </div>
          <label className="account-switch">
            <input
              type="checkbox"
              defaultChecked
              onChange={(event) =>
                localStorage.setItem(
                  'sparehvac_email_notifications',
                  String(event.target.checked)
                )
              }
            />
            <span />
          </label>
        </div>

        <div className="account-setting-row">
          <span className="account-setting-icon"><Lock /></span>
          <div className="account-setting-copy">
            <strong>Şifrə</strong>
            <p>Şifrə dəyişmə funksiyası backend qoşulduqda aktiv ediləcək.</p>
          </div>
          <span className="account-coming-soon">Tezliklə</span>
        </div>
      </div>
    </section>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'orders': return renderOrders()
      case 'personal': return renderPersonal()
      case 'favorites': return renderFavorites()
      case 'quotes': return renderQuotes()
      case 'addresses': return renderAddresses()
      case 'settings': return renderSettings()
      default: return renderOverview()
    }
  }

  if (!user) return null

  return (
    <main className="account-page">
      <div className="account-container">
        <div className="account-breadcrumb">
          <button onClick={() => navigate('/')}>Ana səhifə</button>
          <ChevronRight size={15} />
          <span>Hesabım</span>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-user-card">
              <div className="account-avatar">
                {user.fullName?.charAt(0)?.toUpperCase() || 'M'}
              </div>
              <div className="account-user-info">
                <strong>{user.fullName}</strong>
                <span>{user.email}</span>
              </div>
            </div>

            <nav className="account-nav">
              <span className="account-nav-label">HESABIM</span>
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    className={`account-nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(item.id)
                      setFeedback('')
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    <ChevronRight size={15} className="account-nav-arrow" />
                  </button>
                )
              })}
            </nav>

            <button className="account-logout" onClick={logout}>
              <LogOut size={18} />
              Çıxış et
            </button>
          </aside>

          <div className="account-content">
            {renderContent()}
          </div>
        </div>
      </div>

      {addressModal && (
        <div className="account-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setAddressModal(false)
        }}>
          <form className="account-address-modal" onSubmit={saveAddress}>
            <div className="account-modal-heading">
              <div>
                <span className="account-section-kicker">ÇATDIRILMA</span>
                <h3>{editingAddressId ? 'Ünvanı redaktə et' : 'Yeni ünvan əlavə et'}</h3>
              </div>
              <button type="button" onClick={() => setAddressModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="account-form-grid">
              <label>
                Ünvanın adı *
                <input
                  required
                  value={addressForm.title}
                  onChange={(event) => setAddressForm({ ...addressForm, title: event.target.value })}
                  placeholder="Məsələn: Ev, Ofis"
                />
              </label>
              <label>
                Ad və soyad
                <input
                  value={addressForm.fullName}
                  onChange={(event) => setAddressForm({ ...addressForm, fullName: event.target.value })}
                />
              </label>
              <label>
                Telefon
                <input
                  value={addressForm.phone}
                  onChange={(event) => setAddressForm({ ...addressForm, phone: event.target.value })}
                  placeholder="+994"
                />
              </label>
              <label>
                Şəhər
                <input
                  value={addressForm.city}
                  onChange={(event) => setAddressForm({ ...addressForm, city: event.target.value })}
                />
              </label>
              <label className="full">
                Tam ünvan *
                <textarea
                  required
                  rows="3"
                  value={addressForm.address}
                  onChange={(event) => setAddressForm({ ...addressForm, address: event.target.value })}
                />
              </label>
            </div>

            <label className="account-default-checkbox">
              <input
                type="checkbox"
                checked={addressForm.isDefault}
                onChange={(event) => setAddressForm({ ...addressForm, isDefault: event.target.checked })}
              />
              Əsas çatdırılma ünvanı et
            </label>

            <div className="account-modal-actions">
              <button type="button" className="account-cancel-button" onClick={() => setAddressModal(false)}>
                Ləğv et
              </button>
              <button type="submit" className="account-primary-button">
                <Save size={16} /> Yadda saxla
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

function PanelHeading({ kicker, title, description }) {
  return (
    <div className="account-panel-title">
      <span className="account-section-kicker">{kicker}</span>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  )
}

function EmptyState({ text }) {
  return (
    <div className="account-empty">
      <span><Package size={28} /></span>
      <p>{text}</p>
    </div>
  )
}

function ProfileField({ icon, label, value, editing, onChange, type = 'text' }) {
  return (
    <label className="account-profile-field">
      <span className="account-profile-label">{icon}{label}</span>
      {editing ? (
        <input
          type={type}
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <strong>{value || '—'}</strong>
      )}
    </label>
  )
}
