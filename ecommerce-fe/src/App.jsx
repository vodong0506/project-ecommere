import { Route, Routes } from "react-router-dom";
import "./App.css";
import LayoutAccount from "./layouts/layoutAccount/LayoutAccount";
import Home from "./pages/account/home/Home";
import Login from "./login/Login";
import Register from "./login/Register";
import LayoutAdmin from "./layouts/layoutAdmin/LayoutAdmin";
import AdminRouter from "./routers/AdminRouter";
import CategoryManagement from "./pages/admin/CategotyManagement/CategoryManagement";
import ProductManagement from "./pages/admin/ProductManagement/ProductManagement";
import AddProduct from "./pages/admin/ProductManagement/AddProduct";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getCarts } from "./services/cart-sevices";
import { setCart } from "./store/features/cart/cartSlice";
import { ShoppingCart } from "./pages/account/shoppingCart/ShoppingCart";
import { ToastContainer } from "react-toastify";
import DetailProduct from "./pages/detailProduct/DetailProduct";
import ListProducts from "./pages/account/listProducts/ListProducts";
import { PaymentOrder } from "./pages/account/paymentOrder/PaymentOrder";
import ProfileAccount from "./pages/account/profileAccount/ProfileAccount";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NotFound from "./pages/404NotFound/NotFound";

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
  }, [accessToken, dispatch]);

  return (
    <>
      {/* <ToastContainer> */}
      <Routes>
        {/* Account */}
        <Route
          path="/"
          element={
            <LayoutAccount>
              <Home />
            </LayoutAccount>
          }
        ></Route>
        <Route
          path="/products/:slug"
          element={
            <LayoutAccount>
              <DetailProduct />
            </LayoutAccount>
          }
        ></Route>
        <Route
          path="/shopping-cart"
          element={
            <LayoutAccount>
              <ShoppingCart />
            </LayoutAccount>
          }
        ></Route>
        <Route
          path="/products"
          element={
            <LayoutAccount>
              <ListProducts />
            </LayoutAccount>
          }
        ></Route>
        <Route
          path="/order"
          element={
            <LayoutAccount>
              <PaymentOrder />
            </LayoutAccount>
          }
        />
        <Route
          path="/profile"
          element={
            <LayoutAccount>
              <ProfileAccount />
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
        <Route path="/*" element={<NotFound />}></Route>
        ----------------------------------------------------------------
        {/* Admin */}
        <Route
          path="/admin"
          element={
            <AdminRouter>
              <LayoutAdmin />
            </AdminRouter>
          }
        >
          <Route Route path="" element={<LayoutAdmin />}>
            <Route index element={<CategoryManagement />} />
            <Route path="product" element={<ProductManagement />} />
            <Route path="product/add" element={<AddProduct />} />
          </Route>
        </Route>
      </Routes>
      {/* </ToastContainer>? */}
    </>
  );
}

export default App;
