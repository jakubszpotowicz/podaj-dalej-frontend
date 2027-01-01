
import { apiClient } from './apiClient'
import { clearAccessToken, setAccessToken } from './sessionToken'

export interface RegisterRequest {
    username: string
    email: string
    password: string
}

export interface LoginRequest {
    email: string
    password: string
}

export interface AuthResponse {
    user: {
        id: string
        email: string
        username: string
    }
    accessToken: string
}

export async function register(data: RegisterRequest): Promise<void> {
    await apiClient.post<void>('/auth/register', data, {
        skipAuth: true,
    })
}

export async function confirmEmail(
    userId: string,
    token: string,
): Promise<void> {
    await apiClient.post<void>(
        '/auth/confirm-email',
        { userId, token },
        { skipAuth: true },
    )
}
export async function forgotPassword(email: string): Promise<void> {
    await apiClient.post<void>(
        '/auth/forgot-password',
        { email: email.trim().toLowerCase() },
        { skipAuth: true },
    )
}
export async function resetPassword(
    userId: string,
    token: string,
    password: string,
): Promise<void> {
    await apiClient.post<void>(
        '/auth/reset-password',
        { userId, token, password },
        { skipAuth: true },
    )
}
export async function login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
        '/auth/login',
        {
            email: data.email.trim().toLowerCase(),
            password: data.password,
        },
        {
            skipAuth: true,
        },
    )

    setAccessToken(response.accessToken)

    return response
}
export interface CurrentUser {
    id: string
    email: string
    username: string
}

export async function getMe(): Promise<CurrentUser> {
    return apiClient.get<CurrentUser>('/auth/me')
}

export async function logout(): Promise<void> {
    try {
        await apiClient.post<void>('/auth/logout')
    } finally {
        clearAccessToken()
    }
}