import type {
    CategoryOption,
    ItemCondition,
    ListingFormValues,
    ListingMode,
    ListingStatus,
} from './types';

export const MIN_PHOTOS_PUBLISH = 1;
export const MIN_PHOTOS_DRAFT = 0;
export const MAX_PHOTOS = 8;
export const MAX_PHOTO_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_PHOTO_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
] as const;

export type AllowedPhotoMimeType = (typeof ALLOWED_PHOTO_TYPES)[number];

export const ITEM_CONDITION_LABELS: Record<ItemCondition, string> = {
    new: 'nowy',
    like_new: 'jak nowy',
    good: 'dobry',
    used: 'używany',
    for_repair: 'do naprawy',
};

export const ITEM_CONDITION_OPTIONS: Array<{
    value: ItemCondition;
    label: string;
}> = [
    { value: 'new', label: ITEM_CONDITION_LABELS.new },
    { value: 'like_new', label: ITEM_CONDITION_LABELS.like_new },
    { value: 'good', label: ITEM_CONDITION_LABELS.good },
    { value: 'used', label: ITEM_CONDITION_LABELS.used },
    { value: 'for_repair', label: ITEM_CONDITION_LABELS.for_repair },
];

export interface SharingModeMeta {
    value: ListingMode;
    title: string;
    description: string;
    tokenVar: string;
}

export const SHARING_MODE_OPTIONS: SharingModeMeta[] = [
    {
        value: 'give',
        title: 'Oddam za darmo',
        description: 'Przekaż bezpłatnie',
        tokenVar: '--color-mode-give',
    },
    {
        value: 'swap',
        title: 'Wymienię',
        description: 'Zamień na inną rzecz',
        tokenVar: '--color-mode-swap',
    },
    {
        value: 'rent',
        title: 'Wypożyczę',
        description: 'Udostępnij na określony czas',
        tokenVar: '--color-mode-rent',
    },
];

export const LISTING_STATUS_LABELS: Record<ListingStatus, string> = {
    draft: 'Szkic',
    active: 'Aktywna',
    paused: 'Wstrzymana',
    deleted: 'Usunięta',
};

export const APPROX_LOCATION_PRIVACY_NOTE =
    'Publicznie pokazywana jest przybliżona pozycja (~200 m).';

export const DEFAULT_CATEGORIES: CategoryOption[] = [
    { id: 'electronics', label: 'Elektronika' },
    { id: 'home', label: 'Dom i ogród' },
    { id: 'furniture', label: 'Meble' },
    { id: 'sport', label: 'Sport i rekreacja' },
    { id: 'kids', label: 'Dziecko' },
    { id: 'books', label: 'Książki i media' },
    { id: 'tools', label: 'Narzędzia' },
    { id: 'other', label: 'Inne' },
];

export const EMPTY_LISTING_FORM_VALUES: ListingFormValues = {
    title: '',
    description: '',
    categoryId: '',
    condition: '',
    existingPhotos: [],
    newPhotos: [],
    location: {
        label: '',
        source: 'address',
    },
    mode: 'give',
    swapDescription: '',
    swapCategories: [],
    rentalRanges: [],
};
