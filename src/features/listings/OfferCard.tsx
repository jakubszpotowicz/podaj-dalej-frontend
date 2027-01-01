import { Link } from 'react-router-dom';
import {
    ITEM_CONDITION_LABELS,
    LISTING_MODE_LABELS,
    type OfferListItem,
} from './offersList.types';
import styles from './OfferCard.module.css';

interface OfferCardProps {
    offer: OfferListItem;
    onToggleFavorite?: (offerId: string) => void;
}

export function OfferCard({ offer, onToggleFavorite }: OfferCardProps) {
    const modeClass = styles[offer.mode] ?? '';

    return (
        <article className={styles.card}>
            <div className={styles.media}>
                <img
                    src={offer.thumbnail.url}
                    alt={offer.thumbnail.alt || offer.title}
                    className={styles.image}
                    loading="lazy"
                />

                <span className={`${styles.badge} ${modeClass}`}>
                    {LISTING_MODE_LABELS[offer.mode]}
                </span>

                {onToggleFavorite && (
                    <button
                        type="button"
                        className={styles.favoriteButton}
                        aria-pressed={Boolean(offer.isFavorite)}
                        aria-label={
                            offer.isFavorite
                                ? `Usuń ${offer.title} z ulubionych`
                                : `Dodaj ${offer.title} do ulubionych`
                        }
                        onClick={() => onToggleFavorite(offer.id)}
                    >
                        {offer.isFavorite ? '♥' : '♡'}
                    </button>
                )}
            </div>

            <div className={styles.body}>
                <span className={styles.category}>{offer.category.label}</span>
                <h3 className={styles.title}>{offer.title}</h3>

                <div className={styles.meta}>
                    <span>{ITEM_CONDITION_LABELS[offer.condition]}</span>
                    <span>{offer.location.label}</span>
                </div>

                <Link to={`/offers/${offer.id}`} className={`${styles.button} ${styles.primary} ${styles.cta}`}>
                    Zobacz ogłoszenie
                </Link>
            </div>
        </article>
    );
}
