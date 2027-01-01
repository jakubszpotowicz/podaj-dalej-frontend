import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import defaultStyles from '../../pages/LoginPage.module.css'

type LayoutStyles = Record<string, string>

interface MobileLoginLayoutProps {
    children: ReactNode
    styles?: LayoutStyles
}

export function MobileLoginLayout({
                                      children,
                                      styles = defaultStyles,
                                  }: MobileLoginLayoutProps) {
    const navigate = useNavigate()

    return (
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

            <div className={styles.mobileContent}>{children}</div>
        </div>
    )
}
