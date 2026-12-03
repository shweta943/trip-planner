import { Navigate, Outlet } from "react-router-dom";
import LoaderAnimation from "../UI/LoaderAnimation";

interface PrivateRouteProps {
  loading: boolean;
  user: { uid: string } | null;
}

const PrivateRoute = ({ loading, user }: PrivateRouteProps) => {
  if (loading) return <LoaderAnimation />;
  return user ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoute;
