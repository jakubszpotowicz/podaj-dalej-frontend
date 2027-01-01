import styles from './HeroBanner.module.css';

interface HeroBannerProps {
    onBrowseClick: () => void;
}

export function HeroBanner({ onBrowseClick }: HeroBannerProps) {
    return (
        <section className={styles.hero} aria-label="Wprowadzenie">
            <div className={styles.content}>
                <span className={styles.eyebrow}>TWOJE LOKALNE OGŁOSZENIA</span>
                <h1 className={styles.title}>
                    Nie potrzebujesz?
                    <br />
                    Podaj dalej.
                </h1>
                <p className={styles.subtitle}>
                    Oddawaj, wymieniaj i wypożyczaj rzeczy od osób w swojej okolicy.
                </p>
                <button
                    type="button"
                    className={styles.cta}
                    onClick={onBrowseClick}
                >
                    Przeglądaj ogłoszenia
                </button>
            </div>

            <div className={styles.mediaGrid} aria-hidden="true">
                <div className={styles.tileMain} />
                <div className={styles.imageColumn}>
                    <div className={styles.tile} />
                    <div className={styles.tile} />
                </div>
            </div>
        </section>
    );
}
