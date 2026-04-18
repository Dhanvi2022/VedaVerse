import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { WishlistPage } from "./pages/WishlistPage";
import { CartPage } from "./pages/CartPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { BooksPage } from "./pages/BooksPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import {PaymentPage } from "./pages/PaymentPage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "wishlist",
        element: <WishlistPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
  path: "/signup",
  element: <SignupPage />,
},
  {
  path: "/checkout",
  element: <CheckoutPage />,
},
{
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
    {
    path: "/books",
    element: <BooksPage />,
  },
  {
  path: "/reset-password",
  element: <ResetPasswordPage />,
},
{
  path: "/payment",
  element: <PaymentPage />,
}
]);
