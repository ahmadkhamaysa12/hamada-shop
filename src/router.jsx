import { createBrowserRouter } from "react-router";
import Home from "./pages/home/Home";
import MainLayout from "./layouts/MainLayout";
import Products from "./pages/products/Products";
import Cart from "./pages/cart/Cart";
import Profile from "./pages/profile/Profile";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/login/Login";
import Register from "./pages/auth/register/Register";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/products",
        element: <Products/>,
      },      {
        path: "/cart",
        element: <Cart/>,
      },
            {
        path: "/profile",
        element: <Profile/>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout/>,
      children: [
        {
          path: "/auth/login",
          element: <Login />,
        },
        {
          path: "/auth/register",
          element: <Register />,
        },
      ]
  }
]);

export default router;