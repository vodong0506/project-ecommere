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

function App() {
  return (
    <>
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
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
