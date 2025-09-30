import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie"
import { Link } from "react-router-dom";

import { getUser } from "../../services/userService";
import { LoginContext } from "./LoginProvider";

function Login() {
  const [data, setData] = useState([]);
  const [token, setToken] = useState('');
  const [listUsers, setListUsers] = useState({});

  // Dùng Destructuring để lấy isLogin và setIsLoin trong LoginContext
  const { isLogin, setIsLogin } = useContext(LoginContext);
  
  const USER_TOKEN = 'USER_TOKEN'

  // API để so sánh có trùng email mkau đã đky trước đó không
  useEffect(() => {
    async function fetchData() {
      const result = await getUser();
      setListUsers(result);
      console.log("List users: ", listUsers);
    }
    fetchData();
  }, []);

  // Xử lý khi nhập input
  const handleOnChang = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({
      ...data,
      [name]: value,
    });
  };

  // Xử lý khi ấn nút submit
  const handleOnSubmit = (e) => {
    e.preventDefault();

    // Kiểm tra điều kiện bắt buộc phải nhập vào các trường tránh để undefind nó sẽ tự login
    if (!data.email || !data.password) {
      alert("Bắt buộc phải nhập mật khẩu hoặc pw");
      setIsLogin(false);
      return;
    }
    // Tạo chuỗi token
    let letters = 'abcdefghijklmnopqrstuvwxyz'
    let rs = ''
    for(let i = 0; i < 15; i++){
      rs+= letters[Math.floor(Math.random()*letters.length)]
    }
    setToken(rs)

    // Kiểm tra tài khoản này đã được đăng ký chưa
    let foundUser = listUsers.find(
      (user) => user.email === data.email && user.password === data.password
    );
    console.log(token)

    if (foundUser) {
      Cookies.set(USER_TOKEN, JSON.stringify(token), {expires: 7})
      console.log("Đăng nhập thành công!");
      setIsLogin(true);
    } else {
      Cookies.remove(USER_TOKEN)
      console.log("Tài khoản sai tài khoản hoặc mật khẩu");
      setIsLogin(false);
    }
    console.log(isLogin);
  };

  return (
    <>
      {isLogin ? (
        <Navigate to="/" />
      ) : (
        <>
          <form action="" onSubmit={handleOnSubmit}>
            <table>
              <tbody>
                <tr>
                  <th>Nhập Email</th>
                  <td>
                    <input type="text" name="email" onChange={handleOnChang} />
                  </td>
                </tr>
                <tr>
                  <th>Nhập mật khẩu</th>
                  <td>
                    <input
                      type="text"
                      name="password"
                      onChange={handleOnChang}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
            <button type="submit">Đăng nhập</button>
            
          </form>
        </>
      )}
      <Link to="/register">Đăng ký</Link>

    </>
  );
}

export default Login;
