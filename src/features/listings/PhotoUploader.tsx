import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { IconButton } from '../../components/ui/IconButton';
import { MAX_PHOTOS } from './constants';
import { validatePhotoFiles } from './listingValidation';
import type { ExistingListingPhoto } from './types';
import styles from './PhotoUploader.module.css';

interface PhotoUploaderProps {
    existingPhotos: ExistingListingPhoto[];
    newPhotos: File[];
    error?: string;
    disabled?: boolean;
    onChange: (next: {
        existingPhotos: ExistingListingPhoto[];
        newPhotos: File[];
    }) => void;
    onLocalError?: (message: string | undefined) => void;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({
                                                                existingPhotos,
                                                                newPhotos,
                                                                error,
                                                                disabled = false,
                                                                onChange,
                                                                onLocalError,
                                                            }) => {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const previews = useMemo(
        () =>
            newPhotos.map((file) => ({
                file,
                url: URL.createObjectURL(file),
            })),
        [newPhotos],
    );

    useEffect(() => {
        return () => {
            previews.forEach((p) => URL.revokeObjectURL(p.url));
        };
    }, [previews]);

    const totalCount = existingPhotos.length + newPhotos.length;
    const remainingSlots = Math.max(0, MAX_PHOTOS - totalCount);

    const handleFiles = (fileList: FileList | null) => {
        if (!fileList || disabled) return;
        const incoming = Array.from(fileList);
        if (incoming.length === 0) return;

        const fileError = validatePhotoFiles(incoming);
        if (fileError) {
            onLocalError?.(fileError);
            return;
        }

        if (incoming.length > remainingSlots) {
            onLocalError?.(
                `Możesz dodać jeszcze maksymalnie ${remainingSlots} zdjęć (limit: ${MAX_PHOTOS}).`,
            );
            return;
        }

        onLocalError?.(undefined);
        onChange({
            existingPhotos,
            newPhotos: [...newPhotos, ...incoming],
        });
    };

    const removeExisting = (id: string) => {
        if (disabled) return;
        onLocalError?.(undefined);
        onChange({
            existingPhotos: existingPhotos.filter((p) => p.id !== id),
            newPhotos,
        });
    };

    const removeNew = (index: number) => {
        if (disabled) return;
        onLocalError?.(undefined);
        onChange({
            existingPhotos,
            newPhotos: newPhotos.filter((_, i) => i !== index),
        });
    };

    return (
        <div className={styles.wrapper}>
            <div
                className={`${styles.dropzone} ${isDragging ? styles.dropzoneActive : ''}`}
                onDragOver={(e) => {
                    e.preventDefault();
                    if (!disabled) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFiles(e.dataTransfer.files);
                }}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    disabled={disabled || remainingSlots === 0}
                    className={styles.input}
                    onChange={(e) => {
                        handleFiles(e.target.files);
                        e.target.value = '';
                    }}
                />

                <Button
                    type="button"
                    variant="secondary"
                    disabled={disabled || remainingSlots === 0}
                    onClick={() => inputRef.current?.click()}
                >
                    <Plus size={16} aria-hidden="true" />
                    Dodaj zdjęcia
                </Button>

                <p className={styles.hint}>
                    JPEG, PNG lub WebP
                </p>
            </div>

            {(existingPhotos.length > 0 || previews.length > 0) && (
                <ul className={styles.grid} aria-label="Podgląd zdjęć">
                    {existingPhotos.map((photo, idx) => (
                        <li key={photo.id} className={styles.tile}>
                            <img
                                src={photo.url}
                                alt={photo.alt ?? `Zdjęcie ${idx + 1}`}
                                className={styles.image}
                            />
                            <IconButton
                                type="button"
                                aria-label={`Usuń zdjęcie ${idx + 1}`}
                                icon={<X size={20} />}
                                disabled={disabled}
                                onClick={() => removeExisting(photo.id)}
                                className={styles.removeBtn}
                            />
                        </li>
                    ))}

                    {previews.map(({ file, url }, idx) => {
                        const labelIndex = existingPhotos.length + idx + 1;
                        return (
                            <li key={`${file.name}-${file.size}-${idx}`} className={styles.tile}>
                                <img
                                    src={url}
                                    alt={`Podgląd ${file.name}`}
                                    className={styles.image}
                                />
                                <IconButton
                                    type="button"
                                    aria-label={`Usuń zdjęcie ${labelIndex}`}
                                    icon={<X size={20} />}
                                    disabled={disabled}
                                    onClick={() => removeNew(idx)}
                                    className={styles.removeBtn}
                                />
                            </li>
                        );
                    })}
                </ul>
            )}

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};
