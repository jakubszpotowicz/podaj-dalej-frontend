
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { uploadPhotos } from './photos.api'

describe('photos.api', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
    })

    it('should upload photos using multipart form data', async () => {
        const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response(
                JSON.stringify([
                    {
                        id: 'photo-1',
                        url: 'https://example.com/photo.jpg',
                        thumbnailUrl: 'https://example.com/thumb.jpg',
                    },
                ]),
                { status: 200 },
            ),
        )

        const file = new File(['image'], 'photo.jpg', {
            type: 'image/jpeg',
        })

        const result = await uploadPhotos([file])

        expect(result).toHaveLength(1)
        expect(result[0].id).toBe('photo-1')

        const [url, options] = fetchMock.mock.calls[0]

        expect(url).toBe('http://localhost:5080/api/v1/photos')
        expect(options?.method).toBe('POST')
        expect(options?.body).toBeInstanceOf(FormData)
        expect((options?.body as FormData).getAll('photos')).toHaveLength(1)
        expect(options?.headers).not.toHaveProperty('Content-Type')
    })

    it('should reject empty file list', async () => {
        await expect(uploadPhotos([])).rejects.toThrow(
            'Możesz przesłać od 1 do 8 zdjęć.',
        )
    })

    it('should reject more than 8 files', async () => {
        const files = Array.from(
            { length: 9 },
            (_, index) =>
                new File(['image'], `photo-${index}.jpg`, {
                    type: 'image/jpeg',
                }),
        )

        await expect(uploadPhotos(files)).rejects.toThrow(
            'Możesz przesłać od 1 do 8 zdjęć.',
        )
    })
})
