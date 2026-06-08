import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.scss'
import Input from '@/components/Input'
import Button from '@/components/Button'
import { useAuthStore } from '@/store/authStore'
import type { LoginCredentials } from '@/types'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [isLoading, setIsLoading] = React.useState(false)
  const [serverError, setServerError] = React.useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>({
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (data: LoginCredentials) => {
    setIsLoading(true)
    setServerError('')
    try {
      // Simulate auth
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Accept any valid email/password for demo
      login({ email: data.email, token: `mock_token_${Date.now()}` })
      navigate('/dashboard', { replace: true })
    } catch {
      setServerError('Invalid credentials. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.illustration} aria-hidden="true">
        <div className={styles.illustrationContent}>
          <div className={styles.logo}>
            <svg width="174" height="36" viewBox="0 0 174 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Lendsqr logo">
              <text x="0" y="28" fontFamily="Work Sans, sans-serif" fontSize="28" fontWeight="700" fill="#213F7D">lend</text>
              <text x="66" y="28" fontFamily="Work Sans, sans-serif" fontSize="28" fontWeight="700" fill="#39CDCC">sqr</text>
            </svg>
          </div>
          <div className={styles.artwork}>
            <svg width="360" height="280" viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {/* Illustration of loan/fintech concept */}
              <ellipse cx="180" cy="240" rx="140" ry="16" fill="rgba(33, 63, 125, 0.06)"/>
              {/* Phone mockup */}
              <rect x="100" y="40" width="160" height="200" rx="20" fill="#213F7D"/>
              <rect x="108" y="52" width="144" height="176" rx="12" fill="#F8FAFF"/>
              {/* Screen content */}
              <rect x="120" y="68" width="60" height="8" rx="4" fill="#E8EEF8"/>
              <rect x="120" y="82" width="90" height="6" rx="3" fill="#DDE5F4"/>
              <rect x="120" y="100" width="120" height="40" rx="8" fill="#39CDCC" opacity="0.15"/>
              <text x="132" y="124" fontFamily="Work Sans" fontSize="10" fill="#213F7D" fontWeight="600">₦2,500,000.00</text>
              <rect x="120" y="152" width="52" height="28" rx="6" fill="#213F7D"/>
              <rect x="180" y="152" width="52" height="28" rx="6" fill="#39CDCC"/>
              <rect x="120" y="192" width="120" height="24" rx="6" fill="#F0F4FF"/>
              <rect x="120" y="222" width="120" height="24" rx="6" fill="#F0F4FF"/>
              {/* Coins floating */}
              <circle cx="62" cy="120" r="24" fill="#E9B200" opacity="0.9"/>
              <text x="52" y="125" fontFamily="Work Sans" fontSize="14" fill="white" fontWeight="700">₦</text>
              <circle cx="298" cy="80" r="18" fill="#39CDCC" opacity="0.7"/>
              <text x="290" y="85" fontFamily="Work Sans" fontSize="11" fill="white" fontWeight="700">₦</text>
              <circle cx="318" cy="180" r="14" fill="#213F7D" opacity="0.5"/>
              <text x="311" y="185" fontFamily="Work Sans" fontSize="9" fill="white" fontWeight="700">₦</text>
            </svg>
          </div>
        </div>
      </div>

      <main className={styles.formSection}>
        <div className={styles.formContainer}>
          <div className={styles.mobileLogoWrap} aria-hidden="true">
            <svg width="140" height="28" viewBox="0 0 140 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="22" fontFamily="Work Sans, sans-serif" fontSize="22" fontWeight="700" fill="#213F7D">lend</text>
              <text x="54" y="22" fontFamily="Work Sans, sans-serif" fontSize="22" fontWeight="700" fill="#39CDCC">sqr</text>
            </svg>
          </div>

          <div className={styles.header}>
            <h1 className={styles.title}>Welcome Back!</h1>
            <p className={styles.subtitle}>Enter details to login.</p>
          </div>

<form
            className={styles.form}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="Login form"
            role="form"
          >
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              aria-required="true"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />

            <Input
              label="Password"
              showPasswordToggle
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-required="true"
              error={errors.password?.message}
              aria-label="password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />

            {serverError && (
              <p className={styles.serverError} role="alert">{serverError}</p>
            )}

            <button
              type="button"
              className={styles.forgotLink}
              aria-label="Forgot password"
              aria-describedby="forgot-password-desc"
            >
              FORGOT PASSWORD?
            </button>
            <span id="forgot-password-desc" className={styles.srOnly} aria-hidden="true">
              Reset password
            </span>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isLoading}
aria-label={isLoading ? 'Log in' : 'Log in'}
            >
              LOG IN
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}

export default Login
