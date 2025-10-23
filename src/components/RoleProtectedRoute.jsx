import React from "react";
import { Navigate } from "react-router-dom";

export default function RoleProtectedRoute({ children, roles }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  if (!currentUser?.role) return <Navigate to="/login" />;
  return roles.includes(currentUser.role) ? children : <Navigate to="/" />;
}
