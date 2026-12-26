
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiRequest } from './apiClient'
import { getAccessToken, setAccessToken } from './sessionToken'

describe('apiClient', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
        setAccessToken(null)
    })

    it('should send GET request', async () => {
        const mockResponse = { id: 1, name: 'Test' }

        const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response(JSON.stringify(mockResponse), {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            }),
        )

        const result = await apiRequest('/test', {
            method: 'GET',
            skipAuth: true,
        })

        expect(result).toEqual(mockResponse)
        expect(fetchMock).toHaveBeenCalledOnce()
    })

    it('should send authorization token when available', async () => {
        setAccessToken('test-token')

        const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response(JSON.stringify({ success: true }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            }),
        )

        await apiRequest('/test')

        const requestOptions = fetchMock.mock.calls[0][1]
        const headers = new Headers(requestOptions?.headers)

        expect(headers.get('Authorization')).toBe('Bearer test-token')
        expect(getAccessToken()).toBe('test-token')
    })

    it('should return undefined for 204 response', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response(null, { status: 204 }),
        )

        const result = await apiRequest('/test', {
            method: 'DELETE',
            skipAuth: true,
        })

        expect(result).toBeUndefined()
    })

    it('should throw an error for unsuccessful response', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response(
                JSON.stringify({
                    title: 'Bad Request',
                    detail: 'Invalid request',
                }),
                {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' },
                },
            ),
        )

        await expect(
            apiRequest('/test', {
                skipAuth: true,
            }),
        ).rejects.toMatchObject({
            status: 400,
            message: 'Invalid request',
        })
    })
})
