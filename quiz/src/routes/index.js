import PrivateRoutes from "../component/PrivateRoutes";
import LogOut from "../component/User/Logout";
import LayoutDefault from "../layout/LayoutDefault";
import Home from "../pages/Home";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import Topic from "../pages/Topic";
import History from "../pages/History";
import HistoryDetail from "../pages/HistoryDetail";

export const routes = [
  {
    path: "/",
    element: <LayoutDefault />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "logout",
        element: <LogOut />,
      },
      {
        element: <PrivateRoutes />,
        children: [
          {
            path: "topic",
            element: <Topic />,
          },
          {
            path: "history",
            element: <History />,
            children: [
              {
                path: ":id",
                element: <HistoryDetail />,
              },
            ],
          },
        ],
      },
    ],
  },
];
