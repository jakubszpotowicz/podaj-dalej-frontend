export type ListingMode = 'give' | 'swap' | 'rent';

export type ItemCondition = 'new' | 'like_new' | 'good' | 'used' | 'for_repair';

export type ListingStatus = 'draft' | 'active' | 'paused' | 'deleted';

export type LocationSource = 'address' | 'pin';

export type FormSubmitMode = 'publish' | 'draft';

export interface CategoryOption {
    id: string;
    label: string;
}

export interface DateRange {
    id: string;
    /** Data w formacie: dd.mm.rrrr (np. 28.12.2026) */
    from: string;
    /** Data w formacie: dd.mm.rrrr (np. 31.12.2026) */
    to: string;
    /** Blokada z zaakceptowanego wypożyczenia (FR-15) */
    isLocked?: boolean;
}

export interface LocationValue {
    label: string;
    lat?: number;
    lng?: number;
    source: LocationSource;
}

export interface ExistingListingPhoto {
    id: string;
    url: string;
    alt?: string;
}

export interface ListingFormValues {
    title: string;
    description: string;
    categoryId: string;
    condition: ItemCondition | '';
    /** Istniejące zdjęcia z backendu (w trybie edycji) */
    existingPhotos: ExistingListingPhoto[];
    /** Nowe pliki wybrane przez użytkownika (przed uploadem) */
    newPhotos: File[];
    location: LocationValue;
    mode: ListingMode;
    /** Pola dla trybu 'swap' (FR-14) */
    swapDescription: string;
    swapCategories: string[];
    /** Pola dla trybu 'rent' (FR-15) */
    rentalRanges: DateRange[];
}

export interface ListingFormErrors {
    title?: string;
    description?: string;
    categoryId?: string;
    condition?: string;
    photos?: string;
    location?: string;
    mode?: string;
    swapDescription?: string;
    rentalRanges?: string;
    /** Błędy per konkretny przedział dat (klucz: DateRange.id) */
    rentalRangeItems?: Record<string, { from?: string; to?: string }>;
}

export interface ListingValidationResult {
    isValid: boolean;
    errors: ListingFormErrors;
}

export interface ListingPayload {
    title: string;
    description: string;
    categoryId: string;
    condition: ItemCondition | null;
    status: Extract<ListingStatus, 'draft' | 'active'>;
    keptPhotoIds: string[];
    newPhotoIds: string[];
    location: LocationValue;
    mode: ListingMode;
    swap?: {
        description: string;
        categoryIds: string[];
    };
    rental?: {
        ranges: Array<{ id: string; from: string; to: string }>;
    };
}
