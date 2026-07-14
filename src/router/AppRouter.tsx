import { Route, Routes } from "react-router";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { MainLayout } from "../layouts/MainLayout";
import { NotFoundPage } from "../shared/pages/NotFoundPage";
import { LoginPage } from "../modules/auth/pages/LoginPage";
import { WelcomePage } from "../shared/pages/WelcomePage";
import { useAppSelector } from "../store/hooks/useRedux";
import { UserPage } from "../modules/user/pages/UserPage";
import { CorporateClientPage } from "../modules/corporate-client/pages/CorporateClientPage";
import { DashboardPage } from "../modules/dashboard/pages/DashboardPage";
import { EmployeePage } from "../modules/employee/pages/EmployeePage";
import { CorporatePaymentPage } from "../modules/corporate-payment/pages/CorporatePaymentPage";

export const AppRouter = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <Routes>
      {/* Rutas PÚBLICAS */}
      <Route
        path="/"
        element={
          <ProtectedRoute
            redirectTo="/dashboard/user"
            isAllowed={!isAuthenticated}
          />
        }
      >
        <Route index element={<WelcomePage />} />
        <Route path="login" element={<LoginPage />} />
      </Route>

      {/* Rutas PRIVADAS */}
      <Route
        element={
          <ProtectedRoute redirectTo="/login" isAllowed={isAuthenticated} />
        }
      >
        {/* DASHBOARD */}
        <Route path="dashboard" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="user" element={<UserPage />} />
          <Route path="corporate-client" element={<CorporateClientPage />} />
          <Route path="employee" element={<EmployeePage />} />
          <Route path="corporate-payment" element={<CorporatePaymentPage />} />
        </Route>
      </Route>

      {/* Control para rutas inexistentes 404  not found */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
