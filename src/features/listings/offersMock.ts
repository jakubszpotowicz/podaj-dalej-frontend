import {
    OFFER_CATEGORIES,
    type OfferListItem,
    type OffersQuery,
    type OffersResponse,
} from './offersList.types';

const categoryById = (id: string) =>
    OFFER_CATEGORIES.find((cat) => cat.id === id) ?? { id, label: id };

export const MOCK_OFFERS: OfferListItem[] = [
    {
        id: 'offer-1',
        title: 'Wiertarka udarowa Bosch',
        category: categoryById('tools'),
        condition: 'like_new',
        mode: 'rent',
        status: 'active',
        location: { label: 'Wrocław' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Wiertarka',
            alt: 'Wiertarka udarowa Bosch',
        },
        createdAt: '2026-12-28T10:00:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-2',
        title: 'Zestaw książek fantasy (1–4)',
        category: categoryById('books'),
        condition: 'good',
        mode: 'give',
        status: 'active',
        location: { label: 'Kraków' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Ksiazki',
            alt: 'Zestaw książek fantasy',
        },
        createdAt: '2026-12-27T14:30:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-3',
        title: 'Rower trekkingowy damski',
        category: categoryById('sport'),
        condition: 'good',
        mode: 'swap',
        status: 'active',
        location: { label: 'Gdańsk' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Rower',
            alt: 'Rower trekkingowy damski',
        },
        createdAt: '2026-12-26T09:15:00Z',
        isFavorite: true,
    },
    {
        id: 'offer-4',
        title: 'Monitor 24" IPS Full HD',
        category: categoryById('electronics'),
        condition: 'like_new',
        mode: 'rent',
        status: 'active',
        location: { label: 'Warszawa' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Monitor',
            alt: 'Monitor 24 cale IPS Full HD',
        },
        createdAt: '2026-12-25T18:20:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-5',
        title: 'Wózek spacerowy składany',
        category: categoryById('kids'),
        condition: 'used',
        mode: 'give',
        status: 'active',
        location: { label: 'Poznań' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Wozek',
            alt: 'Wózek spacerowy składany',
        },
        createdAt: '2026-12-24T11:05:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-6',
        title: 'Sztaluga malarska drewniana',
        category: categoryById('hobby'),
        condition: 'like_new',
        mode: 'swap',
        status: 'active',
        location: { label: 'Łódź' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Sztaluga',
            alt: 'Sztaluga malarska drewniana',
        },
        createdAt: '2026-12-23T16:40:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-7',
        title: 'Kosiarka ręczna bębnowa',
        category: categoryById('home-garden'),
        condition: 'used',
        mode: 'rent',
        status: 'active',
        location: { label: 'Złotoryja' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Kosiarka',
            alt: 'Kosiarka ręczna bębnowa',
        },
        createdAt: '2026-12-22T08:00:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-8',
        title: 'Konsola retro + 2 pady',
        category: categoryById('electronics'),
        condition: 'good',
        mode: 'swap',
        status: 'active',
        location: { label: 'Katowice' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Konsola',
            alt: 'Konsola retro z dwoma padami',
        },
        createdAt: '2026-12-21T12:10:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-9',
        title: 'Namiot 3-osobowy',
        category: categoryById('sport'),
        condition: 'new',
        mode: 'rent',
        status: 'active',
        location: { label: 'Szczecin' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Namiot',
            alt: 'Namiot 3-osobowy',
        },
        createdAt: '2026-12-20T15:50:00Z',
        isFavorite: false,
    },
    {
        id: 'offer-draft-1',
        title: 'Szkic ogłoszenia – nie powinien być widoczny',
        category: categoryById('books'),
        condition: 'good',
        mode: 'give',
        status: 'draft',
        location: { label: 'Wrocław' },
        thumbnail: {
            url: 'https://placehold.co/600x450/e6f4f3/065d62?text=Draft',
            alt: 'Szkic ogłoszenia',
        },
        createdAt: '2026-12-29T10:00:00Z',
    },
];

interface FetchOffersOptions {
    signal?: AbortSignal;
    delayMs?: number;
}

function delayWithSignal(ms: number, signal?: AbortSignal): Promise<void> {
    if (ms <= 0) return Promise.resolve();

    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new DOMException('Aborted', 'AbortError'));
            return;
        }

        const timer = window.setTimeout(() => {
            cleanup();
            resolve();
        }, ms);

        const onAbort = () => {
            window.clearTimeout(timer);
            cleanup();
            reject(new DOMException('Aborted', 'AbortError'));
        };

        const cleanup = () => signal?.removeEventListener('abort', onAbort);
        signal?.addEventListener('abort', onAbort, { once: true });
    });
}

export async function fetchOffersMock(
    query: OffersQuery,
    options: FetchOffersOptions = {},
): Promise<OffersResponse> {
    await delayWithSignal(options.delayMs ?? 150, options.signal);

    const q = (query.q ?? '').trim().toLowerCase();
    const location = (query.location ?? '').trim().toLowerCase();
    const categoryId = query.categoryId ?? 'all';
    const mode = query.mode ?? 'all';
    const sort = query.sort ?? 'newest';
    const pageSize = query.pageSize ?? 8;

    const filtered = MOCK_OFFERS.filter((item) => {
        if (item.status !== 'active') return false;
        if (categoryId !== 'all' && item.category.id !== categoryId) return false;
        if (mode !== 'all' && item.mode !== mode) return false;
        if (q && !item.title.toLowerCase().includes(q)) return false;
        if (
            location &&
            location !== 'cała polska' &&
            !item.location.label.toLowerCase().includes(location)
        ) {
            return false;
        }
        return true;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sort === 'title_asc') return a.title.localeCompare(b.title, 'pl');
        if (sort === 'oldest') return a.createdAt.localeCompare(b.createdAt);
        return b.createdAt.localeCompare(a.createdAt);
    });

    const totalCount = sorted.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const safePage = Math.min(Math.max(1, query.page ?? 1), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
        items: sorted.slice(start, start + pageSize),
        totalCount,
        page: safePage,
        totalPages,
    };
}
