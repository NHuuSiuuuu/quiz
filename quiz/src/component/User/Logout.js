
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { LoginContext } from "./LoginProvider";

function LogOut() {
  const { setIsLogin } = useContext(LoginContext);
  const navigate = useNavigate();
  const USER_TOKEN = 'USER_TOKEN';
  const handleLogout = () => {
    setIsLogin(false);
    Cookies.remove(USER_TOKEN);
    navigate("/login");
  };
  return (
    <>
      <button onClick={handleLogout}>Đăng xuất</button>
    </>
  );
}

export default LogOut;
