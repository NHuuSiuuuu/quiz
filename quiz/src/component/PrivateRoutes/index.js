import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";

import { LoginContext } from "../User/LoginProvider";

function PrivateRoutes() {
  const { isLogin } = useContext(LoginContext); // xử dụng destructuring
  return isLogin ? <Outlet /> : <Navigate to="/login" replace />;
}

export default PrivateRoutes;
