import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginForm } from '../features/auth/LoginForm'
import { DesktopLoginLayout } from '../features/auth/DesktopLoginLayout'
import { MobileLoginLayout } from '../features/auth/MobileLoginLayout'
import styles from './LoginPage.module.css'

export function LoginPage() {
    const navigate = useNavigate()
    const [statusMessage, setStatusMessage] = useState<string | null>(null)

    const formNode = (
        <>
            <LoginForm
                onSuccess={(email) => {
                    navigate('/', {
                        state: { message: `Zalogowano jako ${email} (mock).` },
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
