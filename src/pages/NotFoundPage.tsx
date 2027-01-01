import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
    return (
        <main className={styles.notFound}>
            <section className={styles.card}>
                <div className={styles.top}>
                    <Link
                        to="/"
                        className={styles.brandLogo}
                        aria-label="Podaj Dalej - strona główna"
                    >
                        <span className={styles.brandLogoFirst}>podaj</span><span className={styles.brandLogoSecond}>dalej</span>
                    </Link>

                    <span className={styles.badge}>
                        Błąd 404
                    </span>
                </div>

                <div className={styles.content}>
                    <p className={styles.errorCode}>404</p>

                    <p className={styles.eyebrow}>
                        Ups! Coś poszło nie tak
                    </p>

                    <h1 className={styles.title}>
                        Wygląda na to, że ten przedmiot już gdzieś sobie poszedł.
                    </h1>

                    <p className={styles.desc}>
                        Nie możemy znaleźć tej strony. Możliwe, że ogłoszenie
                        zostało usunięte, wygasło lub adres zawiera literówkę.
                        Ale spokojnie – mnóstwo innych rzeczy wciąż czeka na
                        drugie życie!
                    </p>

                    <div className={styles.actions}>
                        <Link
                            to="/"
                            className={`${styles.btn} ${styles.btnPrimary}`}
                        >
                            Przeglądaj przedmioty
                        </Link>

                        <Link
                            to="/offers/new"
                            className={`${styles.btn} ${styles.btnSecondary}`}
                        >
                            + Dodaj przedmiot
                        </Link>
                    </div>
                </div>

                <div className={styles.bottomText}>
                    podajdalej · Daj rzeczom drugie życie
                </div>
            </section>
        </main>
    )
}
