
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  UserRound,
  Building2,
  Phone,
  ArrowRight,
  CheckCircle2,
  Snowflake,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react'

import '../style/pages/Auth.css'

export default function Auth() {
  const location = useLocation()

  const isRegister =
    location.pathname === '/register' ||
    location.pathname === '/account/register'

  const isForgot = location.pathname === '/forgot-password'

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

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setError('')
    setMessage('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    // REGISTER VALIDATION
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

      // Backend üçün hazır request body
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
        'Məlumatlar uğurla yoxlanıldı. Hesab yaratmaq üçün backend bağlantısı gözlənilir.'
      )

      return
    }

    // FORGOT PASSWORD
    if (isForgot) {
      setMessage(
        'Şifrə bərpa sorğusu üçün backend bağlantısı gözlənilir.'
      )
      return
    }

    // LOGIN
    if (formData.password.length < 8) {
      setError('Email və minimum 8 simvolluq şifrə daxil edin.')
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

  const title = isRegister
    ? 'Create your account'
    : isForgot
      ? 'Reset your password'
      : 'Welcome back'

  const description = isRegister
    ? 'Create your SpareHVAC account and discover quality HVAC solutions.'
    : isForgot
      ? 'Enter your email address to start recovering your account.'
      : 'Sign in to your SpareHVAC account and continue.'

  return (
    <main className="auth-page">
      <div className="auth-wrapper">

        {/* LEFT BRAND PANEL */}
        <section className="auth-brand">

          <div className="auth-brand-top">
            <Link to="/" className="auth-logo">
              <span className="auth-logo-icon">
                <Snowflake size={29} strokeWidth={2.3} />
              </span>

              <span>
                Spare<span>HVAC</span>
              </span>
            </Link>

            <span className="auth-brand-tag">
              HVAC PARTS & SOLUTIONS
            </span>
          </div>

          <div className="auth-brand-content">

            <div className="auth-decoration auth-decoration-one" />
            <div className="auth-decoration auth-decoration-two" />

            <div className="auth-brand-text">

              <span className="auth-eyebrow">
                {isRegister
                  ? 'JOIN SPAREHVAC'
                  : 'WELCOME TO SPAREHVAC'}
              </span>

              <h1>
                Reliable HVAC Parts.
                <br />
                <span>Smarter Solutions.</span>
              </h1>

              <p>
                Everything you need for your HVAC systems,
                all in one place. Discover quality components
                and professional solutions.
              </p>

              <div className="auth-brand-features">

                <div>
                  <CheckCircle2 size={17} />
                  <span>Quality HVAC components</span>
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  <span>Trusted brands and products</span>
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  <span>Simple product discovery</span>
                </div>

              </div>
            </div>
          </div>

          <div className="auth-brand-bottom">
            <span>© 2026 SpareHVAC</span>
            <span>Built for better cooling solutions.</span>
          </div>

        </section>

        {/* RIGHT FORM PANEL */}
        <section className="auth-form-section">

          <div className="auth-form-container">

            <div className="auth-form-heading">

              <div className="auth-heading-icon">
                {isForgot ? (
                  <Lock size={23} />
                ) : isRegister ? (
                  <UserRound size={23} />
                ) : (
                  <ShieldCheck size={23} />
                )}
              </div>

              <span className="auth-welcome">
                {isRegister
                  ? 'CREATE ACCOUNT'
                  : isForgot
                    ? 'ACCOUNT RECOVERY'
                    : 'WELCOME BACK'}
              </span>

              <h2>{title}</h2>
              <p>{description}</p>

            </div>

            <form className="auth-form" onSubmit={handleSubmit}>

              {/* FULL NAME */}
              {isRegister && (
                <div className="auth-field">
                  <label htmlFor="fullName">
                    Full name *
                  </label>

                  <div className="auth-input-wrap">
                    <UserRound size={18} />

                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>
              )}

              {/* COMPANY */}
              {isRegister && (
                <div className="auth-field">
                  <label htmlFor="companyName">
                    Company name
                    <span className="auth-optional"> (Optional)</span>
                  </label>

                  <div className="auth-input-wrap">
                    <Building2 size={18} />

                    <input
                      id="companyName"
                      type="text"
                      name="companyName"
                      placeholder="Enter your company name"
                      value={formData.companyName}
                      onChange={handleChange}
                      autoComplete="organization"
                    />
                  </div>
                </div>
              )}

              {/* EMAIL */}
              <div className="auth-field">
                <label htmlFor="email">
                  Your email *
                </label>

                <div className="auth-input-wrap">
                  <Mail size={18} />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* PHONE */}
              {isRegister && (
                <div className="auth-field">
                  <label htmlFor="phone">
                    Phone number *
                  </label>

                  <div className="auth-input-wrap">
                    <Phone size={18} />

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="+994 50 000 00 00"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>
              )}

              {/* PASSWORD */}
              {!isForgot && (
                <div className="auth-field">

                  <label htmlFor="password">
                    Password *
                  </label>

                  <div className="auth-input-wrap">
                    <Lock size={18} />

                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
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
                      className="auth-password-toggle"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword
                        ? <EyeOff size={18} />
                        : <Eye size={18} />}
                    </button>
                  </div>

                  {isRegister && (
                    <span className="auth-field-hint">
                      Minimum 8 characters
                    </span>
                  )}

                </div>
              )}

              {/* CONFIRM PASSWORD */}
              {isRegister && (
                <div className="auth-field">

                  <label htmlFor="confirmPassword">
                    Confirm password *
                  </label>

                  <div className="auth-input-wrap">
                    <Lock size={18} />

                    <input
                      id="confirmPassword"
                      type={
                        showConfirmPassword ? 'text' : 'password'
                      }
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="auth-password-toggle"
                      onClick={() =>
                        setShowConfirmPassword((prev) => !prev)
                      }
                      aria-label={
                        showConfirmPassword
                          ? 'Hide password'
                          : 'Show password'
                      }
                    >
                      {showConfirmPassword
                        ? <EyeOff size={18} />
                        : <Eye size={18} />}
                    </button>
                  </div>

                </div>
              )}

              {/* LOGIN OPTIONS */}
              {!isRegister && !isForgot && (
                <div className="auth-form-options">

                  <label className="auth-checkbox">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>

                  <Link to="/forgot-password">
                    Forgot password?
                  </Link>

                </div>
              )}

              {/* FEEDBACK */}
              {error && (
                <div
                  className="auth-feedback auth-error"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {message && (
                <div
                  className="auth-feedback auth-success"
                  role="status"
                >
                  {message}
                </div>
              )}

              {/* SUBMIT */}
              <button type="submit" className="auth-submit">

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

            {/* SOCIAL LOGIN */}
            {!isForgot && (
              <>
                <div className="auth-divider">
                  <span />
                  <p>or continue with</p>
                  <span />
                </div>

                <div className="auth-socials">
                  <button
                    type="button"
                    disabled
                    title="Coming soon"
                  >
                    Google
                  </button>

                  <button
                    type="button"
                    disabled
                    title="Coming soon"
                  >
                    Microsoft
                  </button>
                </div>
              </>
            )}

            {/* PAGE SWITCH */}
            <div className="auth-switch">

              {isForgot ? (
                <Link to="/login" className="auth-back-link">
                  <ArrowLeft size={16} />
                  Back to login
                </Link>
              ) : isRegister ? (
                <>
                  Already have an account?
                  <Link to="/login">Sign in</Link>
                </>
              ) : (
                <>
                  Don't have an account?
                  <Link to="/register">Create account</Link>
                </>
              )}

            </div>

            <div className="auth-security">
              <ShieldCheck size={15} />
              <span>Secure account access</span>
            </div>

          </div>
        </section>

      </div>
    </main>
  )
}
