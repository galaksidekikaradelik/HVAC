
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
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
} from 'lucide-react'

import '../style/pages/Auth.css'

const USER_KEY = 'sparehvac_user'
const SESSION_KEY = 'sparehvac_session'

export default function Auth({ isOpen, onClose }) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)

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
    setAcceptedTerms(false)
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  const handleClose = () => {
    onClose?.()
    setMode('login')
    setError('')
    setMessage('')
    setAcceptedTerms(false)
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  useEffect(() => {
    if (!isOpen) return

    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') handleClose()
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

  const completeAuthentication = (user) => {
    const session = {
      email: user.email,
      fullName: user.fullName || 'Müştəri',
      authenticatedAt: new Date().toISOString(),
    }

    localStorage.setItem(USER_KEY, JSON.stringify(user))
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))

    handleClose()
    navigate('/account')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    const email = formData.email.trim().toLowerCase()

    if (!email) {
      setError(t('auth.validation.email', {
        defaultValue: 'E-poçt ünvanını daxil edin.',
      }))
      return
    }

    if (isRegister) {
      if (!formData.fullName.trim()) {
        setError(t('auth.validation.fullName'))
        return
      }

      const phoneDigits = formData.phone.replace(/\D/g, '')

      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        setError(t('auth.validation.phone'))
        return
      }

      if (formData.password.length < 8) {
        setError(t('auth.validation.passwordLength'))
        return
      }

      if (formData.password !== formData.confirmPassword) {
        setError(t('auth.validation.passwordMismatch'))
        return
      }

      if (!acceptedTerms) {
        setError('Please accept the Terms of Use and Privacy Policy.')
        return
      }

      const registerPayload = {
        fullName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        email,
        phone: formData.phone.trim(),
        countryCode: 'AZ',
      }

      completeAuthentication(registerPayload)
      return
    }

    if (isForgot) {
      setMessage(t('auth.messages.forgotPending'))
      return
    }

    if (formData.password.length < 8) {
      setError(t('auth.validation.passwordLength'))
      return
    }

    let storedUser = null

    try {
      storedUser = JSON.parse(localStorage.getItem(USER_KEY) || 'null')
    } catch {
      storedUser = null
    }

    const loginUser = storedUser?.email?.toLowerCase() === email
      ? storedUser
      : {
          fullName: email.split('@')[0],
          companyName: '',
          email,
          phone: '',
        }

    completeAuthentication(loginUser)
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
          aria-label={t('auth.close')}
        >
          <X size={21} />
        </button>

        <div
          className="auth-modal-heading auth-content-transition"
          key={mode}
        >
          <h2 id="auth-modal-title">
            {isRegister
              ? t('auth.titles.register')
              : isForgot
                ? t('auth.titles.forgot')
                : t('auth.titles.login')}
          </h2>
        </div>

        <form
          key={`form-${mode}`}
          className="auth-modal-form auth-content-transition"
          onSubmit={handleSubmit}
        >
          {isRegister && (
            <>
              <div className="auth-modal-field">
                <label htmlFor="auth-fullName">
                  {t('auth.fields.fullName')} *
                </label>
                <div className="auth-modal-input">
                  <UserRound size={18} />
                  <input
                    id="auth-fullName"
                    name="fullName"
                    type="text"
                    placeholder={t('auth.placeholders.fullName')}
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth-modal-field">
                <label htmlFor="auth-companyName">
                  {t('auth.fields.companyName')}
                  <span className="auth-modal-optional">
                    {' '}({t('auth.optional')})
                  </span>
                </label>
                <div className="auth-modal-input">
                  <Building2 size={18} />
                  <input
                    id="auth-companyName"
                    name="companyName"
                    type="text"
                    placeholder={t('auth.placeholders.companyName')}
                    value={formData.companyName}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </div>
              </div>
            </>
          )}

          <div className="auth-modal-field">
            <label htmlFor="auth-email">
              {t('auth.fields.email')} *
            </label>
            <div className="auth-modal-input">
              <Mail size={18} />
              <input
                id="auth-email"
                name="email"
                type="email"
                placeholder={t('auth.placeholders.email')}
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {isRegister && (
            <div className="auth-modal-field">
              <label htmlFor="auth-phone">
                {t('auth.fields.phone')} *
              </label>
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
              <label htmlFor="auth-password">
                {t('auth.fields.password')} *
              </label>
              <div className="auth-modal-input">
                <Lock size={18} />
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('auth.placeholders.password')}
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
                  aria-label={t('auth.togglePassword')}
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>

              {isRegister && (
                <span className="auth-modal-hint">
                  {t('auth.hints.password')}
                </span>
              )}
            </div>
          )}

          {isRegister && (
            <div className="auth-modal-field">
              <label htmlFor="auth-confirmPassword">
                {t('auth.fields.confirmPassword')} *
              </label>
              <div className="auth-modal-input">
                <Lock size={18} />
                <input
                  id="auth-confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder={t('auth.placeholders.confirmPassword')}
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
                  aria-label={t('auth.toggleConfirmPassword')}
                >
                  {showConfirmPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>
          )}

          {isRegister && (
            <label className="auth-terms">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => {
                  setAcceptedTerms(event.target.checked)
                  setError('')
                  setMessage('')
                }}
              />
              <span>
                I agree to the{' '}
                <a
                  href="/terms-of-use"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Terms of Use
                </a>
                {' '}and{' '}
                <a
                  href="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>
          )}

          {!isRegister && !isForgot && (
            <div className="auth-modal-options">
              <label>
                <input type="checkbox" />
                <span>{t('auth.rememberMe')}</span>
              </label>
              <button
                type="button"
                onClick={() => changeMode('forgot')}
              >
                {t('auth.forgotPassword')}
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
                ? t('auth.buttons.register')
                : isForgot
                  ? t('auth.buttons.sendReset')
                  : t('auth.buttons.login')}
            </span>
            <ArrowRight size={18} />
          </button>
        </form>

        {!isForgot && (
          <>
            <div className="auth-modal-divider">
              <span />
              <p>{t('auth.socialDivider')}</p>
              <span />
            </div>

            <div className="auth-modal-social">
              <button
                type="button"
                disabled
                title={t('auth.socialComingSoon', { provider: 'Google' })}
                className="auth-social-button"
              >
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#4285F4" d="M43.6 24.5c0-1.5-.1-3-.4-4.4H24v8.3h11a9.4 9.4 0 0 1-4.1 6.2v5.4h6.7c3.9-3.6 6-8.9 6-15.5Z" />
                  <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.4c-1.9 1.3-4.1 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.6A20 20 0 0 0 24 44Z" />
                  <path fill="#FBBC05" d="M12.8 27.5a12 12 0 0 1 0-7.1v-5.6H5.9a20 20 0 0 0 0 18.3l6.9-5.6Z" />
                  <path fill="#EA4335" d="M24 12.2c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.9 14.8l6.9 5.6c1.6-4.7 6-8.2 11.2-8.2Z" />
                </svg>
                <span>Google</span>
              </button>

              <button
                type="button"
                disabled
                title={t('auth.socialComingSoon', { provider: 'Microsoft' })}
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

        <div className="auth-modal-switch">
          {isForgot ? (
            <button
              type="button"
              onClick={() => changeMode('login')}
            >
              <ArrowLeft size={16} />
              {t('auth.links.backToLogin')}
            </button>
          ) : isRegister ? (
            <>
              {t('auth.links.alreadyHaveAccount')}
              <button
                type="button"
                onClick={() => changeMode('login')}
              >
                {t('auth.links.signIn')}
              </button>
            </>
          ) : (
            <>
              {t('auth.links.noAccount')}
              <button
                type="button"
                onClick={() => changeMode('register')}
              >
                {t('auth.links.createAccount')}
              </button>
            </>
          )}
        </div>

        <div className="auth-modal-security">
          <ShieldCheck size={15} />
          <span>{t('auth.security')}</span>
        </div>
      </section>
    </div>
  )
}
