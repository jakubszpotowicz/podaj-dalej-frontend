import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Textarea';

import {
    DEFAULT_CATEGORIES,
    EMPTY_LISTING_FORM_VALUES,
    ITEM_CONDITION_OPTIONS,
} from './constants';
import { LocationPicker } from './LocationPicker';
import { PhotoUploader } from './PhotoUploader';
import {
    SharingModeDetailsSection,
    SharingModeSection,
} from './SharingModeSection';
import {
    toListingPayload,
    validateListingForm,
} from './listingValidation';
import type {
    DateRange,
    FormSubmitMode,
    ListingFormErrors,
    ListingFormValues,
    ListingPayload,
} from './types';
import styles from './ListingForm.module.css';
import { uploadPhotos } from '../../services/photos.api';

interface ListingFormProps {
    initialValues?: ListingFormValues;
    formMode?: 'create' | 'edit';
    onSubmit?: (payload: ListingPayload) => void | Promise<void>;
    onGeocode?: (
        query: string,
    ) => Promise<{ lat: number; lng: number; label?: string } | null>;
}

const createDefaultRentalRange = (): DateRange => ({
    id: `range-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    from: '',
    to: '',
});

const prepareInitialValues = (
    values: ListingFormValues,
): ListingFormValues => {
    if (values.mode === 'rent' && values.rentalRanges.length === 0) {
        return {
            ...values,
            rentalRanges: [createDefaultRentalRange()],
        };
    }

    return values;
};

export function ListingForm({
                                initialValues = EMPTY_LISTING_FORM_VALUES,
                                formMode = 'create',
                                onSubmit,
                                onGeocode,
                            }: ListingFormProps) {
    const [values, setValues] = useState<ListingFormValues>(() =>
        prepareInitialValues(initialValues),
    );

    const [errors, setErrors] = useState<ListingFormErrors>({});
    const [photoError, setPhotoError] = useState<string>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState('');

    const updateField = <K extends keyof ListingFormValues>(
        field: K,
        value: ListingFormValues[K],
    ) => {
        setValues((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: undefined,
        }));

        setFeedback('');
    };

    const handleModeChange = (mode: ListingFormValues['mode']) => {
        setValues((previous) => ({
            ...previous,
            mode,
            rentalRanges:
                mode === 'rent' && previous.rentalRanges.length === 0
                    ? [createDefaultRentalRange()]
                    : previous.rentalRanges,
        }));

        setErrors((previous) => ({
            ...previous,
            mode: undefined,
            rentalRanges: undefined,
        }));

        setFeedback('');
    };

    const handleSubmit = async (mode: FormSubmitMode) => {
        const validation = validateListingForm(values, {
            submitMode: mode,
        });

        setErrors(validation.errors);

        if (!validation.isValid) {
            setFeedback('');
            return;
        }

        if (!onSubmit) {
            setFeedback(
                'Formularz jest poprawny, ale zapis oferty nie jest jeszcze dostępny.',
            );
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = toListingPayload(values, mode);

            if (values.newPhotos.length > 0) {
                const uploadedPhotos = await uploadPhotos(values.newPhotos);
                payload.newPhotoIds = uploadedPhotos.map((photo) => photo.id);
            }

            await onSubmit(payload);

            setFeedback(
                formMode === 'edit'
                    ? 'Zmiany zostały przekazane do zapisania.'
                    : mode === 'draft'
                        ? 'Szkic został przekazany do zapisania.'
                        : 'Oferta została przekazana do publikacji.',
            );
        } catch {
            setFeedback(
                'Nie udało się przetworzyć oferty. Spróbuj ponownie.',
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            className={styles.form}
            onSubmit={(event) => {
                event.preventDefault();
                void handleSubmit('publish');
            }}
            noValidate
        >
            <SharingModeSection
                mode={values.mode}
                swapDescription={values.swapDescription}
                swapCategories={values.swapCategories}
                rentalRanges={values.rentalRanges}
                categories={DEFAULT_CATEGORIES}
                errors={errors}
                disabled={isSubmitting}
                showDetails={false}
                onModeChange={handleModeChange}
                onSwapDescriptionChange={(description) =>
                    updateField('swapDescription', description)
                }
                onSwapCategoriesChange={(categories) =>
                    updateField('swapCategories', categories)
                }
                onRentalRangesChange={(ranges) =>
                    updateField('rentalRanges', ranges)
                }
            />

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>
                    Zdjęcia przedmiotu*
                </h2>

                <p className={styles.description}>
                    Dodaj od 1 do 8 zdjęć. Maksymalny rozmiar jednego pliku to 10 MB.
                </p>

                <PhotoUploader
                    existingPhotos={values.existingPhotos}
                    newPhotos={values.newPhotos}
                    error={errors.photos ?? photoError}
                    disabled={isSubmitting}
                    onLocalError={setPhotoError}
                    onChange={(photos) => {
                        setValues((previous) => ({
                            ...previous,
                            ...photos,
                        }));

                        setErrors((previous) => ({
                            ...previous,
                            photos: undefined,
                        }));
                    }}
                />
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>
                    Informacje o przedmiocie
                </h2>

                <div className={styles.fieldsStack}>
                    <Input
                        label="Nazwa przedmiotu"
                        placeholder="Podaj nazwę przedmiotu"
                        value={values.title}
                        error={Boolean(errors.title)}
                        errorMessage={errors.title}
                        disabled={isSubmitting}
                        onChange={(event) =>
                            updateField('title', event.target.value)
                        }
                    />

                    <Textarea
                        label="Opis"
                        placeholder="Opis przedmiotu..."
                        value={values.description}
                        error={Boolean(errors.description)}
                        errorMessage={errors.description}
                        disabled={isSubmitting}
                        rows={5}
                        onChange={(event) =>
                            updateField('description', event.target.value)
                        }
                    />

                    <Select
                        label="Kategoria"
                        placeholder="Wybierz kategorię"
                        options={DEFAULT_CATEGORIES.map((category) => ({
                            value: category.id,
                            label: category.label,
                        }))}
                        value={values.categoryId}
                        error={Boolean(errors.categoryId)}
                        errorMessage={errors.categoryId}
                        disabled={isSubmitting}
                        onChange={(event) =>
                            updateField('categoryId', event.target.value)
                        }
                    />

                    <Select
                        label="Stan"
                        placeholder="Wybierz stan"
                        options={ITEM_CONDITION_OPTIONS}
                        value={values.condition}
                        error={Boolean(errors.condition)}
                        errorMessage={errors.condition}
                        disabled={isSubmitting}
                        onChange={(event) =>
                            updateField(
                                'condition',
                                event.target.value as ListingFormValues['condition'],
                            )
                        }
                    />

                    <LocationPicker
                        value={values.location}
                        error={errors.location}
                        disabled={isSubmitting}
                        onChange={(location) => {
                            updateField('location', location);
                        }}
                        onGeocode={onGeocode}
                    />
                </div>
            </section>

            <SharingModeDetailsSection
                mode={values.mode}
                swapDescription={values.swapDescription}
                swapCategories={values.swapCategories}
                rentalRanges={values.rentalRanges}
                categories={DEFAULT_CATEGORIES}
                errors={errors}
                disabled={isSubmitting}
                onSwapDescriptionChange={(description) =>
                    updateField('swapDescription', description)
                }
                onSwapCategoriesChange={(categories) =>
                    updateField('swapCategories', categories)
                }
                onRentalRangesChange={(ranges) =>
                    updateField('rentalRanges', ranges)
                }
            />

            {feedback && (
                <p className={styles.feedback} role="status">
                    {feedback}
                </p>
            )}

            <div className={styles.actions}>
                <Button
                    type="button"
                    variant="secondary"
                    disabled={isSubmitting}
                    onClick={() => void handleSubmit('draft')}
                >
                    Zapisz wersję roboczą
                </Button>

                <Button
                    type="submit"
                    variant="primary"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                >
                    {formMode === 'edit' ? 'Zapisz zmiany' : 'Dodaj'}
                </Button>
            </div>
        </form>
    );
}
