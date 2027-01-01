import { createContext } from 'react'
import type { CurrentUser } from '../../../services/auth.api'

export interface AuthContextType {
    user: CurrentUser | null
    isLoading: boolean
    refreshUser: () => Promise<void>
    logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(
    undefined,
)
