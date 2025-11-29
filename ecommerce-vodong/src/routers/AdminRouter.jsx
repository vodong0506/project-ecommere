import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

// component bảo vệ route trong React Router v6, dùng để kiểm tra quyền truy cập của người dùng
// — cụ thể là chỉ cho phép người dùng có vai trò ADMIN truy cập vào các route con.
const AdminRouter = () => {
  const { user, accessToken } = useSelector((state) => state.auth);
  const isAdmin = user?.role === "ADMIN";
  return accessToken && isAdmin ? <Outlet /> : <Navigate to={"/"} />;
};

export default AdminRouter;
