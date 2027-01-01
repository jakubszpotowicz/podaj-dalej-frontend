import { Routes, Route } from 'react-router-dom';

import HomePage from '../../pages/HomePage';
import LoginPage from '../../pages/LoginPage';
import RegisterPage from '../../pages/RegisterPage';
import ItemDetailsPage from '../../pages/ItemDetailsPage';
import CreateItemPage from '../../pages/CreateItemPage';
import NotFoundPage from '../../pages/NotFoundPage';
import ForgotPasswordPage from '../../pages/ForgotPasswordPage';
import { MainLayout } from '../../components/layout/MainLayout';
import { ROUTES } from './routes';
import ConfirmEmailPage from '../../pages/ConfirmEmailPage';
import ResetPasswordPage from '../../pages/ResetPasswordPage';
export default function AppRouter() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path={ROUTES.home} element={<HomePage />} />
                <Route path={ROUTES.itemDetails} element={<ItemDetailsPage />} />
                <Route path={ROUTES.createItem} element={<CreateItemPage />} />
            </Route>
            <Route path={ROUTES.confirmEmail} element={<ConfirmEmailPage />} />
            <Route path={ROUTES.login} element={<LoginPage />} />
            <Route path={ROUTES.register} element={<RegisterPage />} />
            <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.resetPassword} element={<ResetPasswordPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}
