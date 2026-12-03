/**seção de rotas públicas */
import { PublicLayout } from "../components/PublicLayout";
import { RouteErrorBoundary } from "../components/RouteErrorBoundary";
import { LandingPage } from "../pages/LandingPage";
import { About } from '../pages/About';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from "../pages/Register";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PasswordRecoveryPage } from "../pages/PasswordRecoveryPage";
import { RequireAuth } from "./guards/RequireAuth";
import { AuthenticatedLayout } from "../components/AuthenticatedLayout";
import { ResetPasswordForm } from "../components/ResetPasswordForm";

/**seção de rotas privadas */
import { DashboardPage } from "../pages/DashboardPage";
import { TasksPage } from "../pages/TasksPage";
import { AnalyticsPage } from "../pages/AnalyticsPage";

/**código de configuração de rotas */

const routeConfig = [
    {
        element: <PublicLayout />,
        errorElement: <RouteErrorBoundary />,
        children:[
        /**espaço destinado a implementação das rotas */
        {path: '/', element: <LandingPage/>},
        {path: '/login', element: <LoginPage/>},
        {path: '/register', element: <RegisterPage/>},
        {path: '/password-recovery', element: <PasswordRecoveryPage/>},
        {path: '/reset-password', element: <ResetPasswordForm/>},
        {path: '/about', element: <About/>},
        {path: '*', element: <NotFoundPage/>},
        ],
    },
    {
        element: <RequireAuth/>,
        errorElement: <RouteErrorBoundary/>,
        children:[
            {
                element: <AuthenticatedLayout/>,
                children: [
                    {path: '/dashboard', element: <DashboardPage/>},
                    {path: '/tasks', element: <TasksPage/>},
                    {path: '/analytics', element: <AnalyticsPage/>},
                ],
            },
        ],
    },
]
export {routeConfig}