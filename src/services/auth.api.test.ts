import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
    confirmEmail,
    forgotPassword,
    getMe,
    login,
    logout,
    register,
    resetPassword,
} from './auth.api'
import { getAccessToken, setAccessToken } from './sessionToken'

describe('auth.api', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
        setAccessToken(null)
    })

    describe('register', () => {
        it('should send registration data and accept 204 response', async () => {
            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(null, { status: 204 }),
            )

            await expect(
                register({
                    username: 'testuser',
                    email: 'test@example.com',
                    password: 'Password123!',
                }),
            ).resolves.toBeUndefined()

            expect(fetchMock).toHaveBeenCalledOnce()

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/register')
            expect(options?.method).toBe('POST')
            expect(JSON.parse(options?.body as string)).toEqual({
                username: 'testuser',
                email: 'test@example.com',
                password: 'Password123!',
            })

            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBeNull()
        })
    })

    describe('confirmEmail', () => {
        it('should send userId and token without authorization', async () => {
            setAccessToken('existing-token')

            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(null, { status: 204 }),
            )

            await confirmEmail('user-123', 'confirmation-token')

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/confirm-email')
            expect(options?.method).toBe('POST')
            expect(JSON.parse(options?.body as string)).toEqual({
                userId: 'user-123',
                token: 'confirmation-token',
            })

            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBeNull()
        })
    })
    describe('forgotPassword', () => {
        it('should send normalized email without authorization', async () => {
            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(null, { status: 204 }),
            )

            await forgotPassword(' TEST@EXAMPLE.COM ')

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/forgot-password')
            expect(options?.method).toBe('POST')
            expect(JSON.parse(options?.body as string)).toEqual({
                email: 'test@example.com',
            })

            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBeNull()
        })
    })
    describe('resetPassword', () => {
        it('should send userId, token and new password without authorization', async () => {
            setAccessToken('existing-token')

            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(null, { status: 204 }),
            )

            await resetPassword(
                'user-123',
                'reset-token',
                'NewPassword123!',
            )

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/reset-password')
            expect(options?.method).toBe('POST')
            expect(JSON.parse(options?.body as string)).toEqual({
                userId: 'user-123',
                token: 'reset-token',
                password: 'NewPassword123!',
            })

            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBeNull()
        })
    })
    describe('login', () => {
        it('should send login data and save access token', async () => {
            const mockResponse = {
                user: {
                    id: 'user-123',
                    email: 'test@example.com',
                    username: 'testuser',
                },
                accessToken: 'new-access-token',
            }

            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(JSON.stringify(mockResponse), {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' },
                }),
            )

            const result = await login({
                email: ' TEST@EXAMPLE.COM ',
                password: 'Password123!',
            })

            expect(result).toEqual(mockResponse)
            expect(getAccessToken()).toBe('new-access-token')

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/login')
            expect(options?.method).toBe('POST')
            expect(JSON.parse(options?.body as string)).toEqual({
                email: 'test@example.com',
                password: 'Password123!',
            })

            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBeNull()
        })

        it('should throw ApiError for 401 response', async () => {
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(
                    JSON.stringify({
                        title: 'Unauthorized',
                        detail: 'Invalid credentials',
                    }),
                    {
                        status: 401,
                        headers: { 'Content-Type': 'application/json' },
                    },
                ),
            )

            await expect(
                login({
                    email: 'test@example.com',
                    password: 'wrong-password',
                }),
            ).rejects.toMatchObject({
                status: 401,
                title: 'Unauthorized',
            })
        })

        it('should throw ApiError for 403 response', async () => {
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(
                    JSON.stringify({
                        title: 'Email address is not confirmed.',
                    }),
                    {
                        status: 403,
                        headers: { 'Content-Type': 'application/json' },
                    },
                ),
            )

            await expect(
                login({
                    email: 'test@example.com',
                    password: 'Password123!',
                }),
            ).rejects.toMatchObject({
                status: 403,
                title: 'Email address is not confirmed.',
            })
        })
    })
    describe('getMe', () => {
        it('should fetch current user with authorization', async () => {
            setAccessToken('existing-token')

            const mockUser = {
                id: 'user-123',
                email: 'test@example.com',
                username: 'testuser',
            }

            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(JSON.stringify(mockUser), {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' },
                }),
            )

            const result = await getMe()

            expect(result).toEqual(mockUser)

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/me')
            expect(options?.method).toBe('GET')
            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBe('Bearer existing-token')
        })
    })

    describe('logout', () => {
        it('should call logout endpoint and clear access token', async () => {
            setAccessToken('existing-token')

            const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(null, { status: 204 }),
            )

            await logout()

            const [url, options] = fetchMock.mock.calls[0]

            expect(url).toContain('/api/v1/auth/logout')
            expect(options?.method).toBe('POST')
            expect(
                new Headers(options?.headers).get('Authorization'),
            ).toBe('Bearer existing-token')

            expect(getAccessToken()).toBeNull()
        })

        it('should clear access token even if logout request fails', async () => {
            setAccessToken('existing-token')

            vi.spyOn(globalThis, 'fetch').mockResolvedValue(
                new Response(null, { status: 500 }),
            )

            await expect(logout()).rejects.toBeDefined()

            expect(getAccessToken()).toBeNull()
        })
    })
})