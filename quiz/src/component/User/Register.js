import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import { createUser } from "../../services/userService";


function Register() {
  const [data, setData] = useState({});
  const inputRef = useRef();

  // Hàm xử lý khi gõ vào ô input
  const handleOnChange = (e) => {
    // const name = e.target.name;
    // const value = e.target.value;

    // Viết cách khác:
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value,
    });
  };

  // Hàm xử lý khi ấn đăng ký tạo tài khoản
  const handleSubmit = async (e) => {
    e.preventDefault();

    await createUser(data);
    console.log("Đăng ký thành công!");

    setData({
      fullName: "",
      email: "",
      password: "",
    });
    inputRef.current.focus();
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit} >
          <table>
            <tbody>
              <tr>
                <th>Nhập họ và tên</th>
                <td>
                  <input
                    ref={inputRef}
                    type="text"
                    value={data.fullName}
                    name="fullName"
                    onChange={handleOnChange}
                  />
                </td>
              </tr>

              <tr>
                <th>Nhập email</th>
                <td>
                  <input
                    type="text"
                    name="email"
                    value={data.email}
                    onChange={handleOnChange}
                  />
                </td>
              </tr>
              <tr>
                <th>Nhập mật khẩu</th>
                <td>
                  <input
                    type="text"
                    name="password"
                    value={data.password}
                    onChange={handleOnChange}
                  />
                </td>
              </tr>
            </tbody>
          </table>

          <button type="submit" >
            Đăng ký
          </button>
        </form>
      </div>
      <Link to="/login">Đăng nhập</Link>

    </>
  );
}

export default Register;
