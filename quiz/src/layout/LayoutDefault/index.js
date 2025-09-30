import { Link, Outlet } from "react-router-dom";
import "./LayoutDefault.scss";

function LayoutDefault() {
  return (
    <>
      <div className="layout-default">
        <header className="layout-default__header">
          <div className="layout-default__logo">
            <Link to="/">
              <img
                style={{ width: 30 }}
                src="https://yt3.googleusercontent.com/XuGmeP-6X3evclJd5hfQ-Y8T2Yg6cZxSASIepl7w76gqaJwKIZUbbB7Bn7rcDBx1tac9Zm6TPA=s900-c-k-c0x00ffffff-no-rj"
                alt="quiz"
              />
            </Link>
          </div>
          <div className="layout-default__logo">
            <Link to="/">Home</Link>
          </div>
          <div className="layout-default__topic">
            <Link to="/topic">Topic</Link>
          </div>
          <div className="layout-default__login">
            <Link to="/history">Answers</Link>
          </div>
          <div className="layout-default__login">
            <Link to="/login">Login</Link>
          </div>
          <div className="layout-default__login">
            <Link to="/register">Đăng ký</Link>
          </div>
          <div className="layout-default__login">
            <Link to="/logout">Logout</Link>
          </div>
        </header>

        <main className="layout-default__main">
          <Outlet />
        </main>

        <footer className="layout-default__footer">
          Copyright @2026 by NHuuSiuuu
        </footer>
      </div>
    </>
  );
}

export default LayoutDefault;
