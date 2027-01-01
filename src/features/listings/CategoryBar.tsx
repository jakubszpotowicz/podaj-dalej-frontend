import { OFFER_CATEGORIES, type CategoryFilter } from './offersList.types';
import styles from './CategoryBar.module.css';

interface CategoryBarProps {
    value: CategoryFilter;
    onChange: (categoryId: CategoryFilter) => void;
    disabled?: boolean;
}

export function CategoryBar({ value, onChange, disabled = false }: CategoryBarProps) {
    return (
        <div className={styles.wrapper}>
            <nav className={styles.bar} aria-label="Kategorie ogłoszeń">
                <button
                    type="button"
                    disabled={disabled}
                    aria-pressed={value === 'all'}
                    className={`${styles.item} ${value === 'all' ? styles.active : ''}`}
                    onClick={() => onChange('all')}
                >
                    Wszystkie
                </button>

                {OFFER_CATEGORIES.map((category) => {
                    const isActive = value === category.id;
                    return (
                        <button
                            key={category.id}
                            type="button"
                            disabled={disabled}
                            aria-pressed={isActive}
                            className={`${styles.item} ${isActive ? styles.active : ''}`}
                            onClick={() => onChange(category.id)}
                        >
                            {category.label}
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}
