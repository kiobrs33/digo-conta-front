import { Navigate, Outlet } from "react-router";
import type { ProtectedRouteProps } from "../types/router.interface";

export const ProtectedRoute = ({
  children,
  redirectTo = "/",
  isAllowed = false,
}: ProtectedRouteProps) => {
  if (!isAllowed) {
    return <Navigate to={redirectTo} />;
  }

  return children ? children : <Outlet />;
};
