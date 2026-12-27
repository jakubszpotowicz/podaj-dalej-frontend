import { Link } from 'react-router-dom'
import styles from './AuthModeSwitch.module.css'

type AuthMode = 'login' | 'register'

type AuthModeSwitchProps = {
    activeMode: AuthMode
    onSelectMode?: (mode: AuthMode) => void
}

export function AuthModeSwitch({ activeMode, onSelectMode }: AuthModeSwitchProps) {
    return (
        <nav className={styles.switch} aria-label="Tryb autoryzacji">
            <Link
                to="/login"
                replace
                aria-current={activeMode === 'login' ? 'page' : undefined}
                className={`${styles.tab} ${activeMode === 'login' ? styles.active : ''}`}
                onClick={() => onSelectMode?.('login')}
            >
                Logowanie
            </Link>
            <Link
                to="/register"
                replace
                aria-current={activeMode === 'register' ? 'page' : undefined}
                className={`${styles.tab} ${activeMode === 'register' ? styles.active : ''}`}
                onClick={() => onSelectMode?.('register')}
            >
                Rejestracja
            </Link>
        </nav>
    )

}
