
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LoginForm } from '../features/auth/LoginForm'
import { DesktopLoginLayout } from '../features/auth/DesktopLoginLayout'
import { MobileLoginLayout } from '../features/auth/MobileLoginLayout'
import styles from './LoginPage.module.css'

interface LoginLocationState {
    message?: string
}

export function LoginPage() {
    const navigate = useNavigate()
    const location = useLocation()

    const [statusMessage, setStatusMessage] = useState<string | null>(
        () => (location.state as LoginLocationState | null)?.message ?? null,
    )

    const formNode = (
        <>
            <LoginForm
                onSuccess={(email) => {
                    navigate('/', {
                        state: { message: `Zalogowano jako ${email}.` },
                    })
                }}
                onGoogleLogin={() => {
                    setStatusMessage('Kliknięto logowanie przez Google (mock).')
                }}
            />
            {statusMessage && (
                <p className={styles.statusMessage} role="status">
                    {statusMessage}
                </p>
            )}
        </>
    )

    return (
        <main className={styles.page}>
            <MobileLoginLayout>{formNode}</MobileLoginLayout>
            <DesktopLoginLayout>{formNode}</DesktopLoginLayout>
        </main>
    )
}

export default LoginPage
