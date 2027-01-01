import { useContext } from 'react'
import { AuthContext } from './authContextData'

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth musi być używany wewnątrz AuthProvider')
    }

    return context
}