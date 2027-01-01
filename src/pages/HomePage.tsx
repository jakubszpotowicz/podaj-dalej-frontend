
import { useEffect, useState } from 'react'
import { OfferCard } from '../features/listings/OfferCard'
import { OffersPagination } from '../features/listings/OffersPagination'
import { fetchOffersMock } from '../features/listings/offersMock'
import {
    LISTING_MODE_LABELS,
    OFFER_CATEGORIES,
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

const LISTING_MODES: ListingMode[] = ['give', 'swap', 'rent']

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
                setLoadedOffers({
                    requestKey,
                    response,
                })
            })
            .catch((error: unknown) => {
                if (error instanceof Error && error.name === 'AbortError') {
                    return
                }

                setRequestFailure({
                    requestKey,
                    message: 'Nie udało się pobrać ofert. Spróbuj ponownie.',
                })
            })

        return () => {
            controller.abort()
        }
    }, [query, requestKey])

    const isCurrentQueryLoaded = loadedOffers?.requestKey === requestKey
    const hasCurrentRequestFailed = requestFailure?.requestKey === requestKey

    const isLoading = !isCurrentQueryLoaded && !hasCurrentRequestFailed

    const response = isCurrentQueryLoaded
        ? loadedOffers.response
        : null

    const offers: OfferListItem[] = response?.items ?? []

    const handleRetry = () => {
        setRetryCount((count) => count + 1)
    }

    return (
        <div className={styles.page}>
            <section className={styles.section}>
                <div>
                    <h1 className={styles.sectionTitle}>
                        Znajdź coś dla siebie
                    </h1>
                    <p>
                        Podaj dalej rzeczy, których już nie potrzebujesz.
                    </p>
                </div>

                <form
                    onSubmit={(event) => {
                        event.preventDefault()
                        submitSearch()
                    }}
                >
                    <label>
                        Czego szukasz?
                        <input
                            type="search"
                            value={searchInput}
                            onChange={(event) => setSearchInput(event.target.value)}
                            placeholder="Wpisz nazwę przedmiotu"
                        />
                    </label>

                    <label>
                        Lokalizacja
                        <input
                            type="text"
                            value={locationInput}
                            onChange={(event) => setLocationInput(event.target.value)}
                            placeholder="Wpisz miejscowość"
                        />
                    </label>

                    <button type="submit">
                        Szukaj
                    </button>
                </form>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>
                        Kategorie
                    </h2>

                    <button
                        type="button"
                        className={styles.resetLink}
                        onClick={resetFilters}
                        disabled={!hasActiveFilters}
                    >
                        Wyczyść filtry
                    </button>
                </div>

                <div className={styles.chipsRow}>
                    <button
                        type="button"
                        className={`${styles.chip} ${
                            query.categoryId === 'all' ? styles.chipActive : ''
                        }`}
                        aria-pressed={query.categoryId === 'all'}
                        onClick={() => setCategoryId('all')}
                    >
                        Wszystkie
                    </button>

                    {OFFER_CATEGORIES.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            className={`${styles.chip} ${
                                query.categoryId === category.id
                                    ? styles.chipActive
                                    : ''
                            }`}
                            aria-pressed={query.categoryId === category.id}
                            onClick={() => setCategoryId(category.id)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>
                        Sposób udostępnienia
                    </h2>
                </div>

                <div className={styles.chipsRow}>
                    <button
                        type="button"
                        className={`${styles.chip} ${
                            query.mode === 'all' ? styles.chipActive : ''
                        }`}
                        aria-pressed={query.mode === 'all'}
                        onClick={() => setMode('all')}
                    >
                        Wszystkie
                    </button>

                    {LISTING_MODES.map((mode) => (
                        <button
                            key={mode}
                            type="button"
                            className={`${styles.chip} ${
                                query.mode === mode ? styles.chipActive : ''
                            }`}
                            aria-pressed={query.mode === mode}
                            onClick={() => setMode(mode)}
                        >
                            {LISTING_MODE_LABELS[mode]}
                        </button>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.toolbar}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>
                            Dostępne oferty
                        </h2>

                        {!isLoading && !hasCurrentRequestFailed && response && (
                            <span className={styles.count}>
                                {response.totalCount}{' '}
                                {response.totalCount === 1 ? 'oferta' : 'ofert'}
                            </span>
                        )}
                    </div>

                    <label className={styles.sortControl}>
                        <span className={styles.sortText}>
                            Sortuj:
                        </span>

                        <select
                            className={styles.sortSelect}
                            value={query.sort ?? 'newest'}
                            onChange={(event) =>
                                setSort(event.target.value as OffersSort)
                            }
                        >
                            <option value="newest">Najnowsze</option>
                            <option value="oldest">Najstarsze</option>
                            <option value="title_asc">Nazwa A–Z</option>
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

                        <button
                            type="button"
                            onClick={handleRetry}
                        >
                            Spróbuj ponownie
                        </button>
                    </div>
                )}

                {!isLoading && !hasCurrentRequestFailed && offers.length === 0 && (
                    <div className={styles.emptyBox}>
                        <h3>Nie znaleziono ofert</h3>
                        <p>
                            Spróbuj zmienić wyszukiwanie lub wybrane filtry.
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

                {!isLoading && !hasCurrentRequestFailed && offers.length > 0 && response && (
                    <>
                        <div className={styles.grid}>
                            {offers.map((offer) => (
                                <OfferCard
                                    key={offer.id}
                                    offer={offer}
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
        </div>
    )
}
