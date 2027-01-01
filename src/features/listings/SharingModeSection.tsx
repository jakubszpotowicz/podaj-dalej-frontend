import React from 'react';
import { ArrowLeftRight, Calendar, Gift, Plus, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Checkbox';
import { IconButton } from '../../components/ui/IconButton';
import { Input } from '../../components/ui/Input';
import { RadioButton } from '../../components/ui/RadioButton';
import { Textarea } from '../../components/ui/Textarea';
import { SHARING_MODE_OPTIONS } from './constants';
import type {
    CategoryOption,
    DateRange,
    ListingFormErrors,
    ListingMode,
} from './types';
import styles from './SharingModeSection.module.css';

interface SharingModeSectionProps {
    mode: ListingMode;
    swapDescription: string;
    swapCategories: string[];
    rentalRanges: DateRange[];
    categories: CategoryOption[];
    errors: ListingFormErrors;
    disabled?: boolean;
    /** Ustaw na false, jeśli szczegóły wymiany/wypożyczenia renderujesz niżej (jak w Figmie). */
    showDetails?: boolean;
    onModeChange: (mode: ListingMode) => void;
    onSwapDescriptionChange: (value: string) => void;
    onSwapCategoriesChange: (ids: string[]) => void;
    onRentalRangesChange: (ranges: DateRange[]) => void;
}

interface SharingModeDetailsProps {
    mode: ListingMode;
    swapDescription: string;
    swapCategories: string[];
    rentalRanges: DateRange[];
    categories: CategoryOption[];
    errors: ListingFormErrors;
    disabled?: boolean;
    onSwapDescriptionChange: (value: string) => void;
    onSwapCategoriesChange: (ids: string[]) => void;
    onRentalRangesChange: (ranges: DateRange[]) => void;
}

const createRange = (): DateRange => ({
    id: `range-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    from: '',
    to: '',
});

const renderModeIcon = (value: ListingMode) => {
    switch (value) {
        case 'swap':
            return <ArrowLeftRight size={18} aria-hidden="true" />;
        case 'rent':
            return <Calendar size={18} aria-hidden="true" />;
        case 'give':
        default:
            return <Gift size={18} aria-hidden="true" />;
    }
};

export const SharingModeDetailsSection: React.FC<SharingModeDetailsProps> = ({
                                                                                 mode,
                                                                                 swapDescription,
                                                                                 swapCategories,
                                                                                 rentalRanges,
                                                                                 categories,
                                                                                 errors,
                                                                                 disabled = false,
                                                                                 onSwapDescriptionChange,
                                                                                 onSwapCategoriesChange,
                                                                                 onRentalRangesChange,
                                                                             }) => {
    const toggleSwapCategory = (id: string) => {
        if (swapCategories.includes(id)) {
            onSwapCategoriesChange(swapCategories.filter((c) => c !== id));
        } else {
            onSwapCategoriesChange([...swapCategories, id]);
        }
    };

    const effectiveRanges: DateRange[] =
        rentalRanges.length > 0 ? rentalRanges : [createRange()];

    const addRange = () => {
        onRentalRangesChange([...effectiveRanges, createRange()]);
    };

    const updateRange = (id: string, field: 'from' | 'to', val: string) => {
        onRentalRangesChange(
            effectiveRanges.map((r) =>
                r.id === id && !r.isLocked ? { ...r, [field]: val } : r,
            ),
        );
    };

    const removeRange = (id: string) => {
        onRentalRangesChange(
            effectiveRanges.filter(
                (r, index) => index === 0 || r.id !== id || r.isLocked,
            ),
        );
    };

    if (mode === 'swap') {
        return (
            <section className={styles.extraBox} aria-labelledby="swap-details-heading">
                <div className={styles.header}>
                    <h3 id="swap-details-heading" className={styles.subTitle}>
                        Szczegóły wymiany
                    </h3>
                    <p className={styles.subtitle}>
                        Określ, czego oczekujesz w zamian za swój przedmiot.
                    </p>
                </div>

                <div className={styles.fieldGroup}>
                    <Textarea
                        label="Oczekiwany przedmiot"
                        placeholder="Opis przedmiotu..."
                        value={swapDescription}
                        disabled={disabled}
                        error={Boolean(errors.swapDescription)}
                        errorMessage={errors.swapDescription}
                        rows={4}
                        onChange={(e) => onSwapDescriptionChange(e.target.value)}
                    />
                    {!errors.swapDescription && (
                        <p className={styles.helperText}>
                            Pole opcjonalne. Możesz zostawić je puste, jeśli jesteś otwarty na różne propozycje.
                        </p>
                    )}
                </div>

                <div className={styles.categoriesBox}>
                    <span className={styles.smallLabel}>Preferowane kategorie</span>
                    <div className={styles.categoriesGrid}>
                        {categories.map((cat) => (
                            <Checkbox
                                key={cat.id}
                                label={cat.label}
                                checked={swapCategories.includes(cat.id)}
                                disabled={disabled}
                                onChange={() => toggleSwapCategory(cat.id)}
                            />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (mode === 'rent') {
        return (
            <section className={styles.extraBox} aria-labelledby="rent-details-heading">
                <div className={styles.header}>
                    <h3 id="rent-details-heading" className={styles.subTitle}>
                        Dostępność przedmiotu
                    </h3>
                    <p className={styles.subtitle}>
                        Określ, w jakim terminie przedmiot będzie dostępny do wypożyczenia.
                    </p>
                </div>

                {effectiveRanges.map((range, index) => {
                    const isPrimaryRange = index === 0;

                    return (
                        <div
                            key={range.id}
                            className={`${styles.rangeRow} ${
                                isPrimaryRange && !range.isLocked ? styles.rangeRowPrimary : ''
                            }`}
                        >
                            <Input
                                type="date"
                                label={isPrimaryRange ? 'Dostępny od' : 'Od'}
                                value={range.from}
                                disabled={disabled || range.isLocked}
                                onChange={(e) => updateRange(range.id, 'from', e.target.value)}
                            />
                            <Input
                                type="date"
                                label={isPrimaryRange ? 'Dostępny do' : 'Do'}
                                value={range.to}
                                disabled={disabled || range.isLocked}
                                onChange={(e) => updateRange(range.id, 'to', e.target.value)}
                            />
                            {range.isLocked ? (
                                <span className={styles.lockedBadge}>Zablokowany</span>
                            ) : !isPrimaryRange ? (
                                <IconButton
                                    type="button"
                                    aria-label="Usuń termin"
                                    icon={<X size={18} />}
                                    disabled={disabled}
                                    onClick={() => removeRange(range.id)}
                                />
                            ) : null}
                        </div>
                    );
                })}

                {errors.rentalRanges && (
                    <p className={styles.error} role="alert">
                        {errors.rentalRanges}
                    </p>
                )}

                <Button
                    type="button"
                    variant="secondary"
                    className={styles.addRangeBtn}
                    disabled={disabled}
                    onClick={addRange}
                >
                    <Plus size={16} aria-hidden="true" />
                    Dodaj kolejny termin
                </Button>
            </section>
        );
    }

    return null;
};

export const SharingModeSection: React.FC<SharingModeSectionProps> = ({
                                                                          mode,
                                                                          swapDescription,
                                                                          swapCategories,
                                                                          rentalRanges,
                                                                          categories,
                                                                          errors,
                                                                          disabled = false,
                                                                          showDetails = true,
                                                                          onModeChange,
                                                                          onSwapDescriptionChange,
                                                                          onSwapCategoriesChange,
                                                                          onRentalRangesChange,
                                                                      }) => {
    return (
        <section className={styles.section} aria-labelledby="sharing-mode-heading">
            <div className={styles.header}>
                <h2 id="sharing-mode-heading" className={styles.title}>
                    Sposób udostępniania
                </h2>
            </div>

            <div className={styles.cards} role="radiogroup" aria-label="Sposób udostępniania">
                {SHARING_MODE_OPTIONS.map((option) => {
                    const selected = mode === option.value;
                    return (
                        <label
                            key={option.value}
                            className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
                            style={
                                {
                                    '--mode-accent': `var(${option.tokenVar})`,
                                } as React.CSSProperties
                            }
                        >
                            <span className={styles.srRadio}>
                                <RadioButton
                                    name="sharingMode"
                                    value={option.value}
                                    checked={selected}
                                    disabled={disabled}
                                    onChange={() => onModeChange(option.value)}
                                />
                            </span>

                            <span className={styles.cardIcon}>
                                {renderModeIcon(option.value)}
                            </span>

                            <div className={styles.cardText}>
                                <span className={styles.cardTitle}>{option.title}</span>
                                <span className={styles.cardDesc}>{option.description}</span>
                            </div>
                        </label>
                    );
                })}
            </div>

            {showDetails && (
                <SharingModeDetailsSection
                    mode={mode}
                    swapDescription={swapDescription}
                    swapCategories={swapCategories}
                    rentalRanges={rentalRanges}
                    categories={categories}
                    errors={errors}
                    disabled={disabled}
                    onSwapDescriptionChange={onSwapDescriptionChange}
                    onSwapCategoriesChange={onSwapCategoriesChange}
                    onRentalRangesChange={onRentalRangesChange}
                />
            )}
        </section>
    );
};
