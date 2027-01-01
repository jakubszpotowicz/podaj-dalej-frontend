import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { register } from '../../services/auth.api'
import styles from './RegisterForm.module.css'
import { AuthModeSwitch } from './AuthModeSwitch'
import GoogleIcon from './GoogleIcon'
import { validateRegister } from './authValidation'
import type { AuthFieldErrors } from './authValidation'
export interface RegisterFormProps {
    onSuccess?: (email: string) => void
    onGoogleLogin?: () => void
}
export function RegisterForm({ onSuccess, onGoogleLogin }: RegisterFormProps) {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [acceptTerms, setAcceptTerms] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)

    const isBusy = isSubmitting || isGoogleLoading

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)

        const errors = validateRegister({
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
            await register({
                username: username.trim(),
                email: email.trim().toLowerCase(),
                password,
            })

            onSuccess?.(email.trim().toLowerCase())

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
            <AuthModeSwitch activeMode="register" />


            <div className={styles.header}>
                <h1 id="register-heading" className={styles.title}>
                    Załóż konto
                </h1>
                <p className={styles.subtitle}>
                    Witaj w Podaj Dalej!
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
    <span className={styles.googleButtonContent}>
        <GoogleIcon size={20} />
        <span>Kontynuuj z Google</span>
    </span>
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
