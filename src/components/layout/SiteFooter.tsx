import { Link } from 'react-router-dom';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <Link
                            to="/"
                            className={styles.brandLogo}
                            aria-label="Podaj Dalej - strona główna"
                        >
                            <span className={styles.brandLogoFirst}>podaj</span>
                            <span className={styles.brandLogoSecond}>dalej</span>
                        </Link>

                        <p className={styles.description}>
                            Miejsce, w którym możesz oddawać, wymieniać i
                            wypożyczać przedmioty. Prościej, bliżej i po swojemu.
                        </p>
                    </div>

                    <div className={styles.columns}>
                        <nav
                            className={styles.column}
                            aria-label="Platforma"
                        >
                            <h3 className={styles.columnTitle}>Platforma</h3>
                            <Link to="/">Przeglądaj ogłoszenia</Link>
                            <Link to="/dodaj">Dodaj przedmiot</Link>
                            <Link to="/jak-to-dziala">Jak to działa?</Link>
                        </nav>

                        <nav
                            className={styles.column}
                            aria-label="Informacje"
                        >
                            <h3 className={styles.columnTitle}>Informacje</h3>
                            <Link to="/regulamin">Regulamin</Link>
                            <Link to="/prywatnosc">Polityka prywatności</Link>
                            <Link to="/kontakt">Kontakt</Link>
                        </nav>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © 2026 Podaj Dalej. Wszelkie prawa zastrzeżone.
                    </p>
                </div>
            </div>
        </footer>
    );
}
