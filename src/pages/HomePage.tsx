import { useEffect, useRef, useState } from 'react';
import { SiteFooter } from '../components/layout/SiteFooter';
import { CategoryBar } from '../features/listings/CategoryBar';
import { HeroBanner } from '../features/listings/HeroBanner';
import { OfferCard } from '../features/listings/OfferCard';
import { OffersPagination } from '../features/listings/OffersPagination';
import { OffersSearchBar } from '../features/listings/OffersSearchBar';
import { fetchOffersMock } from '../features/listings/offersMock';
import {
    LISTING_MODE_LABELS,
    OFFERS_SORT_LABELS,
    type ListingModeFilter,
    type OfferListItem,
    type OffersSort,
} from '../features/listings/offersList.types';
import type { ListingMode } from '../features/listings/types';
import { useOffersQuery } from '../hooks/useOffersQuery';
import styles from './HomePage.module.css';

const MODE_FILTERS: ListingModeFilter[] = ['all', 'give', 'swap', 'rent'];
const SORT_OPTIONS: OffersSort[] = ['newest', 'oldest', 'title_asc'];

export default function HomePage() {
    const {
        query,
        searchInput,
        setSearchInput,
        locationInput,
        setLocationInput,
        setCategoryId,
        setMode,
        setSort,
        setPage,
        submitSearch,
        resetFilters,
        hasActiveFilters,
    } = useOffersQuery({ pageSize: 8, debounceMs: 350 });

    const catalogRef = useRef<HTMLElement | null>(null);

    const [offers, setOffers] = useState<OfferListItem[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loadedQueryKey, setLoadedQueryKey] = useState<string | null>(null);
    const [requestError, setRequestError] = useState<{
        queryKey: string;
        message: string;
    } | null>(null);

    const queryKey = JSON.stringify(query);
    const loading = loadedQueryKey !== queryKey;

    const error =
        requestError?.queryKey === queryKey ? requestError.message : null;
    useEffect(() => {
        const controller = new AbortController();



        fetchOffersMock(query, { signal: controller.signal, delayMs: 180 })
            .then((response) => {
                if (controller.signal.aborted) return;

                setOffers(response.items);
                setTotalCount(response.totalCount);
                setTotalPages(response.totalPages);
                setLoadedQueryKey(queryKey);
            })
            .catch((err: unknown) => {
                if (controller.signal.aborted) return;

                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }

                setRequestError({
                    queryKey,
                    message: 'Nie udało się pobrać listy ogłoszeń. Spróbuj ponownie.',
                });
                setLoadedQueryKey(queryKey);
            });

        return () => controller.abort();
    }, [query, queryKey]);

    const handleToggleFavorite = (offerId: string) => {
        setOffers((prev) =>
            prev.map((item) =>
                item.id === offerId ? { ...item, isFavorite: !item.isFavorite } : item,
            ),
        );
    };

    const handleBrowseClick = () => {
        catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const getModeLabel = (mode: ListingModeFilter) =>
        mode === 'all' ? 'Wszystkie ogłoszenia' : LISTING_MODE_LABELS[mode as ListingMode];

    return (
        <>
            <CategoryBar
                value={query.categoryId ?? 'all'}
                disabled={loading}
                onChange={setCategoryId}
            />

            <main className={styles.page}>
                <HeroBanner onBrowseClick={handleBrowseClick} />

                <OffersSearchBar
                    queryValue={searchInput}
                    locationValue={locationInput}
                    disabled={loading}
                    onQueryChange={setSearchInput}
                    onLocationChange={setLocationInput}
                    onSubmit={() => submitSearch()}
                />

                <section ref={catalogRef} className={styles.section} aria-busy={loading}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Odkryj przedmioty</h2>

                        <button
                            type="button"
                            className={styles.resetLink}
                            disabled={loading || !hasActiveFilters}
                            onClick={resetFilters}
                        >
                            Wyczyść filtry
                        </button>
                    </div>

                    <div className={styles.chipsRow} role="group" aria-label="Sposób udostępnienia">
                        {MODE_FILTERS.map((mode) => {
                            const isActive = (query.mode ?? 'all') === mode;
                            return (
                                <button
                                    key={mode}
                                    type="button"
                                    disabled={loading}
                                    aria-pressed={isActive}
                                    className={`${styles.chip} ${isActive ? styles.chipActive : ''}`}
                                    onClick={() => setMode(mode)}
                                >
                                    {getModeLabel(mode)}
                                </button>
                            );
                        })}
                    </div>

                    <div className={styles.toolbar}>
                        <p className={styles.count} aria-live="polite">
                            {totalCount} ogłoszeń
                        </p>

                        <label className={styles.sortControl}>
                            <span className={styles.sortText}>Sortuj:</span>
                            <select
                                className={styles.sortSelect}
                                value={query.sort ?? 'newest'}
                                disabled={loading}
                                onChange={(e) => setSort(e.target.value as OffersSort)}
                            >
                                {SORT_OPTIONS.map((option) => (
                                    <option key={option} value={option}>
                                        {OFFERS_SORT_LABELS[option]}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {error && (
                        <p className={styles.feedbackError} role="alert">
                            {error}
                        </p>
                    )}

                    {loading && (
                        <div className={styles.grid} aria-hidden="true">
                            {Array.from({ length: query.pageSize ?? 8 }).map((_, index) => (
                                <div key={index} className={styles.skeletonCard} />
                            ))}
                        </div>
                    )}

                    {!loading && !error && offers.length === 0 && (
                        <div className={styles.emptyBox}>
                            <p className={styles.feedback}>
                                Brak ogłoszeń spełniających wybrane kryteria.
                            </p>
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    className={styles.resetLink}
                                    onClick={resetFilters}
                                >
                                    Wyczyść filtry
                                </button>
                            )}
                        </div>
                    )}

                    {!loading && !error && offers.length > 0 && (
                        <div className={styles.grid}>
                            {offers.map((offer) => (
                                <OfferCard
                                    key={offer.id}
                                    offer={offer}
                                    onToggleFavorite={handleToggleFavorite}
                                />
                            ))}
                        </div>
                    )}

                    <OffersPagination
                        page={query.page ?? 1}
                        totalPages={totalPages}
                        disabled={loading}
                        onPageChange={setPage}
                    />
                </section>
            </main>

            <SiteFooter />
        </>
    );
}
