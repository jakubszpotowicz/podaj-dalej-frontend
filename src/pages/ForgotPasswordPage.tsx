
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { mockForgotPassword } from '../services/auth.mock'
import { validateEmail } from '../features/auth/authValidation'

import { DesktopLoginLayout } from '../features/auth/DesktopLoginLayout'
import { MobileLoginLayout } from '../features/auth/MobileLoginLayout'

import styles from '../features/auth/LoginForm.module.css'
import pageStyles from './LoginPage.module.css'

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const [fieldError, setFieldError] = useState<string | undefined>()
    const [formError, setFormError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setFormError(null)
        setIsSuccess(false)

        const errors = validateEmail(email)
        setFieldError(errors.email)

        if (Object.keys(errors).length > 0) return

        setIsSubmitting(true)

        try {
            await mockForgotPassword(email)
            setIsSuccess(true)
        } catch (error) {
            setFormError(
                error instanceof Error
                    ? error.message
                    : 'Nie udało się wysłać prośby. Spróbuj ponownie.',
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    const formNode = (
        <section className={styles.card}>
            <div className={styles.header}>
                <h1 className={styles.title}>Odzyskiwanie hasła</h1>
                <p className={styles.subtitle}>
                    Podaj adres e-mail przypisany do konta.
                    Pomożemy Ci odzyskać dostęp.
                </p>
            </div>

            {isSuccess ? (
                <>
                    <p className={styles.footerText} role="status">
                        Prośba o reset hasła została przyjęta.
                        To jest wiadomość testowa — mock nie wysyła prawdziwego e-maila.
                    </p>

                    <Link to="/login" className={styles.footerLink}>
                        Wróć do logowania
                    </Link>
                </>
            ) : (
                <form
                    className={styles.form}
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <Input
                        name="email"
                        type="email"
                        label="Adres e-mail"
                        placeholder="Wpisz adres e-mail"
                        autoComplete="email"
                        value={email}
                        disabled={isSubmitting}
                        error={Boolean(fieldError)}
                        errorMessage={fieldError}
                        onChange={(event) => {
                            setEmail(event.target.value)
                            setFieldError(undefined)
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
                        Wyślij link do resetowania hasła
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
