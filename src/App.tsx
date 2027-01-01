
import { BrowserRouter } from 'react-router-dom'
import AppRouter from './app/router/AppRouter'
import { AuthProvider } from './features/auth/context/AuthContext'

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRouter />
            </BrowserRouter>
        </AuthProvider>
    )
}
