import { Navigate, Outlet } from "react-router-dom";
import { useAuthStatus } from "../hooks/useAuthStatus";
import Loader from "./Loader";

const AdminRoute = () => {
  const { isAdmin, checkingStatus } = useAuthStatus();

  if (checkingStatus) {
    return <Loader full="page" />;
  }

  return isAdmin ? <Outlet /> : <Navigate to="/notfound" />;
};

export default AdminRoute;
