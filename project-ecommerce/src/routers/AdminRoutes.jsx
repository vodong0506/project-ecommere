import { Route } from "react-router-dom";
import React from "react";

const LayoutAdmin = React.lazy(() =>
  import("../layouts/LayoutAdmin/LayoutAdmin")
);
const AdminRoute = React.lazy(() => import("./AdminRouter"));

export function AdminRoutes() {
  return (
    <Route
      path="/admin"
      element={
        <AdminRoute>
          <LayoutAdmin />
        </AdminRoute>
      }
    >
      <Route path="" element={<div>admin</div>} />
      <Route path="dashboard" element={<div>dashboard</div>} />
      <Route path="product" element={<div>dsds</div>} />
    </Route>
  );
}
