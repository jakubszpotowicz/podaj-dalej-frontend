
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

    it('should refresh expired access token and retry the original request', async () => {
        setAccessToken('expired-token')

        const fetchMock = vi.spyOn(globalThis, 'fetch')
            .mockResolvedValueOnce(new Response(null, { status: 401 }))
            .mockResolvedValueOnce(new Response(
                JSON.stringify({ accessToken: 'new-token' }),
                { status: 200, headers: { 'Content-Type': 'application/json' } },
            ))
            .mockResolvedValueOnce(new Response(
                JSON.stringify({ success: true }),
                { status: 200, headers: { 'Content-Type': 'application/json' } },
            ))

        const result = await apiRequest<{ success: boolean }>('/test')

        expect(result).toEqual({ success: true })
        expect(fetchMock).toHaveBeenCalledTimes(3)
        expect(getAccessToken()).toBe('new-token')

        const originalHeaders = new Headers(fetchMock.mock.calls[0][1]?.headers)
        const retryHeaders = new Headers(fetchMock.mock.calls[2][1]?.headers)

        expect(originalHeaders.get('Authorization')).toBe('Bearer expired-token')
        expect(retryHeaders.get('Authorization')).toBe('Bearer new-token')
    })

    it('should clear access token when refresh fails', async () => {
        setAccessToken('expired-token')

        const fetchMock = vi.spyOn(globalThis, 'fetch')
            .mockResolvedValueOnce(new Response(
                JSON.stringify({ title: 'Unauthorized', detail: 'Expired token' }),
                { status: 401, headers: { 'Content-Type': 'application/json' } },
            ))
            .mockResolvedValueOnce(new Response(null, { status: 401 }))

        await expect(apiRequest('/test')).rejects.toMatchObject({
            status: 401,
        })

        expect(fetchMock).toHaveBeenCalledTimes(2)
        expect(getAccessToken()).toBeNull()
    })

    it('should share one refresh request between concurrent unauthorized requests', async () => {
        setAccessToken('expired-token')

        let resolveRefresh!: (response: Response) => void
        let notifyRefreshStarted!: () => void
        let refreshCalls = 0

        const refreshStarted = new Promise<void>((resolve) => {
            notifyRefreshStarted = resolve
        })

        const refreshResponse = new Promise<Response>((resolve) => {
            resolveRefresh = resolve
        })

        const requestCounts = new Map<string, number>()

        vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
            const url = String(input)

            if (url.endsWith('/api/v1/auth/refresh')) {
                refreshCalls++
                notifyRefreshStarted()
                return refreshResponse
            }

            const count = (requestCounts.get(url) ?? 0) + 1
            requestCounts.set(url, count)

            if (count === 1) {
                return new Response(null, { status: 401 })
            }

            return new Response(
                JSON.stringify({ success: true }),
                { status: 200, headers: { 'Content-Type': 'application/json' } },
            )
        })

        const firstRequest = apiRequest('/first')
        const secondRequest = apiRequest('/second')

        await refreshStarted

        resolveRefresh(new Response(
            JSON.stringify({ accessToken: 'new-token' }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
        ))

        const results = await Promise.all([firstRequest, secondRequest])

        expect(results).toEqual([
            { success: true },
            { success: true },
        ])
        expect(refreshCalls).toBe(1)
        expect(getAccessToken()).toBe('new-token')
    })

})
