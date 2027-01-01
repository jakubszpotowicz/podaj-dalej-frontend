import type {
    CategoryOption,
    ItemCondition,
    ListingMode,
    ListingStatus,
    LocationValue,
} from './types';

export type OffersSort = 'newest' | 'oldest' | 'title_asc';

export type CategoryFilter = 'all' | CategoryOption['id'];

export type ListingModeFilter = 'all' | ListingMode;

export interface OfferThumbnail {
    url: string;
    alt: string;
}

export interface OfferListItem {
    id: string;
    title: string;
    category: CategoryOption;
    condition: ItemCondition;
    mode: ListingMode;
    status: ListingStatus;
    location: Pick<LocationValue, 'label'>;
    thumbnail: OfferThumbnail;
    createdAt: string; // ISO 8601
    isFavorite?: boolean;
}

export interface OffersQuery {
    q?: string;
    location?: string;
    categoryId?: CategoryFilter;
    mode?: ListingModeFilter;
    sort?: OffersSort;
    page?: number;
    pageSize?: number;
}

export interface OffersResponse {
    items: OfferListItem[];
    totalCount: number;
    page: number;
    totalPages: number;
}

export const OFFER_CATEGORIES: CategoryOption[] = [
    { id: 'home-garden', label: 'Dom i ogród' },
    { id: 'electronics', label: 'Elektronika' },
    { id: 'sport', label: 'Sport' },
    { id: 'tools', label: 'Narzędzia' },
    { id: 'books', label: 'Książki' },
    { id: 'kids', label: 'Dla dzieci' },
    { id: 'hobby', label: 'Hobby' },
];

export const LISTING_MODE_LABELS: Record<ListingMode, string> = {
    give: 'Oddam za darmo',
    swap: 'Wymienię',
    rent: 'Wypożyczę',
};

export const ITEM_CONDITION_LABELS: Record<ItemCondition, string> = {
    new: 'Nowy',
    like_new: 'Jak nowy',
    good: 'Stan dobry',
    used: 'Używany',
    for_repair: 'Do naprawy',
};

export const OFFERS_SORT_LABELS: Record<OffersSort, string> = {
    newest: 'najnowsze',
    oldest: 'najstarsze',
    title_asc: 'A–Z',
};
