import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../../components/layout/SiteFooter'
import styles from '../../pages/LoginPage.module.css'

interface DesktopLoginLayoutProps {
    children: ReactNode
}

function BrandLogo() {
    return (
        <Link
            to="/"
            className={styles.brandLogo}
            aria-label="Podaj Dalej – strona główna"
        >
            <span className={styles.brandLogoFirst}>podaj</span>
            <span className={styles.brandLogoSecond}>dalej</span>
        </Link>
    )
}

export function DesktopLoginLayout({ children }: DesktopLoginLayoutProps) {
    return (
        <div className={styles.desktopShell}>
            <header className={styles.desktopHeader}>
                <div className={styles.desktopHeaderInner}>
                    <BrandLogo />
                </div>
            </header>

            <main className={styles.desktopMain}>
                <div className={styles.desktopGrid}>
                    <section
                        className={styles.marketingPanel}
                        aria-label="O platformie"
                    >
                        <h1 className={styles.marketingTitle}>
                            Rzeczy zyskują drugie życie. Ty zyskujesz więcej możliwości.
                        </h1>

                        <p className={styles.marketingCopy}>
                            Oddawaj, wymieniaj i wypożyczaj przedmioty w swojej
                            okolicy bez zbędnych kosztów.
                        </p>
                    </section>

                    <div className={styles.desktopFormColumn}>
                        {children}
                    </div>
                </div>
            </main>

            <SiteFooter />
        </div>
    )
}
