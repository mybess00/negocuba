import { createBrowserRouter } from "react-router-dom";
import { getShopDetails } from "../helper/shop";
import { getProductById } from "../helper/product";
import Layout from "../components/Layout";
import { Home } from "../pages/Home";
import { Product } from "../pages/Product";
import { Terms } from "../pages/Terms";
import { About } from "../pages/About";
import Login from "../pages/Login";
import LoginOTP from "../pages/LoginOTP";
import LayoutCheckout from "../components/LayoutCheckout";

import { Checkout } from "../pages/Checkout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home />, loader: getShopDetails },
      {
        path: "product",
        element: <Product />,
        loader: () => getProductById(8),
      },
      {
        path: "terminos-y-condiciones",
        element: <Terms />,
        loader: getShopDetails,
      },
      {
        path: "acerca-de-nosotros",
        element: <About />,
        loader: getShopDetails,
      },
      {
        path: "user",
        children: [
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "login/otp",
            element: <LoginOTP />,
          },
        ],
      },
      {
        path: "checkout",
        element: <LayoutCheckout />,
        children: [
          {
            index: true,
            element: <Checkout />,
          },
        ],
      },
    ],
  },
]);
