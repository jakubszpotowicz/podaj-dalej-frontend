
import { parseProblemDetails } from './apiErrors'
import { getAccessToken, setAccessToken } from './sessionToken'

const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

let refreshPromise: Promise<string | null> | null = null
export async function refreshAccessToken(): Promise<string | null> {

    if (!refreshPromise) {
        refreshPromise = fetch(`${BASE_URL}/api/v1/auth/refresh`, {
            method: 'POST',
            credentials: 'include',
        })
            .then(async (response) => {
                if (!response.ok) {
                    setAccessToken(null)
                    return null
                }

                const data = (await response.json()) as {
                    accessToken?: string
                }

                const nextToken = data.accessToken ?? null
                setAccessToken(nextToken)

                return nextToken
            })
            .catch(() => {
                setAccessToken(null)
                return null
            })
            .finally(() => {
                refreshPromise = null
            })
    }

    return refreshPromise
}

export interface RequestOptions extends RequestInit {
    skipAuth?: boolean
    retryOnUnauthorized?: boolean
}

export async function apiRequest<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const {
        skipAuth = false,
        retryOnUnauthorized = true,
        headers,
        body,
        ...rest
    } = options

    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    const url = `${BASE_URL}/api/v1${normalizedPath}`

    const requestHeaders = new Headers(headers)

    if (body !== undefined && !(body instanceof FormData)) {
        if (!requestHeaders.has('Content-Type')) {
            requestHeaders.set('Content-Type', 'application/json')
        }
    }

    const token = skipAuth ? null : getAccessToken()

    if (token && !requestHeaders.has('Authorization')) {
        requestHeaders.set('Authorization', `Bearer ${token}`)
    }

    const response = await fetch(url, {
        ...rest,
        body,
        headers: requestHeaders,
        credentials: 'include',
    })

    if (response.status === 401 && !skipAuth && retryOnUnauthorized) {
        const refreshedToken = await refreshAccessToken()

        if (refreshedToken) {
            const retryHeaders = new Headers(headers)
            retryHeaders.set('Authorization', `Bearer ${refreshedToken}`)

            return apiRequest<T>(path, {
                ...options,
                headers: retryHeaders,
                retryOnUnauthorized: false,
            })
        }
    }

    if (!response.ok) {
        throw await parseProblemDetails(response)
    }

    if (response.status === 204) {
        return undefined as T
    }

    return (await response.json()) as T
}

export const apiClient = {
    get: <T>(path: string, options?: RequestOptions) =>
        apiRequest<T>(path, {
            ...options,
            method: 'GET',
        }),

    post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
        apiRequest<T>(path, {
            ...options,
            method: 'POST',
            body:
                body instanceof FormData
                    ? body
                    : body !== undefined
                        ? JSON.stringify(body)
                        : undefined,
        }),

    put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
        apiRequest<T>(path, {
            ...options,
            method: 'PUT',
            body:
                body instanceof FormData
                    ? body
                    : body !== undefined
                        ? JSON.stringify(body)
                        : undefined,
        }),

    delete: <T>(path: string, options?: RequestOptions) =>
        apiRequest<T>(path, {
            ...options,
            method: 'DELETE',
        }),
}
