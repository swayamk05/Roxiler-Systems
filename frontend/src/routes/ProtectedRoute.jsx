import { Navigate, Outlet } from "react-router-dom";
import PageLoader from "../components/common/PageLoader";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoute = ({ roles }) => {
  const { loading, isAuthenticated, user } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/not-found" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
