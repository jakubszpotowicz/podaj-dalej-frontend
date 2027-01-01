import {
    useCallback,
    useEffect,
    useState,
    type ReactNode,
} from 'react'
import type {
    AuthResponse,
    CurrentUser,
    LoginRequest,
} from '../../../services/auth.api'
import {
    getMe,
    login as apiLogin,
    logout as apiLogout,
} from '../../../services/auth.api'
import { clearAccessToken } from '../../../services/sessionToken'
import { refreshAccessToken } from '../../../services/apiClient'
import { AuthContext } from './authContextData'

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<CurrentUser | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    const signIn = useCallback(
        async (data: LoginRequest): Promise<AuthResponse> => {
            const response = await apiLogin(data)

            setUser(response.user)

            return response
        },
        [],
    )

    const refreshUser = useCallback(async () => {
        try {
            const token = await refreshAccessToken()

            if (!token) {
                clearAccessToken()
                setUser(null)
                return
            }

            setUser(await getMe())
        } catch {
            clearAccessToken()
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }, [])

    const logout = useCallback(async () => {
        try {
            await apiLogout()
        } finally {
            setUser(null)
        }
    }, [])

    useEffect(() => {
        // Inicjalizacja sesji z API po zamontowaniu providera.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void refreshUser()
    }, [refreshUser])

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                signIn,
                refreshUser,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}