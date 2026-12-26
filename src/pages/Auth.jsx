
import { useEffect, useState } from 'react'
import {
  X,
  Eye,
  EyeOff,
  Mail,
  Lock,
  UserRound,
  Building2,
  Phone,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Snowflake,
} from 'lucide-react'

import '../style/pages/Auth.css'
import logo from '../assets/images/logo.webp'

export default function Auth({ isOpen, onClose }) {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    countryCode: 'AZ',
  })

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const isRegister = mode === 'register'
  const isForgot = mode === 'forgot'

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setError('')
    setMessage('')
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  const handleClose = () => {
    onClose?.()
    setMode('login')
    setError('')
    setMessage('')
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  useEffect(() => {
    if (!isOpen) return

    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setError('')
    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (isRegister) {
      if (!formData.fullName.trim()) {
        setError('Ad və soyad daxil edilməlidir.')
        return
      }

      const phoneDigits = formData.phone.replace(/\D/g, '')

      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        setError('Telefon nömrəsi 7–15 rəqəm arasında olmalıdır.')
        return
      }

      if (formData.password.length < 8) {
        setError('Şifrə minimum 8 simvoldan ibarət olmalıdır.')
        return
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Şifrələr uyğun gəlmir.')
        return
      }

      const registerPayload = {
        fullName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
        countryCode: 'AZ',
      }

      console.log('Register payload:', registerPayload)

      setMessage(
        'Məlumatlar yoxlanıldı. Hesab yaratmaq üçün backend bağlantısı gözlənilir.'
      )

      return
    }

    if (isForgot) {
      setMessage(
        'Şifrə bərpa sorğusu üçün backend bağlantısı gözlənilir.'
      )
      return
    }

    if (formData.password.length < 8) {
      setError('Minimum 8 simvolluq şifrə daxil edin.')
      return
    }

    const loginPayload = {
      email: formData.email.trim(),
      password: formData.password,
    }

    console.log('Login payload:', loginPayload)

    setMessage(
      'Giriş məlumatları yoxlanıldı. Backend bağlantısı gözlənilir.'
    )
  }

  if (!isOpen) return null

  return (
    <div
      className="auth-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <section
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <button
          type="button"
          className="auth-modal-close"
          onClick={handleClose}
          aria-label="Bağla"
        >
          <X size={21} />
        </button>

        {/* BRAND */}
       <div className="auth-modal-brand">
        <img
          src={logo}
          alt="SpareHVAC"
          className="auth-modal-logo-image"
        />
      </div>

        {/* HEADING */}
        <div
          className="auth-modal-heading auth-content-transition"
          key={mode}
        >
          <span className="auth-modal-eyebrow">
            {isRegister
              ? 'JOIN SPAREHVAC'
              : isForgot
                ? 'ACCOUNT RECOVERY'
                : 'WELCOME BACK'}
          </span>

          <h2 id="auth-modal-title">
            {isRegister
              ? 'Create your account'
              : isForgot
                ? 'Forgot password?'
                : 'Sign in to your account'}
          </h2>

          <p>
            {isRegister
              ? 'Create your account and discover quality HVAC solutions.'
              : isForgot
                ? 'Enter your email address to recover your account.'
                : 'Access your SpareHVAC account and manage your experience.'}
          </p>
        </div>

        {/* FORM */}
        <form
          key={`form-${mode}`}
          className="auth-modal-form auth-content-transition"
          onSubmit={handleSubmit}
        >

          {isRegister && (
            <>
              <div className="auth-modal-field">
                <label htmlFor="auth-fullName">Full name *</label>

                <div className="auth-modal-input">
                  <UserRound size={18} />

                  <input
                    id="auth-fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth-modal-field">
                <label htmlFor="auth-companyName">
                  Company name
                  <span className="auth-modal-optional"> (Optional)</span>
                </label>

                <div className="auth-modal-input">
                  <Building2 size={18} />

                  <input
                    id="auth-companyName"
                    name="companyName"
                    type="text"
                    placeholder="Enter your company name"
                    value={formData.companyName}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </div>
              </div>
            </>
          )}

          <div className="auth-modal-field">
            <label htmlFor="auth-email">Email address *</label>

            <div className="auth-modal-input">
              <Mail size={18} />

              <input
                id="auth-email"
                name="email"
                type="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {isRegister && (
            <div className="auth-modal-field">
              <label htmlFor="auth-phone">Phone number *</label>

              <div className="auth-modal-input">
                <Phone size={18} />

                <input
                  id="auth-phone"
                  name="phone"
                  type="tel"
                  placeholder="+994 50 000 00 00"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>
          )}

          {!isForgot && (
            <div className="auth-modal-field">
              <label htmlFor="auth-password">Password *</label>

              <div className="auth-modal-input">
                <Lock size={18} />

                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete={
                    isRegister ? 'new-password' : 'current-password'
                  }
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="auth-modal-eye"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>

              {isRegister && (
                <span className="auth-modal-hint">
                  Minimum 8 characters
                </span>
              )}
            </div>
          )}

          {isRegister && (
            <div className="auth-modal-field">
              <label htmlFor="auth-confirmPassword">
                Confirm password *
              </label>

              <div className="auth-modal-input">
                <Lock size={18} />

                <input
                  id="auth-confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="auth-modal-eye"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>
          )}

          {!isRegister && !isForgot && (
            <div className="auth-modal-options">
              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => changeMode('forgot')}
              >
                Forgot password?
              </button>
            </div>
          )}

          {error && (
            <div className="auth-modal-feedback is-error" role="alert">
              {error}
            </div>
          )}

          {message && (
            <div className="auth-modal-feedback is-success" role="status">
              {message}
            </div>
          )}

          <button type="submit" className="auth-modal-submit">
            <span>
              {isRegister
                ? 'Create Account'
                : isForgot
                  ? 'Send Reset Link'
                  : 'Sign In'}
            </span>

            <ArrowRight size={18} />
          </button>
        </form>

        {/* DIVIDER AND SOCIAL */}
        {!isForgot && (
          <>
            <div className="auth-modal-divider">
              <span />
              <p>or continue with</p>
              <span />
            </div>

            
        <div className="auth-modal-social">
          {/* GOOGLE */}
          <button
            type="button"
            disabled
            title="Google authentication coming soon"
            className="auth-social-button"
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M43.6 24.5c0-1.5-.1-3-.4-4.4H24v8.3h11a9.4 9.4 0 0 1-4.1 6.2v5.4h6.7c3.9-3.6 6-8.9 6-15.5Z"
              />
              <path
                fill="#34A853"
                d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.4c-1.9 1.3-4.1 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.6A20 20 0 0 0 24 44Z"
              />
              <path
                fill="#FBBC05"
                d="M12.8 27.5a12 12 0 0 1 0-7.1v-5.6H5.9a20 20 0 0 0 0 18.3l6.9-5.6Z"
              />
              <path
                fill="#EA4335"
                d="M24 12.2c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.9 14.8l6.9 5.6c1.6-4.7 6-8.2 11.2-8.2Z"
              />
            </svg>

            <span>Google</span>
          </button>

          {/* MICROSOFT */}
          <button
            type="button"
            disabled
            title="Microsoft authentication coming soon"
            className="auth-social-button"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#F25022" d="M1 1h10v10H1z" />
              <path fill="#7FBA00" d="M13 1h10v10H13z" />
              <path fill="#00A4EF" d="M1 13h10v10H1z" />
              <path fill="#FFB900" d="M13 13h10v10H13z" />
            </svg>

            <span>Microsoft</span>
          </button>
        </div>

          </>
        )}

        {/* SWITCH */}
        <div className="auth-modal-switch">
          {isForgot ? (
            <button
              type="button"
              onClick={() => changeMode('login')}
            >
              <ArrowLeft size={16} />
              Back to login
            </button>
          ) : isRegister ? (
            <>
              Already have an account?
              <button
                type="button"
                onClick={() => changeMode('login')}
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              Don't have an account?
              <button
                type="button"
                onClick={() => changeMode('register')}
              >
                Create account
              </button>
            </>
          )}
        </div>

        <div className="auth-modal-security">
          <ShieldCheck size={15} />
          <span>Secure account access</span>
        </div>
      </section>
    </div>
  )
}
