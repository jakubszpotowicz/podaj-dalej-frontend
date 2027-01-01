
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { resetPassword } from '../services/auth.api'
import { validateRegister } from '../features/auth/authValidation'

import { DesktopLoginLayout } from '../features/auth/DesktopLoginLayout'
import { MobileLoginLayout } from '../features/auth/MobileLoginLayout'

import styles from '../features/auth/LoginForm.module.css'
import pageStyles from './LoginPage.module.css'

export default function ResetPasswordPage() {
    const [searchParams] = useSearchParams()
    const userId = searchParams.get('userId') ?? ''
    const token = searchParams.get('token') ?? ''

    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [fieldErrors, setFieldErrors] = useState<{
        password?: string
        repeatPassword?: string
    }>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)

        const errors = validateRegister({
            username: 'reset',
            email: 'reset@example.com',
            password,
            repeatPassword,
            acceptTerms: true,
        })

        setFieldErrors({
            password: errors.password,
            repeatPassword: errors.repeatPassword,
        })

        if (errors.password || errors.repeatPassword) return

        if (!userId || !token) {
            setFormError('Link do resetowania hasła jest nieprawidłowy lub niekompletny.')
            return
        }

        setIsSubmitting(true)

        try {
            await resetPassword(userId, token, password)
            setIsSuccess(true)
        } catch (error) {
            setFormError(
                error instanceof Error
                    ? error.message
                    : 'Nie udało się zmienić hasła. Spróbuj ponownie.',
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    const formNode = (
        <section className={styles.card}>
            <div className={styles.header}>
                <h1 className={styles.title}>Ustaw nowe hasło</h1>
                <p className={styles.subtitle}>
                    Wpisz nowe hasło do swojego konta.
                </p>
            </div>

            {isSuccess ? (
                <>
                    <p className={styles.footerText} role="status">
                        Hasło zostało zmienione. Możesz teraz się zalogować.
                    </p>
                    <Link to="/login" className={styles.footerLink}>
                        Przejdź do logowania
                    </Link>
                </>
            ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <Input
                        name="password"
                        type="password"
                        label="Nowe hasło"
                        placeholder="Wpisz nowe hasło"
                        autoComplete="new-password"
                        value={password}
                        disabled={isSubmitting}
                        error={Boolean(fieldErrors.password)}
                        errorMessage={fieldErrors.password}
                        onChange={(event) => {
                            setPassword(event.target.value)
                            setFieldErrors((previous) => ({
                                ...previous,
                                password: undefined,
                            }))
                        }}
                    />

                    <Input
                        name="repeatPassword"
                        type="password"
                        label="Powtórz nowe hasło"
                        placeholder="Wpisz ponownie nowe hasło"
                        autoComplete="new-password"
                        value={repeatPassword}
                        disabled={isSubmitting}
                        error={Boolean(fieldErrors.repeatPassword)}
                        errorMessage={fieldErrors.repeatPassword}
                        onChange={(event) => {
                            setRepeatPassword(event.target.value)
                            setFieldErrors((previous) => ({
                                ...previous,
                                repeatPassword: undefined,
                            }))
                        }}
                    />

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
                    >
                        Zmień hasło
                    </Button>

                    <p className={styles.footerText}>
                        Pamiętasz hasło?{' '}
                        <Link to="/login" className={styles.footerLink}>
                            Zaloguj się
                        </Link>
                    </p>
                </form>
            )}
        </section>
    )

    return (
        <main className={pageStyles.page}>
            <MobileLoginLayout>{formNode}</MobileLoginLayout>
            <DesktopLoginLayout>{formNode}</DesktopLoginLayout>
        </main>
    )
}
