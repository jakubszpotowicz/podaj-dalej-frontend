
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { confirmEmail } from '../services/auth.api'

type ConfirmationStatus = 'loading' | 'success' | 'error'

export default function ConfirmEmailPage() {
    const [searchParams] = useSearchParams()
    const [status, setStatus] = useState<ConfirmationStatus>('loading')
    const [errorMessage, setErrorMessage] = useState('')

    const userId = searchParams.get('userId')
    const token = searchParams.get('token')

    useEffect(() => {
        let isActive = true

        async function confirm() {
            if (!userId || !token) {
                setErrorMessage('Link aktywacyjny jest nieprawidłowy lub niekompletny.')
                setStatus('error')
                return
            }

            try {
                await confirmEmail(userId, token)

                if (isActive) {
                    setStatus('success')
                }
            } catch (error) {
                if (isActive) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : 'Nie udało się potwierdzić adresu e-mail. Spróbuj ponownie.',
                    )
                    setStatus('error')
                }
            }
        }

        void confirm()

        return () => {
            isActive = false
        }
    }, [userId, token])

    return (
        <main>
            {status === 'loading' && (
                <p role="status">Potwierdzanie adresu e-mail...</p>
            )}

            {status === 'success' && (
                <section>
                    <h1>Adres e-mail potwierdzony!</h1>
                    <p>Twoje konto jest już aktywne. Możesz się zalogować.</p>
                    <Link to="/login">Przejdź do logowania</Link>
                </section>
            )}

            {status === 'error' && (
                <section>
                    <h1>Nie udało się potwierdzić adresu e-mail</h1>
                    <p role="alert">{errorMessage}</p>
                    <Link to="/login">Przejdź do logowania</Link>
                </section>
            )}
        </main>
    )
}
