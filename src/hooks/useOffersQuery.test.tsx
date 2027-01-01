
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { useOffersQuery } from './useOffersQuery';

function createWrapper(initialEntry = '/') {
    return function Wrapper({ children }: { children: React.ReactNode }) {
        return (
            <MemoryRouter initialEntries={[initialEntry]}>
                {children}
            </MemoryRouter>
        );
    };
}

describe('useOffersQuery', () => {
    it('uses default values when URL has no filters', () => {
        const { result } = renderHook(() => useOffersQuery(), {
            wrapper: createWrapper(),
        });

        expect(result.current.query).toMatchObject({
            q: '',
            location: '',
            categoryId: 'all',
            mode: 'all',
            sort: 'newest',
            page: 1,
            pageSize: 8,
        });
    });

    it('reads filters from URL', () => {
        const { result } = renderHook(() => useOffersQuery(), {
            wrapper: createWrapper(
                '/?q=rower&location=Wrocław&category=sport&mode=swap&sort=oldest&page=2',
            ),
        });

        expect(result.current.query).toMatchObject({
            q: 'rower',
            location: 'Wrocław',
            categoryId: 'sport',
            mode: 'swap',
            sort: 'oldest',
            page: 2,
        });
    });

    it('falls back to defaults for invalid URL parameters', () => {
        const { result } = renderHook(() => useOffersQuery(), {
            wrapper: createWrapper(
                '/?category=invalid&mode=invalid&sort=invalid&page=-1',
            ),
        });

        expect(result.current.query).toMatchObject({
            categoryId: 'all',
            mode: 'all',
            sort: 'newest',
            page: 1,
        });
    });

    it('updates category in URL and resets pagination', () => {
        const wrapper = createWrapper('/?page=3');

        const { result } = renderHook(
            () => {
                const offers = useOffersQuery();
                const location = useLocation();

                return { offers, location };
            },
            { wrapper },
        );

        act(() => {
            result.current.offers.setCategoryId('sport');
        });

        expect(result.current.location.search).toContain('category=sport');
        expect(result.current.location.search).not.toContain('page=3');
    });
    it('updates URL after debounce when search input changes', async () => {
        const { result } = renderHook(
            () => {
                const offers = useOffersQuery({ debounceMs: 350 });
                const location = useLocation();

                return { offers, location };
            },
            { wrapper: createWrapper() },
        );

        vi.useFakeTimers();

        try {
            act(() => {
                result.current.offers.setSearchInput('rower');
            });

            expect(result.current.location.search).toBe('');

            await act(async () => {
                await vi.advanceTimersByTimeAsync(350);
            });

            expect(result.current.location.search).toContain('q=rower');
        } finally {
            vi.useRealTimers();
        }
    });

    it('resets all filters and pagination', () => {
        const { result } = renderHook(
            () => {
                const offers = useOffersQuery();
                const location = useLocation();

                return { offers, location };
            },
            {
                wrapper: createWrapper(
                    '/?q=rower&location=Wrocław&category=sport&mode=swap&page=3',
                ),
            },
        );

        act(() => {
            result.current.offers.resetFilters();
        });

        expect(result.current.location.search).toBe('');
        expect(result.current.offers.searchInput).toBe('');
        expect(result.current.offers.locationInput).toBe('');
    });
});
