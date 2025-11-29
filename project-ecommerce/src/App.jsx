import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import { LayoutAccount } from "./layouts/LayoutAccount/LayoutAccount";
import { Home } from "./pages/account/home/Home";
import Login from "./pages/login/Login";
import Register from "./pages/register/register";
import AdminRoute from "./routers/AdminRouter";
import LayoutAdmin from "./layouts/LayoutAdmin/LayoutAdmin";
import { CategoryManagement } from "./pages/admin/CategoryManagement/CategoryManagement";
import { ProductManagement } from "./pages/admin/ProductManagement/ProductManagement";
import CreateProduct from "./pages/admin/ProductManagement/AddProduct";
import DetailProduct from "./pages/account/detailProduct/DetailProduct";
import { ToastContainer, toast } from "react-toastify";
import { getCarts } from "./services/cart-services";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "./store/features/cart/cartSlice";
import { ShoppingCart } from "./pages/account/shoppingCart/shoppingCart";
import { PaymentOrder } from "./pages/account/paymentOrder/PaymentOrder";

function App() {
  const { accessToken } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    if (accessToken) {
      const fetchDataListCarts = async () => {
        const res = await getCarts();
        if (res.status === 200) {
          dispatch(setCart(res.data.items));
        }
      };
      fetchDataListCarts();
    }
  }, [accessToken]);
  console.log(accessToken, "accessToken");

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route
          path=""
          element={
            <LayoutAccount>
              <Home />
            </LayoutAccount>
          }
        />
        <Route
          path="/:slug"
          element={
            <LayoutAccount>
              <DetailProduct />
            </LayoutAccount>
          }
        />
        <Route
          path="/product"
          element={<LayoutAccount>product</LayoutAccount>}
        />
        <Route
          path="/shopping-cart"
          element={
            <LayoutAccount>
              <ShoppingCart />
            </LayoutAccount>
          }
        />
        <Route
          path="/order"
          element={
            <LayoutAccount>
              <PaymentOrder />
            </LayoutAccount>
          }
        />
        <Route
          path="/login"
          element={
            <LayoutAccount>
              <Login />
            </LayoutAccount>
          }
        ></Route>
        <Route
          path="/register"
          element={
            <LayoutAccount>
              <Register />
            </LayoutAccount>
          }
        ></Route>

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <LayoutAdmin />
            </AdminRoute>
          }
        >
          <Route element={<LayoutAdmin />}>
            <Route path="category" element={<CategoryManagement />} />
            <Route path="product" element={<ProductManagement />} />
            <Route path="product/add" element={<CreateProduct />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
