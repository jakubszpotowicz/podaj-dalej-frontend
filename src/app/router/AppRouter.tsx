
import { Routes, Route } from 'react-router-dom'

import HomePage from '../../pages/HomePage'
import LoginPage from '../../pages/LoginPage'
import RegisterPage from '../../pages/RegisterPage'
import ItemDetailsPage from '../../pages/ItemDetailsPage'
import CreateItemPage from '../../pages/CreateItemPage'
import NotFoundPage from '../../pages/NotFoundPage'
import ForgotPasswordPage from '../../pages/ForgotPasswordPage'
import { ROUTES } from './routes'

export default function AppRouter() {
    return (
        <Routes>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.login} element={<LoginPage />} />
            <Route path={ROUTES.register} element={<RegisterPage />} />
            <Route path={ROUTES.itemDetails} element={<ItemDetailsPage />} />
            <Route path={ROUTES.createItem} element={<CreateItemPage />} />
            <Route path="*" element={<NotFoundPage />} />
            <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
        </Routes>
    )
}
