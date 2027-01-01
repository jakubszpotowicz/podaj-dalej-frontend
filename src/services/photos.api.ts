import { apiClient } from './apiClient'

export interface UploadedPhoto {
    id: string
    url: string
    thumbnailUrl: string
}

export async function uploadPhotos(
    files: File[],
): Promise<UploadedPhoto[]> {
    if (files.length < 1 || files.length > 8) {
        throw new Error('Możesz przesłać od 1 do 8 zdjęć.')
    }

    const formData = new FormData()

    files.forEach((file) => {
        formData.append('photos', file)
    })

    return apiClient.post<UploadedPhoto[]>('/photos', formData)
}
