import styles from './OffersPagination.module.css';

interface OffersPaginationProps {
    page: number;
    totalPages: number;
    disabled?: boolean;
    onPageChange: (page: number) => void;
}

export function OffersPagination({
                                     page,
                                     totalPages,
                                     disabled = false,
                                     onPageChange,
                                 }: OffersPaginationProps) {
    if (totalPages <= 1) return null;

    const canPrev = page > 1 && !disabled;
    const canNext = page < totalPages && !disabled;

    return (
        <nav className={styles.pagination} aria-label="Paginacja wyników">
            <button
                type="button"
                disabled={!canPrev}
                className={`${styles.button} ${styles.secondary}`}
                onClick={() => onPageChange(page - 1)}
            >
                Poprzednia
            </button>

            <span className={styles.status} aria-live="polite">
                Strona {page} z {totalPages}
            </span>

            <button
                type="button"
                disabled={!canNext}
                className={`${styles.button} ${styles.secondary}`}
                onClick={() => onPageChange(page + 1)}
            >
                Następna
            </button>
        </nav>
    );
}
