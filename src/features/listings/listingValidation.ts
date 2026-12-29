import {
    ALLOWED_PHOTO_TYPES,
    MAX_PHOTOS,
    MAX_PHOTO_SIZE_BYTES,
    MIN_PHOTOS_DRAFT,
    MIN_PHOTOS_PUBLISH,
} from './constants';
import type {
    DateRange,
    FormSubmitMode,
    ListingFormErrors,
    ListingFormValues,
    ListingPayload,
    ListingValidationResult,
    LocationValue,
} from './types';

const PL_DATE_REGEX = /^(\d{2})\.(\d{2})\.(\d{4})$/;
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Parsuje datę w formacie dd.mm.rrrr (z Figmy) do timestampu UTC (północ). */
export function parseDatePLToUtcDay(dateStr: string): number | null {
    const match = dateStr.trim().match(PL_DATE_REGEX);
    if (!match) return null;

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    const timestamp = Date.UTC(year, month - 1, day);
    const check = new Date(timestamp);

    if (
        check.getUTCFullYear() !== year ||
        check.getUTCMonth() !== month - 1 ||
        check.getUTCDate() !== day
    ) {
        return null;
    }

    return timestamp;
}

/** Konwertuje dd.mm.rrrr -> YYYY-MM-DD (do wysyłki do API). */
export function parseDatePLToIso(dateStr: string): string | null {
    const match = dateStr.trim().match(PL_DATE_REGEX);
    if (!match) return null;
    if (parseDatePLToUtcDay(dateStr) === null) return null;

    const [, day, month, year] = match;
    return `${year}-${month}-${day}`;
}

/** Konwertuje YYYY-MM-DD (z API) -> dd.mm.rrrr (do formularza w edycji). */
export function formatDateIsoToPL(isoDate: string): string {
    const match = isoDate.trim().match(ISO_DATE_REGEX);
    if (!match) return isoDate;

    const [, year, month, day] = match;
    return `${day}.${month}.${year}`;
}

export function isValidLocation(location: LocationValue): boolean {
    const hasLabel = location.label.trim().length > 0;
    const hasCoords =
        typeof location.lat === 'number' &&
        Number.isFinite(location.lat) &&
        typeof location.lng === 'number' &&
        Number.isFinite(location.lng);

    return hasLabel || hasCoords;
}

export function validatePhotoFiles(files: File[]): string | undefined {
    for (const file of files) {
        if (
            !ALLOWED_PHOTO_TYPES.includes(
                file.type as (typeof ALLOWED_PHOTO_TYPES)[number],
            )
        ) {
            return `Nieobsługiwany format pliku "${file.name}". Dozwolone: JPEG, PNG, WebP.`;
        }
        if (file.size > MAX_PHOTO_SIZE_BYTES) {
            return `Plik "${file.name}" przekracza maksymalny rozmiar 10 MB.`;
        }
    }
    return undefined;
}

export function rangesOverlap(a: DateRange, b: DateRange): boolean {
    const aStart = parseDatePLToUtcDay(a.from);
    const aEnd = parseDatePLToUtcDay(a.to);
    const bStart = parseDatePLToUtcDay(b.from);
    const bEnd = parseDatePLToUtcDay(b.to);

    if (aStart === null || aEnd === null || bStart === null || bEnd === null) {
        return false;
    }

    return aStart <= bEnd && bStart <= aEnd;
}

function validateRentalRanges(
    ranges: DateRange[],
    blockedRanges: DateRange[],
    submitMode: FormSubmitMode,
    errors: ListingFormErrors,
): void {
    const itemErrors: Record<string, { from?: string; to?: string }> = {};
    const validRanges: DateRange[] = [];

    for (const range of ranges) {
        if (range.isLocked) {
            validRanges.push(range);
            continue;
        }

        const fromDay = parseDatePLToUtcDay(range.from);
        const toDay = parseDatePLToUtcDay(range.to);
        const currentError: { from?: string; to?: string } = {};

        if (!range.from.trim()) {
            if (submitMode === 'publish') currentError.from = 'Podaj datę początkową.';
        } else if (fromDay === null) {
            currentError.from = 'Użyj formatu dd.mm.rrrr.';
        }

        if (!range.to.trim()) {
            if (submitMode === 'publish') currentError.to = 'Podaj datę końcową.';
        } else if (toDay === null) {
            currentError.to = 'Użyj formatu dd.mm.rrrr.';
        }

        if (fromDay !== null && toDay !== null) {
            if (toDay < fromDay) {
                currentError.to =
                    'Data końcowa nie może być wcześniejsza niż początkowa.';
            } else {
                validRanges.push(range);
            }
        }

        if (currentError.from || currentError.to) {
            itemErrors[range.id] = currentError;
        }
    }

    if (Object.keys(itemErrors).length > 0) {
        errors.rentalRangeItems = itemErrors;
    }

    if (submitMode === 'publish' && ranges.length === 0) {
        errors.rentalRanges = 'Dodaj co najmniej jeden dostępny termin wypożyczenia.';
    }

    // Kolizja z zablokowanymi terminami (zaakceptowane wypożyczenia – FR-15)
    const allBlocked = [...blockedRanges, ...ranges.filter((r) => r.isLocked)];

    for (const range of validRanges) {
        if (range.isLocked) continue;
        const collidesWithLocked = allBlocked.some((blocked) =>
            rangesOverlap(range, blocked),
        );
        if (collidesWithLocked) {
            errors.rentalRanges =
                'Wybrany termin koliduje z zajętym terminem wypożyczenia.';
            break;
        }
    }

    // Kolizja między własnymi przedziałami użytkownika
    if (!errors.rentalRanges) {
        for (let i = 0; i < validRanges.length; i += 1) {
            for (let j = i + 1; j < validRanges.length; j += 1) {
                if (rangesOverlap(validRanges[i], validRanges[j])) {
                    errors.rentalRanges =
                        'Przedziały dat wypożyczenia nie mogą na siebie nachodzić.';
                    break;
                }
            }
            if (errors.rentalRanges) break;
        }
    }
}

export function validateListingForm(
    values: ListingFormValues,
    options: {
        submitMode: FormSubmitMode;
        blockedRanges?: DateRange[];
    },
): ListingValidationResult {
    const { submitMode, blockedRanges = [] } = options;
    const errors: ListingFormErrors = {};

    const trimmedTitle = values.title.trim();
    const trimmedDescription = values.description.trim();
    const totalPhotos = values.existingPhotos.length + values.newPhotos.length;

    const photoFileError = validatePhotoFiles(values.newPhotos);
    if (photoFileError) {
        errors.photos = photoFileError;
    } else if (totalPhotos > MAX_PHOTOS) {
        errors.photos = `Możesz dodać maksymalnie ${MAX_PHOTOS} zdjęć.`;
    } else if (submitMode === 'publish' && totalPhotos < MIN_PHOTOS_PUBLISH) {
        errors.photos = `Dodaj co najmniej ${MIN_PHOTOS_PUBLISH} zdjęcie.`;
    } else if (submitMode === 'draft' && totalPhotos < MIN_PHOTOS_DRAFT) {
        errors.photos = 'Niepoprawna liczba zdjęć.';
    }

    if (submitMode === 'publish') {
        if (!trimmedTitle) {
            errors.title = 'Podaj nazwę przedmiotu.';
        } else if (trimmedTitle.length < 3) {
            errors.title = 'Nazwa przedmiotu powinna mieć co najmniej 3 znaki.';
        }

        if (!trimmedDescription) {
            errors.description = 'Podaj opis przedmiotu.';
        }

        if (!values.categoryId) {
            errors.categoryId = 'Wybierz kategorię.';
        }

        if (!values.condition) {
            errors.condition = 'Wybierz stan przedmiotu.';
        }

        if (!isValidLocation(values.location)) {
            errors.location = 'Wskaż lokalizację pinezką na mapie lub podaj adres.';
        }

        if (values.mode === 'swap' && !values.swapDescription.trim()) {
            errors.swapDescription = 'Opisz, czego oczekujesz w zamian.';
        }
    } else if (trimmedTitle && trimmedTitle.length < 3) {
        errors.title = 'Nazwa przedmiotu powinna mieć co najmniej 3 znaki.';
    }

    if (values.mode === 'rent') {
        validateRentalRanges(values.rentalRanges, blockedRanges, submitMode, errors);
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
}

export function toListingPayload(
    values: ListingFormValues,
    submitMode: FormSubmitMode,
): ListingPayload {
    const base: ListingPayload = {
        title: values.title.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId,
        condition: values.condition || null,
        status: submitMode === 'draft' ? 'draft' : 'active',
        keptPhotoIds: values.existingPhotos.map((p) => p.id),
        newPhotos: values.newPhotos,
        location: {
            label: values.location.label.trim(),
            lat: values.location.lat,
            lng: values.location.lng,
            source: values.location.source,
        },
        mode: values.mode,
    };

    if (values.mode === 'swap') {
        base.swap = {
            description: values.swapDescription.trim(),
            categoryIds: values.swapCategories,
        };
    }

    if (values.mode === 'rent') {
        base.rental = {
            ranges: values.rentalRanges
                .filter((r) => !r.isLocked)
                .map(({ id, from, to }) => ({
                    id,
                    from: parseDatePLToIso(from) ?? from,
                    to: parseDatePLToIso(to) ?? to,
                })),
        };
    }

    return base;
}
