import { Navigate, Outlet } from "react-router-dom";
import { useAuthStatus } from "../hooks/useAuthStatus";
import Loader from "./Loader";

const PrivateRoute = () => {
  const { loggedIn, checkingStatus } = useAuthStatus();

  if (checkingStatus) {
    return <Loader full="full" />;
  }
  return loggedIn ? <Outlet /> : <Navigate to="/register" />;
};

export default PrivateRoute;
