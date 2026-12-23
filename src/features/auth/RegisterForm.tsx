import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { mockRegister } from '../../services/auth.mock'
import styles from './RegisterForm.module.css'

export interface RegisterFormProps {
    onSuccess?: (email: string) => void
    onGoogleLogin?: () => void
}

type RegisterFieldErrors = Partial<
    Record<'username' | 'email' | 'password' | 'repeatPassword' | 'acceptTerms', string>
>

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateRegisterForm(values: {
    username: string
    email: string
    password: string
    repeatPassword: string
    acceptTerms: boolean
}): RegisterFieldErrors {
    const errors: RegisterFieldErrors = {}
    const username = values.username.trim()
    const email = values.email.trim()

    if (!username) {
        errors.username = 'Nazwa użytkownika jest wymagana.'
    } else if (username.length < 3) {
        errors.username = 'Nazwa użytkownika musi mieć minimum 3 znaki.'
    }

    if (!email) {
        errors.email = 'Adres e-mail jest wymagany.'
    } else if (!EMAIL_REGEX.test(email)) {
        errors.email = 'Podaj poprawny adres e-mail.'
    }

    if (!values.password) {
        errors.password = 'Hasło jest wymagane.'
    } else if (values.password.length < 8) {
        errors.password = 'Hasło musi mieć minimum 8 znaków.'
    }

    if (!values.repeatPassword) {
        errors.repeatPassword = 'Powtórz hasło.'
    } else if (values.repeatPassword !== values.password) {
        errors.repeatPassword = 'Hasła muszą być identyczne.'
    }

    if (!values.acceptTerms) {
        errors.acceptTerms = 'Zaakceptuj regulamin i politykę prywatności.'
    }

    return errors
}

export function RegisterForm({ onSuccess, onGoogleLogin }: RegisterFormProps) {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [acceptTerms, setAcceptTerms] = useState(false)

    const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)

    const isBusy = isSubmitting || isGoogleLoading

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)

        const errors = validateRegisterForm({
            username,
            email,
            password,
            repeatPassword,
            acceptTerms,
        })
        setFieldErrors(errors)
        if (Object.keys(errors).length > 0) return

        setIsSubmitting(true)
        try {
            const response = await mockRegister({
                username,
                email,
                password,
            })

            onSuccess?.(response.user.email)
            onSuccess?.(response.user.email)
        } catch (error) {
            setFormError(
                error instanceof Error ? error.message : 'Nie udało się utworzyć konta. Spróbuj ponownie.',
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
        <section className={styles.card} aria-labelledby="register-heading">
            <nav className={styles.tabs} aria-label="Tryb konta">
                <Link to="/login" className={styles.tab}>
                    Logowanie
                </Link>
                <Link to="/register" className={`${styles.tab} ${styles.tabActive}`} aria-current="page">
                    Rejestracja
                </Link>
            </nav>

            <div className={styles.header}>
                <h1 id="register-heading" className={styles.title}>
                    Załóż konto
                </h1>
                <p className={styles.subtitle}>
                    Oddawaj, wymieniaj i wypożyczaj przedmioty w swojej okolicy
                </p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <Input
                    name="username"
                    type="text"
                    label="Nazwa użytkownika"
                    placeholder="Podaj nazwę"
                    autoComplete="username"
                    value={username}
                    disabled={isBusy}
                    error={Boolean(fieldErrors.username)}
                    errorMessage={fieldErrors.username}
                    onChange={(event) => {
                        setUsername(event.target.value)
                        if (fieldErrors.username) {
                            setFieldErrors((prev) => ({ ...prev, username: undefined }))
                        }
                    }}
                />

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
                    autoComplete="new-password"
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

                <Input
                    name="repeatPassword"
                    type="password"
                    label="Powtórz hasło"
                    placeholder="Powtórz hasło"
                    autoComplete="new-password"
                    value={repeatPassword}
                    disabled={isBusy}
                    error={Boolean(fieldErrors.repeatPassword)}
                    errorMessage={fieldErrors.repeatPassword}
                    onChange={(event) => {
                        setRepeatPassword(event.target.value)
                        if (fieldErrors.repeatPassword) {
                            setFieldErrors((prev) => ({ ...prev, repeatPassword: undefined }))
                        }
                    }}
                />

                <div className={styles.termsRow}>
                    <Checkbox
                        id="accept-terms"
                        name="acceptTerms"
                        checked={acceptTerms}
                        disabled={isBusy}
                        aria-label="Akceptuję regulamin i potwierdzam zapoznanie się z polityką prywatności"
                        onChange={(event) => {
                            setAcceptTerms(event.target.checked)
                            if (fieldErrors.acceptTerms) {
                                setFieldErrors((prev) => ({ ...prev, acceptTerms: undefined }))
                            }
                        }}
                    />
                    <label htmlFor="accept-terms" className={styles.termsText}>
                        Akceptuję <span className={styles.termsEmphasis}>regulamin</span> i potwierdzam zapoznanie się z{' '}
                        <span className={styles.termsEmphasis}>polityką prywatności</span>.
                    </label>
                </div>
                {fieldErrors.acceptTerms && (
                    <p className={styles.formError} role="alert">
                        {fieldErrors.acceptTerms}
                    </p>
                )}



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
                    Zarejestruj się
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
                Masz już konto?{' '}
                <Link to="/login" className={styles.link}>
                    Zaloguj się
                </Link>
            </p>
        </section>
    )
}
