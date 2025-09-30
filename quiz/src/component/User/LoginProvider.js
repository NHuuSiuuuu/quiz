// File này xử dụng hook useContext giúp không cần truyền nhiều isLogin qua nhiều tầng

import { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
export const LoginContext = createContext();

function LoginProvider({ children }) {
  // Tạo state mặc định chưa đăng nhập
  const [isLogin, setIsLogin] = useState(false);
  const [topiced, setTopiced] = useState([]);

  // Danh sách kết quả của người dùng
  const [listResult, setListResult] = useState([]);

  const USER_TOKEN = "USER_TOKEN";

  // Kiểm tra user đã đăng nhập hay chưa. Mỗi khi app khởi động lại thì không cần đăng nhập
  useEffect(() => {
    const token = Cookies.get(USER_TOKEN);
    if (token) {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  }, []);

  return (
    <LoginContext.Provider
      value={{
        isLogin,
        setIsLogin,
        topiced,
        setTopiced,
        listResult,
        setListResult,
      }}
    >
      {children}
    </LoginContext.Provider>
  );
}

export default LoginProvider;
