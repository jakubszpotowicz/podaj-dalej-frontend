
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ListingMode } from '../features/listings/types';
import {
    OFFER_CATEGORIES,
    type CategoryFilter,
    type ListingModeFilter,
    type OffersQuery,
    type OffersSort,
} from '../features/listings/offersList.types';

const VALID_CATEGORY_IDS = new Set<string>(OFFER_CATEGORIES.map((c) => c.id));
const VALID_MODES = new Set<ListingMode>(['give', 'swap', 'rent']);
const VALID_SORTS = new Set<OffersSort>(['newest', 'oldest', 'title_asc']);

const DEFAULT_PAGE_SIZE = 8;
const DEFAULT_DEBOUNCE_MS = 350;

function parseCategory(value: string | null): CategoryFilter {
    if (!value || value === 'all') return 'all';
    return VALID_CATEGORY_IDS.has(value) ? value : 'all';
}

function parseMode(value: string | null): ListingModeFilter {
    if (!value || value === 'all') return 'all';
    return VALID_MODES.has(value as ListingMode) ? (value as ListingMode) : 'all';
}

function parseSort(value: string | null): OffersSort {
    if (value && VALID_SORTS.has(value as OffersSort)) {
        return value as OffersSort;
    }
    return 'newest';
}

function parsePage(value: string | null): number {
    const parsed = Number.parseInt(value ?? '1', 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export interface UseOffersQueryOptions {
    pageSize?: number;
    debounceMs?: number;
}

interface InputDraft {
    source: string;
    value: string;
}

export function useOffersQuery(options: UseOffersQueryOptions = {}) {
    const pageSize = options.pageSize ?? DEFAULT_PAGE_SIZE;
    const debounceMs = options.debounceMs ?? DEFAULT_DEBOUNCE_MS;

    const [searchParams, setSearchParams] = useSearchParams();

    const urlQuery = searchParams.get('q') ?? '';
    const urlLocation = searchParams.get('location') ?? '';
    const urlCategoryId = parseCategory(searchParams.get('category'));
    const urlMode = parseMode(searchParams.get('mode'));
    const urlSort = parseSort(searchParams.get('sort'));
    const urlPage = parsePage(searchParams.get('page'));

    const [searchDraft, setSearchDraft] = useState<InputDraft>({
        source: urlQuery,
        value: urlQuery,
    });

    const [locationDraft, setLocationDraft] = useState<InputDraft>({
        source: urlLocation,
        value: urlLocation,
    });

    const searchInput =
        searchDraft.source === urlQuery ? searchDraft.value : urlQuery;

    const locationInput =
        locationDraft.source === urlLocation
            ? locationDraft.value
            : urlLocation;

    const setSearchInput = useCallback(
        (value: string) => {
            setSearchDraft({ source: urlQuery, value });
        },
        [urlQuery],
    );

    const setLocationInput = useCallback(
        (value: string) => {
            setLocationDraft({ source: urlLocation, value });
        },
        [urlLocation],
    );

    const applyParamsPatch = useCallback(
        (
            patch: Record<string, string | null | undefined>,
            resetPage = true,
            replace = false,
        ) => {
            const next = new URLSearchParams(searchParams);

            Object.entries(patch).forEach(([key, value]) => {
                const trimmed = value?.trim() ?? '';

                if (!trimmed || trimmed === 'all') {
                    next.delete(key);
                } else {
                    next.set(key, trimmed);
                }
            });

            if (resetPage) {
                next.delete('page');
            }

            if (next.toString() === searchParams.toString()) {
                return;
            }

            setSearchParams(next, { replace });
        },
        [searchParams, setSearchParams],
    );

    useEffect(() => {
        const normalizedInput = searchInput.trim();

        if (normalizedInput === urlQuery) return;

        const timer = window.setTimeout(() => {
            applyParamsPatch({ q: normalizedInput || null }, true, true);
        }, debounceMs);

        return () => window.clearTimeout(timer);
    }, [searchInput, urlQuery, debounceMs, applyParamsPatch]);

    const setCategoryId = useCallback(
        (categoryId: CategoryFilter) => {
            applyParamsPatch({ category: categoryId }, true, false);
        },
        [applyParamsPatch],
    );

    const setMode = useCallback(
        (mode: ListingModeFilter) => {
            applyParamsPatch({ mode }, true, false);
        },
        [applyParamsPatch],
    );

    const setSort = useCallback(
        (sort: OffersSort) => {
            applyParamsPatch({ sort: sort === 'newest' ? null : sort }, true, false);
        },
        [applyParamsPatch],
    );

    const setPage = useCallback(
        (page: number) => {
            const safePage = Math.max(1, page);

            applyParamsPatch(
                { page: safePage === 1 ? null : String(safePage) },
                false,
                false,
            );
        },
        [applyParamsPatch],
    );

    const submitSearch = useCallback(
        (nextQuery?: string, nextLocation?: string) => {
            const q = (nextQuery ?? searchInput).trim();
            const loc = (nextLocation ?? locationInput).trim();

            if (nextQuery !== undefined) setSearchInput(nextQuery);
            if (nextLocation !== undefined) setLocationInput(nextLocation);

            applyParamsPatch(
                {
                    q: q || null,
                    location: loc || null,
                },
                true,
                false,
            );
        },
        [
            searchInput,
            locationInput,
            setSearchInput,
            setLocationInput,
            applyParamsPatch,
        ],
    );

    const resetFilters = useCallback(() => {
        setSearchDraft({ source: urlQuery, value: '' });
        setLocationDraft({ source: urlLocation, value: '' });

        if (searchParams.toString() === '') return;

        setSearchParams(new URLSearchParams(), { replace: false });
    }, [urlQuery, urlLocation, searchParams, setSearchParams]);

    const query: OffersQuery = useMemo(
        () => ({
            q: urlQuery,
            location: urlLocation,
            categoryId: urlCategoryId,
            mode: urlMode,
            sort: urlSort,
            page: urlPage,
            pageSize,
        }),
        [urlQuery, urlLocation, urlCategoryId, urlMode, urlSort, urlPage, pageSize],
    );

    const hasActiveFilters = Boolean(
        urlQuery ||
        urlLocation ||
        urlCategoryId !== 'all' ||
        urlMode !== 'all' ||
        urlSort !== 'newest',
    );

    return {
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
    };
}
