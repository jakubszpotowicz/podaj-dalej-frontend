
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Header, type HeaderRoute } from './Header/Header'
import { ROUTES } from '../../app/router/routes'
import { useAuth } from '../../features/auth/context/useAuth'
import { SiteFooter } from './SiteFooter'

function getActiveRoute(pathname: string): HeaderRoute | undefined {
    if (pathname === ROUTES.home) return 'home'
    if (pathname === ROUTES.createItem) return 'new-item'
    return undefined
}

export function MainLayout() {
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const { user, logout, isLoading } = useAuth()

    const handleLogout = async () => {
        await logout()
        navigate(ROUTES.home)
    }

    return (
        <>
            <Header
                activeRoute={getActiveRoute(pathname)}
                isLoggedIn={!!user}
                isLoading={isLoading}
                onLogout={handleLogout}
                onLoginClick={() => navigate(ROUTES.login)}
                onLogoClick={() => navigate(ROUTES.home)}
                onFavoritesClick={() => navigate('/favorites')}
                onChatClick={() => navigate('/chat')}
                onProfileClick={() => navigate('/profile')}
                onNotificationsClick={() => navigate('/notifications')}
                onAddClick={() => navigate(ROUTES.createItem)}
            />
            <main>
                <Outlet />
            </main>
            <SiteFooter />
        </>
    )
}
