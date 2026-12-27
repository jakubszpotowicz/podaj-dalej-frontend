import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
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

            <footer className={styles.desktopFooter}>
                <div className={styles.desktopFooterInner}>
                    <div className={styles.footerTop}>
                        <div className={styles.footerBrand}>
                            <BrandLogo />
                            <p className={styles.footerDescription}>
                                Miejsce, w którym możesz oddawać, wymieniać i
                                wypożyczać przedmioty. Prościej, bliżej i po swojemu.
                            </p>
                        </div>

                        <div className={styles.footerColumns}>
                            <nav
                                className={styles.footerColumn}
                                aria-label="Platforma"
                            >
                                <h3 className={styles.footerColumnTitle}>Platforma</h3>
                                <Link to="/ogloszenia">Przeglądaj ogłoszenia</Link>
                                <Link to="/dodaj">Dodaj przedmiot</Link>
                                <Link to="/jak-to-dziala">Jak to działa?</Link>
                            </nav>

                            <nav
                                className={styles.footerColumn}
                                aria-label="Informacje"
                            >
                                <h3 className={styles.footerColumnTitle}>Informacje</h3>
                                <Link to="/regulamin">Regulamin</Link>
                                <Link to="/prywatnosc">Polityka prywatności</Link>
                                <Link to="/kontakt">Kontakt</Link>
                            </nav>
                        </div>
                    </div>

                    <div className={styles.footerBottom}>
                        <p className={styles.footerCopyright}>
                            © 2026 Podaj Dalej. Wszelkie prawa zastrzeżone.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
