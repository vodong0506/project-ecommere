import { Route } from "react-router-dom";
import React from "react";

const LayoutAccount = React.lazy(() =>
  import("../layouts/LayoutAccount/LayoutAccount")
);
const Home = React.lazy(() => import("../pages/account/home/Home"));
const Login = React.lazy(() => import("../pages/login/Login"));
const Register = React.lazy(() => import("../pages/register/register"));

export function AccountRoutes() {
  return (
    <>
      <Route
        path="/"
        element={
          <LayoutAccount>
            <Home />
          </LayoutAccount>
        }
      />
      <Route path="/product" element={<LayoutAccount>product</LayoutAccount>} />
      <Route
        path="/login"
        element={
          <LayoutAccount>
            <Login />
          </LayoutAccount>
        }
      />
      <Route
        path="/register"
        element={
          <LayoutAccount>
            <Register />
          </LayoutAccount>
        }
      />
    </>
  );
}
