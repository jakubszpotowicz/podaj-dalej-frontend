import { useEffect, useRef, useState } from 'react'
import { CategoryBar } from '../features/listings/CategoryBar'
import { HeroBanner } from '../features/listings/HeroBanner'
import { OfferCard } from '../features/listings/OfferCard'
import { OffersPagination } from '../features/listings/OffersPagination'
import { OffersSearchBar } from '../features/listings/OffersSearchBar'
import { fetchOffersMock } from '../features/listings/offersMock'
import {
    LISTING_MODE_LABELS,
    OFFERS_SORT_LABELS,
    type ListingModeFilter,
    type OfferListItem,
    type OffersResponse,
    type OffersSort,
} from '../features/listings/offersList.types'
import type { ListingMode } from '../features/listings/types'
import { useOffersQuery } from '../hooks/useOffersQuery'
import styles from './HomePage.module.css'

interface LoadedOffers {
    requestKey: string
    response: OffersResponse
}

interface RequestFailure {
    requestKey: string
    message: string
}

const MODE_FILTERS: ListingModeFilter[] = ['all', 'give', 'swap', 'rent']
const SORT_OPTIONS: OffersSort[] = ['newest', 'oldest', 'title_asc']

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
    } = useOffersQuery({ pageSize: 8, debounceMs: 350 })

    const catalogRef = useRef<HTMLElement | null>(null)

    const [loadedOffers, setLoadedOffers] = useState<LoadedOffers | null>(null)
    const [requestFailure, setRequestFailure] = useState<RequestFailure | null>(null)
    const [retryCount, setRetryCount] = useState(0)

    const queryKey = JSON.stringify(query)
    const requestKey = `${queryKey}:${retryCount}`

    useEffect(() => {
        const controller = new AbortController()

        fetchOffersMock(query, {
            signal: controller.signal,
            delayMs: 180,
        })
            .then((response) => {
                if (controller.signal.aborted) return

                setLoadedOffers({
                    requestKey,
                    response,
                })
                setRequestFailure(null)
            })
            .catch((error: unknown) => {
                if (
                    controller.signal.aborted ||
                    (error instanceof Error && error.name === 'AbortError')
                ) {
                    return
                }

                setRequestFailure({
                    requestKey,
                    message: 'Nie udało się pobrać ofert. Spróbuj ponownie.',
                })
            })

        return () => controller.abort()
    }, [query, requestKey])

    const isCurrentQueryLoaded = loadedOffers?.requestKey === requestKey
    const hasCurrentRequestFailed = requestFailure?.requestKey === requestKey
    const isLoading = !isCurrentQueryLoaded && !hasCurrentRequestFailed

    const response = isCurrentQueryLoaded ? loadedOffers.response : null
    const offers: OfferListItem[] = response?.items ?? []

    const handleRetry = () => {
        setRetryCount((count) => count + 1)
    }

    const handleToggleFavorite = (offerId: string) => {
        setLoadedOffers((current) => {
            if (!current) return current

            return {
                ...current,
                response: {
                    ...current.response,
                    items: current.response.items.map((offer) =>
                        offer.id === offerId
                            ? { ...offer, isFavorite: !offer.isFavorite }
                            : offer,
                    ),
                },
            }
        })
    }

    const handleBrowseClick = () => {
        catalogRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
    }

    const getModeLabel = (mode: ListingModeFilter) =>
        mode === 'all'
            ? 'Wszystkie ogłoszenia'
            : LISTING_MODE_LABELS[mode as ListingMode]

    return (
        <>
            <CategoryBar
                value={query.categoryId ?? 'all'}
                disabled={isLoading}
                onChange={setCategoryId}
            />

            <main className={styles.page}>
                <HeroBanner onBrowseClick={handleBrowseClick} />

                <OffersSearchBar
                    queryValue={searchInput}
                    locationValue={locationInput}
                    disabled={isLoading}
                    onQueryChange={setSearchInput}
                    onLocationChange={setLocationInput}
                    onSubmit={() => submitSearch()}
                />

                <section
                    ref={catalogRef}
                    className={styles.section}
                    aria-busy={isLoading}
                >
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>
                            Odkryj przedmioty
                        </h2>

                        <button
                            type="button"
                            className={styles.resetLink}
                            disabled={isLoading || !hasActiveFilters}
                            onClick={resetFilters}
                        >
                            Wyczyść filtry
                        </button>
                    </div>

                    <div
                        className={styles.chipsRow}
                        role="group"
                        aria-label="Sposób udostępnienia"
                    >
                        {MODE_FILTERS.map((mode) => {
                            const isActive = (query.mode ?? 'all') === mode

                            return (
                                <button
                                    key={mode}
                                    type="button"
                                    disabled={isLoading}
                                    aria-pressed={isActive}
                                    className={`${styles.chip} ${
                                        isActive ? styles.chipActive : ''
                                    }`}
                                    onClick={() => setMode(mode)}
                                >
                                    {getModeLabel(mode)}
                                </button>
                            )
                        })}
                    </div>

                    <div className={styles.toolbar}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                Dostępne oferty
                            </h2>

                            {!isLoading && response && (
                                <span className={styles.count} aria-live="polite">
                                    {response.totalCount}{' '}
                                    {response.totalCount === 1
                                        ? 'oferta'
                                        : 'ofert'}
                                </span>
                            )}
                        </div>

                        <label className={styles.sortControl}>
                            <span className={styles.sortText}>Sortuj:</span>

                            <select
                                className={styles.sortSelect}
                                value={query.sort ?? 'newest'}
                                disabled={isLoading}
                                onChange={(event) =>
                                    setSort(event.target.value as OffersSort)
                                }
                            >
                                {SORT_OPTIONS.map((option) => (
                                    <option key={option} value={option}>
                                        {OFFERS_SORT_LABELS[option]}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {isLoading && (
                        <div role="status" aria-label="Ładowanie ofert">
                            <div className={styles.grid}>
                                {Array.from({ length: 8 }, (_, index) => (
                                    <div
                                        key={index}
                                        className={styles.skeletonCard}
                                    />
                                ))}
                            </div>
                            <p>Ładowanie ofert...</p>
                        </div>
                    )}

                    {!isLoading && hasCurrentRequestFailed && (
                        <div className={styles.feedbackError} role="alert">
                            <p>{requestFailure.message}</p>

                            <button type="button" onClick={handleRetry}>
                                Spróbuj ponownie
                            </button>
                        </div>
                    )}

                    {!isLoading &&
                        !hasCurrentRequestFailed &&
                        offers.length === 0 && (
                            <div className={styles.emptyBox}>
                                <h3>Nie znaleziono ofert</h3>
                                <p>
                                    Spróbuj zmienić wyszukiwanie lub wybrane
                                    filtry.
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

                    {!isLoading &&
                        !hasCurrentRequestFailed &&
                        offers.length > 0 &&
                        response && (
                            <>
                                <div className={styles.grid}>
                                    {offers.map((offer) => (
                                        <OfferCard
                                            key={offer.id}
                                            offer={offer}
                                            onToggleFavorite={handleToggleFavorite}
                                        />
                                    ))}
                                </div>

                                <OffersPagination
                                    page={response.page}
                                    totalPages={response.totalPages}
                                    onPageChange={setPage}
                                />
                            </>
                        )}
                </section>
            </main>
        </>
    )
}
