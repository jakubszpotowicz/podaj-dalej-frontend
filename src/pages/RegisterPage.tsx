import { useNavigate } from 'react-router-dom'
import { RegisterForm } from '../features/auth/RegisterForm'
import { DesktopLoginLayout } from '../features/auth/DesktopLoginLayout'
import styles from './RegisterPage.module.css'

export function RegisterPage() {
    const navigate = useNavigate()

    const handleSuccess = (email: string) => {
        navigate('/login', {
            state: {
                message: `Konto dla ${email} zostało utworzone. Sprawdź pocztę i kliknij link aktywacyjny, aby potwierdzić swój adres e-mail.`,
            },
        })
    }

    const handleGoogleLogin = () => {
        console.info('Rejestracja przez Google (mock).')
    }

    return (
        <div className={styles.page}>
            {/* Mobile */}
            <div className={styles.mobileShell}>
                <header className={styles.mobileHeader}>
                    <button
                        type="button"
                        className={styles.backButton}
                        aria-label="Wróć"
                        onClick={() => navigate(-1)}
                    >
                        ←
                    </button>
                </header>


                <main className={styles.mobileContent}>
                    <RegisterForm
                        onSuccess={handleSuccess}
                        onGoogleLogin={handleGoogleLogin}
                    />
                </main>
            </div>

            {/* Desktop */}
            <DesktopLoginLayout>
                <RegisterForm
                    onSuccess={handleSuccess}
                    onGoogleLogin={handleGoogleLogin}
                />
            </DesktopLoginLayout>
        </div>
    )
}

export default RegisterPage
