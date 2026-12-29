import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Header, type HeaderRoute } from './Header/Header';
import { ROUTES } from '../../app/router/routes';

function getActiveRoute(pathname: string): HeaderRoute | undefined {
    if (pathname === ROUTES.home) return 'home';
    if (pathname === ROUTES.createItem) return 'new-item';
    return undefined;
}

export function MainLayout() {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    return (
        <>
            <Header
                activeRoute={getActiveRoute(pathname)}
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
        </>
    );
}
