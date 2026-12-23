import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { validateLogin } from './authValidation'
import type { AuthFieldErrors } from './authValidation'
import { mockLogin } from '../../services/auth.mock'
import styles from './LoginForm.module.css'

export interface LoginFormProps {
    onSuccess?: (email: string) => void
    onGoogleLogin?: () => void
}

export function LoginForm({ onSuccess, onGoogleLogin }: LoginFormProps) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rememberMe, setRememberMe] = useState(false)

    const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)

    const isBusy = isSubmitting || isGoogleLoading

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)

        const errors = validateLogin({ email, password })
        setFieldErrors(errors)
        if (Object.keys(errors).length > 0) return

        setIsSubmitting(true)
        try {
            const response = await mockLogin(email, password)
            onSuccess?.(response.user.email)
        } catch (error) {
            setFormError(
                error instanceof Error ? error.message : 'Nie udało się zalogować. Spróbuj ponownie.',
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleGoogleClick() {
        setFormError(null)
        setIsGoogleLoading(true)

        try {
            await Promise.resolve(onGoogleLogin?.())
        } catch {
            setFormError('Logowanie przez Google nie powiodło się. Spróbuj ponownie.')
        } finally {
            setIsGoogleLoading(false)
        }
    }

    return (
        <section className={styles.card} aria-labelledby="login-heading">
            <nav className={styles.tabs} aria-label="Tryb konta">
                <Link to="/login" className={`${styles.tab} ${styles.tabActive}`} aria-current="page">
                    Logowanie
                </Link>
                <Link to="/register" className={styles.tab}>
                    Rejestracja
                </Link>
            </nav>

            <div className={styles.header}>
                <h1 id="login-heading" className={styles.title}>
                    Zaloguj się
                </h1>
                <p className={styles.subtitle}>Witaj ponownie w Podaj Dalej</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <Input
                    name="email"
                    type="email"
                    label="Adres e-mail"
                    placeholder="Wpisz adres e-mail"
                    autoComplete="email"
                    value={email}
                    disabled={isBusy}
                    error={Boolean(fieldErrors.email)}
                    errorMessage={fieldErrors.email}
                    onChange={(event) => {
                        setEmail(event.target.value)
                        if (fieldErrors.email) {
                            setFieldErrors((prev) => ({ ...prev, email: undefined }))
                        }
                    }}
                />

                <Input
                    name="password"
                    type="password"
                    label="Hasło"
                    placeholder="Wpisz hasło"
                    autoComplete="current-password"
                    value={password}
                    disabled={isBusy}
                    error={Boolean(fieldErrors.password)}
                    errorMessage={fieldErrors.password}
                    onChange={(event) => {
                        setPassword(event.target.value)
                        if (fieldErrors.password) {
                            setFieldErrors((prev) => ({ ...prev, password: undefined }))
                        }
                    }}
                />

                <div className={styles.metaRow}>
                    <Checkbox
                        name="rememberMe"
                        label="Zapamiętaj mnie"
                        checked={rememberMe}
                        disabled={isBusy}
                        onChange={(event) => setRememberMe(event.target.checked)}
                    />
                    <Link to="/forgot-password" className={styles.link}>
                        Nie pamiętasz hasła?
                    </Link>
                </div>

                {formError && (
                    <p className={styles.formError} role="alert">
                        {formError}
                    </p>
                )}

                <Button
                    type="submit"
                    variant="primary"
                    className={styles.fullWidth}
                    loading={isSubmitting}
                    disabled={isGoogleLoading}
                >
                    Zaloguj się
                </Button>

                <div className={styles.divider}>lub</div>

                <Button
                    type="button"
                    variant="secondary"
                    className={styles.fullWidth}
                    loading={isGoogleLoading}
                    disabled={isSubmitting}
                    onClick={handleGoogleClick}
                >
                    Kontynuuj z Google
                </Button>
            </form>

            <p className={styles.footerText}>
                Nie masz konta?{' '}
                <Link to="/register" className={styles.link}>
                    Zarejestruj się
                </Link>
            </p>
        </section>
    )
}
