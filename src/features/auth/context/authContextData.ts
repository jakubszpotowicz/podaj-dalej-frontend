import { createContext } from 'react'
import type {
    AuthResponse,
    CurrentUser,
    LoginRequest,
} from '../../../services/auth.api'

export interface AuthContextType {
    user: CurrentUser | null
    isLoading: boolean
    signIn: (data: LoginRequest) => Promise<AuthResponse>
    refreshUser: () => Promise<void>
    logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(
    undefined,
)