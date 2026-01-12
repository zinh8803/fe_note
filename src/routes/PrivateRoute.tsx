import { useAuthStore } from "@/stores/useAuthStore";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const refreshToken = useAuthStore((state) => state.refreshToken);
  console.log("PrivateRoute - refreshToken:", refreshToken);
  if (!refreshToken) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default PrivateRoute;
