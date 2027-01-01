import type { FormEvent } from 'react';
import styles from './OffersSearchBar.module.css';

interface OffersSearchBarProps {
    queryValue: string;
    locationValue: string;
    onQueryChange: (value: string) => void;
    onLocationChange: (value: string) => void;
    onSubmit: () => void;
    disabled?: boolean;
}

export function OffersSearchBar({
                                    queryValue,
                                    locationValue,
                                    onQueryChange,
                                    onLocationChange,
                                    onSubmit,
                                    disabled = false,
                                }: OffersSearchBarProps) {
    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        onSubmit();
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit} role="search">
            <div className={`${styles.wrapper} ${styles.queryField}`}>
                <label htmlFor="offers-search-query" className={styles.label}>
                    Nazwa przedmiotu
                </label>
                <div className={styles.field}>
                    <input
                        id="offers-search-query"
                        type="search"
                        className={styles.input}
                        value={queryValue}
                        disabled={disabled}
                        placeholder="Szukaj przedmiotów"
                        onChange={(e) => onQueryChange(e.target.value)}
                    />
                </div>
            </div>

            <div className={`${styles.wrapper} ${styles.locationField}`}>
                <label htmlFor="offers-search-location" className={styles.label}>
                    Lokalizacja
                </label>
                <div className={styles.field}>
                    <input
                        id="offers-search-location"
                        type="text"
                        className={styles.input}
                        value={locationValue}
                        disabled={disabled}
                        placeholder="Cała Polska"
                        onChange={(e) => onLocationChange(e.target.value)}
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={disabled}
                className={styles.submit}
            >
                Szukaj
            </button>
        </form>
    );
}
