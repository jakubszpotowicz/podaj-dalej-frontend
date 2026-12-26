import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginForm } from '../features/auth/LoginForm'

export function LoginPage() {
    const navigate = useNavigate()
    const [statusMessage, setStatusMessage] = useState<string | null>(null)

    return (
        <main
            style={{
                minHeight: '100vh',
                display: 'grid',
                placeItems: 'center',
                padding: '24px 16px',
                background: 'var(--color-surface-background)',
            }}
        >
            <div style={{ width: '100%', maxWidth: 420 }}>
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
                {statusMessage && <p role="status">{statusMessage}</p>}
            </div>
        </main>
    )
}

export default LoginPage
