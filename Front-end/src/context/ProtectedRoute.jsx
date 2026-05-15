import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";


const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return user ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;