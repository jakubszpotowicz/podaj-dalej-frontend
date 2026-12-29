import React from 'react';
import { MapPin } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { APPROX_LOCATION_PRIVACY_NOTE } from './constants';
import type { LocationValue } from './types';
import styles from './LocationPicker.module.css';

interface LocationPickerProps {
    value: LocationValue;
    error?: string;
    disabled?: boolean;
    onChange: (next: LocationValue) => void;
    onGeocode?: (query: string) => Promise<{ lat: number; lng: number; label?: string } | null>;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({
                                                                  value,
                                                                  error,
                                                                  disabled = false,
                                                                  onChange,
                                                                  onGeocode,
                                                              }) => {
    const [isGeocoding, setIsGeocoding] = React.useState(false);

    const handleGeocode = async () => {
        if (!onGeocode || !value.label.trim() || disabled) return;
        setIsGeocoding(true);
        try {
            const result = await onGeocode(value.label.trim());
            if (result) {
                onChange({
                    label: result.label ?? value.label,
                    lat: result.lat,
                    lng: result.lng,
                    source: 'address',
                });
            }
        } finally {
            setIsGeocoding(false);
        }
    };

    const handleMapCanvasClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;

        const lat = Number((54.35 + (0.5 - relY) * 0.1).toFixed(5));
        const lng = Number((18.65 + (relX - 0.5) * 0.15).toFixed(5));

        onChange({
            label: value.label || `Pinezka (${lat}, ${lng})`,
            lat,
            lng,
            source: 'pin',
        });
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.addressRow}>
                <Input
                    label="Lokalizacja przedmiotu*"
                    placeholder="Wpisz nazwę miejscowości"
                    value={value.label}
                    disabled={disabled}
                    error={Boolean(error)}
                    errorMessage={error}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            label: e.target.value,
                            source: 'address',
                        })
                    }
                />
                {onGeocode && (
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={disabled || isGeocoding || !value.label.trim()}
                        onClick={handleGeocode}
                    >
                        {isGeocoding ? 'Szukam...' : 'Ustaw na mapie'}
                    </Button>
                )}
            </div>

            <button
                type="button"
                className={styles.mapBox}
                disabled={disabled}
                onClick={handleMapCanvasClick}
                aria-label="Wskaż lokalizację pinezką na mapie"
            >
                <span className={styles.pinBadge}>
                    <MapPin size={16} aria-hidden="true" />
                    {typeof value.lat === 'number' && typeof value.lng === 'number'
                        ? `Pinezka: ${value.lat.toFixed(4)}, ${value.lng.toFixed(4)}`
                        : 'Kliknij na mapie, aby ustawić pinezkę'}
                </span>
            </button>

            <p className={styles.privacyNote}>{APPROX_LOCATION_PRIVACY_NOTE}</p>
        </div>
    );
};
